import express from "express";
import twilio from "twilio";

const router = express.Router();

// Setup Twilio client (reuse env vars)
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
const emergencyContact = process.env.EMERGENCY_PHONE_NUMBER;

// Warn if env vars are missing (but don't crash server)
if (!accountSid || !authToken || !twilioPhoneNumber || !emergencyContact) {
  console.warn("⚠️ Missing required Twilio environment variables. SMS alerts may fail.");
}

const client = twilio(accountSid, authToken);

// Rate limiting (simple in-memory; use Redis for production clusters)
const sentAlerts = new Map();
const RATE_LIMIT_WINDOW = 5 * 60 * 1000; // 5 minutes
const MAX_ALERTS_PER_WINDOW = 10; // Increased for testing purposes

router.post("/send-alert", async (req, res) => {
  const { message, patientName, location, isMock } = req.body;

  // Input validation
  if (!message?.trim()) {
    return res.status(400).json({ success: false, error: "Message is required" });
  }
  if (!patientName?.trim()) {
    return res.status(400).json({ success: false, error: "Patient name is required" });
  }
  if (!location?.trim()) {
    return res.status(400).json({ success: false, error: "Location is required" });
  }
  if (message.length > 500) {
    return res.status(400).json({ success: false, error: "Message too long (max 500 chars)" });
  }
  if (patientName.length > 100) {
    return res.status(400).json({ success: false, error: "Patient name too long (max 100 chars)" });
  }

  // Reject mock alerts
  if (isMock) {
    return res.status(400).json({
      success: false,
      error: "Mock alerts are not allowed"
    });
  }

  // Rate limit check
  const clientIP = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const recentAlerts = (sentAlerts.get(clientIP) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW
  );

  if (recentAlerts.length >= MAX_ALERTS_PER_WINDOW) {
    return res.status(429).json({
      success: false,
      error: "Too many alerts sent. Please wait before sending another."
    });
  }

  recentAlerts.push(now);
  sentAlerts.set(clientIP, recentAlerts);

  // Log minimal info without sensitive details
  if (process.env.NODE_ENV !== "test") {
    console.info(`🚨 Emergency alert request from ${req.ip || req.connection.remoteAddress}`);
  }

  try {
    const timestamp = new Date().toLocaleString();
    const alertType = '[EMERGENCY ALERT]';
    const smsBody = `🚨 HEART ${alertType} [${timestamp}]\n\nPatient: ${patientName.trim()}\nLocation: ${location.trim()}\nMessage: ${message.trim()}`;

    // Send SMS
    const twilioMessage = await client.messages.create({
      body: smsBody,
      from: twilioPhoneNumber,
      to: emergencyContact
    });

    if (process.env.NODE_ENV !== "test") {
      console.info(`✅ SMS sent successfully`);
    }

    return res.status(200).json({
      success: true,
      message: "Emergency alert sent successfully",
      messageSid: twilioMessage.sid,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("❌ Twilio SMS Error:", error);

    let statusCode = 500;
    let errorMessage = "Failed to send emergency alert";

    if (error.code === 21211) {
      statusCode = 400;
      errorMessage = "Invalid phone number format";
    } else if (error.code === 21608) {
      statusCode = 400;
      errorMessage = "Phone number not verified in Twilio account";
    } else if (error.code === 20003) {
      statusCode = 401;
      errorMessage = "Twilio authentication failed";
    }

    return res.status(statusCode).json({
      success: false,
      error: errorMessage,
      details: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

export default router;

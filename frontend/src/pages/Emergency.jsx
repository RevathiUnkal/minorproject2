import React, { useState, useEffect } from "react";
import { AlertTriangle, MapPin, RefreshCw, CheckCircle, XCircle } from "lucide-react";
import axios from "axios";

const Emergency = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [patientName, setPatientName] = useState("");
  const [location, setLocation] = useState("");
  const [manualLocation, setManualLocation] = useState(false);
  const [notification, setNotification] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (navigator.geolocation && !manualLocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
        },
        (error) => {
          console.error("Error getting location:", error);
          setLocation("");
          showNotification(
            "Unable to get your location automatically. Please enter it manually.",
            "warning"
          );
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    }
  }, [manualLocation]);

  const showNotification = (message, type = "info") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!patientName.trim()) {
      newErrors.patientName = "Patient name is required";
    } else if (patientName.length > 100) {
      newErrors.patientName = "Patient name must be less than 100 characters";
    }

    if (!message.trim()) {
      newErrors.message = "Emergency message is required";
    } else if (message.length > 500) {
      newErrors.message = "Message must be less than 500 characters";
    }

    if (!location.trim()) {
      newErrors.location = "Location is required for emergency response";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmergency = async () => {
    if (!validateForm()) {
      showNotification("Please fix the errors and try again.", "error");
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const { data } = await axios.post("/api/emergency/send-alert", {
        message: message.trim(),
        patientName: patientName.trim(),
        location: location.trim(),
      });

      if (data.success) {
        showNotification("🚨 Emergency alert sent successfully! Help is on the way.", "success");
        setMessage("");
        setPatientName("");
      }
    } catch (err) {
      console.error("Emergency alert error:", err.response?.data || err.message);

      if (err.response?.status === 429) {
        showNotification("Too many alerts sent recently. Please wait before sending another.", "warning");
      } else {
        const backendError = err.response?.data?.error || "Unknown error";
        showNotification(`Failed to send alert: ${backendError}`, "error");
      }
    }

    setLoading(false);
  };



  const toggleLocationMode = () => {
    setManualLocation(!manualLocation);
    if (!manualLocation) {
      setLocation("");
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
        },
        (error) => {
          console.error("Error getting location:", error);
          setLocation("");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">
      {/* Notification */}
      {notification && (
        <div
          className={`mb-4 p-4 rounded-lg flex items-center space-x-2 ${
            notification.type === "success"
              ? "bg-green-100 text-green-800 border border-green-200"
              : notification.type === "error"
              ? "bg-red-100 text-red-800 border border-red-200"
              : notification.type === "warning"
              ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
              : "bg-blue-100 text-blue-800 border border-blue-200"
          }`}
        >
          {notification.type === "success" && <CheckCircle size={20} />}
          {notification.type === "error" && <XCircle size={20} />}
          {notification.type === "warning" && <AlertTriangle size={20} />}
          <span>{notification.message}</span>
          <button
            onClick={() => setNotification(null)}
            className="ml-auto text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>
      )}

      <div className="bg-white shadow-xl rounded-2xl p-8">
        <div className="text-center mb-6">
          <AlertTriangle className="text-red-600 mx-auto mb-4" size={48} />
          <h2 className="text-3xl font-bold text-red-700">Heart Emergency Support</h2>
          <p className="text-gray-700">
            If you're experiencing a heart emergency, fill in the details and send an urgent alert to your emergency contact.
          </p>
        </div>

        <div className="space-y-4">
          {/* Patient Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Patient Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => {
                setPatientName(e.target.value);
                if (errors.patientName) setErrors({ ...errors, patientName: "" });
              }}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                errors.patientName
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-red-500"
              }`}
              placeholder="Enter your full name"
              maxLength={100}
            />
            {errors.patientName && (
              <p className="text-red-500 text-sm mt-1">{errors.patientName}</p>
            )}
            <p className="text-gray-500 text-sm mt-1">
              {patientName.length}/100 characters
            </p>
          </div>

          {/* Emergency Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Emergency Message <span className="text-red-500">*</span>
            </label>
            <textarea
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors({ ...errors, message: "" });
              }}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                errors.message
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-red-500"
              }`}
              placeholder="Describe your symptoms (e.g., chest pain, shortness of breath, dizziness)"
              rows="4"
              maxLength={500}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
            <p className="text-gray-500 text-sm mt-1">
              {message.length}/500 characters
            </p>
          </div>

          {/* Location */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">
                Location <span className="text-red-500">*</span>
              </label>
              <button
                onClick={toggleLocationMode}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                type="button"
              >
                <RefreshCw size={14} />
                <span>{manualLocation ? "Auto-detect" : "Enter manually"}</span>
              </button>
            </div>
            {manualLocation ? (
              <input
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors({ ...errors, location: "" });
                }}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.location
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-red-500"
                }`}
                placeholder="Enter your current location (address, landmark, or coordinates)"
              />
            ) : (
              <div className="relative">
                <input
                  type="text"
                  value={location}
                  readOnly
                  className={`w-full px-3 py-2 pl-10 border rounded-md bg-gray-50 ${
                    errors.location ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Detecting your location..."
                />
                <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            )}
            {errors.location && (
              <p className="text-red-500 text-sm mt-1">{errors.location}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            onClick={handleEmergency}
            disabled={loading}
            className={`w-full py-3 text-lg rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ${
              loading
                ? "bg-red-300 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600 active:bg-red-700"
            } text-white`}
          >
            {loading ? (
              <>
                <RefreshCw className="animate-spin" size={20} />
                <span>Sending Alert...</span>
              </>
            ) : (
              <>
                <AlertTriangle size={20} />
                <span>🚨 Send Emergency Alert</span>
              </>
            )}
          </button>



          {/* Emergency Contact Info */}
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="font-semibold text-red-800 mb-2">Emergency Information</h3>
            <p className="text-sm text-red-700">
              This alert will be sent to your designated emergency contact. If you cannot send this alert,
              please call emergency services directly at 911 (US) or your local emergency number.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Emergency;

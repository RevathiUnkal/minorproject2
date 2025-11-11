import React, { useMemo, useState, useEffect } from "react";
import { useCart } from "../Context/CartContext";

const initForm = (prefill = {}) => ({
  // Contact / Shipping
  fullName: prefill.fullName || "",
  email: prefill.email || "",
  phone: prefill.phone || "",
  address1: prefill.address1 || "",
  address2: prefill.address2 || "",
  city: prefill.city || "",
  state: prefill.state || "",
  postalCode: prefill.postalCode || "",
  // Payment (card / upi / netbanking / wallet)
  cardName: prefill.cardName || "",
  cardNumber: prefill.cardNumber || "",
  expiryMonth: prefill.expiryMonth || "",
  expiryYear: prefill.expiryYear || "",
  cvv: prefill.cvv || "",
  upiId: prefill.upiId || "",
  bank: prefill.bank || "",
  accountNumber: prefill.accountNumber || "",
  wallet: prefill.wallet || "",
  walletId: prefill.walletId || "",
  // Discount
  discountCode: prefill.discountCode || "",
  // Terms
  termsAccepted: prefill.termsAccepted || false,
});

function luhnCheck(num) {
  const s = (num || "").replace(/\s+/g, "");
  if (!/^\d{12,19}$/.test(s)) return false;
  let sum = 0;
  let alt = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let n = parseInt(s[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

const Checkout = () => {
  const { cart, clearCart, removeFromCart } = useCart();
  const [form, setForm] = useState(initForm());
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod"); // cod | upi | card | netbanking | wallet
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  // Pre-fill from stored userInfo when available
  useEffect(() => {
    try {
      const raw = localStorage.getItem("userInfo");
      if (raw) {
        const parsed = JSON.parse(raw);
        const prefill = {
          fullName: parsed?.name || "",
          email: parsed?.email || "",
        };
        setForm((prev) => ({ ...prev, ...prefill }));
      }
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  const subtotal = useMemo(() => cart.reduce((acc, item) => acc + ((item.price || 0) * (item.quantity || 1)), 0), [cart]);
  const tax = useMemo(() => subtotal * 0.05, [subtotal]); // 5% tax
  const total = useMemo(() => subtotal - discountAmount + tax, [subtotal, discountAmount]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    // Basic sanitization for numeric-only fields
    if (["phone", "postalCode", "accountNumber"].includes(name)) {
      const v = val.replace(/[^\d\-\s]/g, "");
      setForm((f) => ({ ...f, [name]: v }));
      return;
    }
    if (name === "cardNumber") {
      const onlyDigits = val.replace(/[^\d]/g, "").slice(0, 19);
      // group in 4s for readability
      const grouped = onlyDigits.replace(/(.{4})/g, "$1 ").trim();
      setForm((f) => ({ ...f, cardNumber: grouped }));
      return;
    }
    if (name === "cvv") {
      const onlyDigits = val.replace(/[^\d]/g, "").slice(0, 4);
      setForm((f) => ({ ...f, cvv: onlyDigits }));
      return;
    }
    if (name === "expiryMonth") {
      const mm = val.replace(/[^\d]/g, "").slice(0, 2);
      setForm((f) => ({ ...f, expiryMonth: mm }));
      return;
    }
    if (name === "expiryYear") {
      const yy = val.replace(/[^\d]/g, "").slice(0, 4);
      setForm((f) => ({ ...f, expiryYear: yy }));
      return;
    }
    setForm((f) => ({ ...f, [name]: val }));
  };

  const applyDiscount = () => {
    const code = form.discountCode.trim().toUpperCase();
    if (code === "SAVE10") {
      const discount = subtotal * 0.10;
      setDiscountAmount(discount);
      setDiscountApplied(true);
      setErrors((prev) => ({ ...prev, discountCode: "" }));
    } else {
      setDiscountAmount(0);
      setDiscountApplied(false);
      setErrors((prev) => ({ ...prev, discountCode: "Invalid discount code" }));
    }
  };

  const clearDiscount = () => {
    setForm((f) => ({ ...f, discountCode: "" }));
    setDiscountAmount(0);
    setDiscountApplied(false);
    setErrors((prev) => ({ ...prev, discountCode: "" }));
  };

  const validate = () => {
    const e = {};

    // Contact / Shipping
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Valid email is required";
    if (!/^\+?[0-9-\s]{7,15}$/.test(form.phone)) e.phone = "Valid phone is required";
    if (!form.address1.trim()) e.address1 = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.postalCode.trim()) e.postalCode = "Postal code is required";

    // Terms
    if (!form.termsAccepted) e.termsAccepted = "You must accept the terms and conditions";

    // Payment by method
    if (paymentMethod === "card") {
      // Allow any dummy card details - no validation for card fields
      if (!form.cardName.trim()) e.cardName = "Name on card is required";
      // Removed Luhn check, expiry validation, and CVV validation to allow dummy data
    } else if (paymentMethod === "upi") {
      const upi = form.upiId.trim();
      if (!upi) {
        e.upiId = "UPI ID is required";
      } else if (!/^[\w.\-]{2,}@[\w]{2,}$/.test(upi)) {
        e.upiId = "Enter a valid UPI ID (e.g., username@bank)";
      }
    } else if (paymentMethod === "netbanking") {
      if (!form.bank) e.bank = "Please select a bank";
      if (!form.accountNumber.trim()) e.accountNumber = "Account number is required";
      else if (!/^\d{9,18}$/.test(form.accountNumber.replace(/[^\d]/g, ""))) e.accountNumber = "Enter a valid account number";
    } else if (paymentMethod === "wallet") {
      if (!form.wallet) e.wallet = "Please select a wallet";
      if (!form.walletId.trim()) e.walletId = "Wallet ID is required";
    } else if (paymentMethod === "cod") {
      // No additional payment validation for COD
    }

    // Discount code if entered but invalid
    if (form.discountCode.trim() && !discountApplied) {
      e.discountCode = "Invalid discount code";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    if (!validate()) return;

    try {
      setProcessing(true);

      // Get user token for authentication
      const userInfo = localStorage.getItem("userInfo");
      if (!userInfo) {
        alert("Please login to place an order.");
        return;
      }

      const { token } = JSON.parse(userInfo);

      // Prepare order data
      const orderData = {
        items: cart.map(item => ({
          name: item.name,
          description: item.description || "",
          price: item.price,
          quantity: item.quantity || 1
        })),
        shipping: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          address1: form.address1,
          address2: form.address2 || "",
          city: form.city,
          state: form.state,
          postalCode: form.postalCode
        },
        payment: {
          method: paymentMethod,
          details: {
            ...(paymentMethod === "card" && {
              cardName: form.cardName,
              cardNumber: form.cardNumber.replace(/\s/g, ""),
              expiryMonth: form.expiryMonth,
              expiryYear: form.expiryYear
            }),
            ...(paymentMethod === "upi" && {
              upiId: form.upiId
            }),
            ...(paymentMethod === "netbanking" && {
              bank: form.bank,
              accountNumber: form.accountNumber
            }),
            ...(paymentMethod === "wallet" && {
              wallet: form.wallet,
              walletId: form.walletId
            })
          }
        },
        pricing: {
          subtotal,
          tax,
          discount: discountApplied ? {
            code: form.discountCode,
            amount: discountAmount
          } : { code: "", amount: 0 },
          total
        }
      };

      // Send order to backend
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to create order');
      }

      clearCart();
      const methodLabel = paymentMethod.toUpperCase();
      const discountMsg = discountApplied ? ` (Discount: ${form.discountCode})` : "";
      alert(`Order placed successfully via ${methodLabel}${discountMsg}! Order #${result.order.orderNumber}. You'll receive a confirmation email shortly.`);
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to complete checkout. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const renderInput = (name, label, props = {}) => (
    <div className="flex flex-col">
      <label htmlFor={name} className="text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        id={name}
        name={name}
        value={form[name]}
        onChange={onChange}
        className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors[name] ? "border-red-500" : "border-gray-300"}`}
        {...props}
      />
      {errors[name] && <span className="text-red-600 text-xs mt-1">{errors[name]}</span>}
    </div>
  );

  const renderSelect = (name, label, options, props = {}) => (
    <div className="flex flex-col">
      <label htmlFor={name} className="text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select
        id={name}
        name={name}
        value={form[name]}
        onChange={onChange}
        className={`border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors[name] ? "border-red-500" : "border-gray-300"}`}
        {...props}
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {errors[name] && <span className="text-red-600 text-xs mt-1">{errors[name]}</span>}
    </div>
  );

  const banks = [
    { value: "sbi", label: "State Bank of India (SBI)" },
    { value: "hdfc", label: "HDFC Bank" },
    { value: "icici", label: "ICICI Bank" },
    { value: "axis", label: "Axis Bank" },
    { value: "pnb", label: "Punjab National Bank (PNB)" },
  ];

  const wallets = [
    { value: "paytm", label: "Paytm" },
    { value: "phonepe", label: "PhonePe" },
    { value: "gpay", label: "Google Pay" },
    { value: "amazonpay", label: "Amazon Pay" },
  ];

  const payCta = paymentMethod === "card"
    ? `Pay ₹ ${total.toFixed(2)} (Card)`
    : paymentMethod === "upi"
      ? `Pay ₹ ${total.toFixed(2)} (UPI)`
      : paymentMethod === "netbanking"
        ? `Pay ₹ ${total.toFixed(2)} (Net Banking)`
        : paymentMethod === "wallet"
          ? `Pay ₹ ${total.toFixed(2)} (Wallet)`
          : `Place Order (COD)`;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleCheckout} className="bg-white p-6 rounded-lg shadow-xl">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

              {/* Contact / Shipping */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {renderInput("fullName", "Full Name")}
                {renderInput("email", "Email")}
                {renderInput("phone", "Phone", { placeholder: "+91 9876543210" })}
                {renderInput("address1", "Address Line 1")}
                {renderInput("address2", "Address Line 2", { placeholder: "Optional" })}
                {renderInput("city", "City")}
                {renderInput("state", "State")}
                {renderInput("postalCode", "Postal Code", { placeholder: "123456" })}
              </div>

              {/* Terms and Conditions */}
              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="termsAccepted"
                    checked={form.termsAccepted}
                    onChange={onChange}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-gray-700">
                    I agree to the <a href="#" className="text-indigo-600 hover:underline">Terms and Conditions</a> and <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
                  </span>
                </label>
                {errors.termsAccepted && <span className="text-red-600 text-xs mt-1">{errors.termsAccepted}</span>}
              </div>

              {/* Payment Method Selection */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Select Payment Method</p>
                <div className="flex flex-wrap gap-6 text-sm">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                    />
                    <span>Cash on Delivery (COD)</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === "upi"}
                      onChange={() => setPaymentMethod("upi")}
                    />
                    <span>UPI</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                    />
                    <span>Card</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="netbanking"
                      checked={paymentMethod === "netbanking"}
                      onChange={() => setPaymentMethod("netbanking")}
                    />
                    <span>Net Banking</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="wallet"
                      checked={paymentMethod === "wallet"}
                      onChange={() => setPaymentMethod("wallet")}
                    />
                    <span>Digital Wallet</span>
                  </label>
                </div>
              </div>

              {/* UPI Details */}
              {paymentMethod === "upi" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {renderInput("upiId", "UPI ID", { placeholder: "username@bank" })}
                </div>
              )}

              {/* Card Details */}
              {paymentMethod === "card" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {renderInput("cardName", "Name on Card", { placeholder: "John Doe" })}
                  {renderInput("cardNumber", "Card Number", { placeholder: "1234 5678 9012 3456", inputMode: "numeric" })}
                  <div className="grid grid-cols-2 gap-4">
                    {renderInput("expiryMonth", "Expiry Month (MM)", { placeholder: "MM", inputMode: "numeric" })}
                    {renderInput("expiryYear", "Expiry Year (YYYY)", { placeholder: "YYYY", inputMode: "numeric" })}
                  </div>
                  {renderInput("cvv", "CVV", { placeholder: "123", inputMode: "numeric" })}
                </div>
              )}

              {/* Net Banking Details */}
              {paymentMethod === "netbanking" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {renderSelect("bank", "Bank", banks)}
                  {renderInput("accountNumber", "Account Number", { placeholder: "123456789012", inputMode: "numeric" })}
                </div>
              )}

              {/* Wallet Details */}
              {paymentMethod === "wallet" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {renderSelect("wallet", "Wallet", wallets)}
                  {renderInput("walletId", "Wallet ID", { placeholder: "yourwalletid@paytm" })}
                </div>
              )}

              {paymentMethod === "card" && (
                <p className="text-xs text-gray-500 mt-2 mb-6">Your payment is securely processed. We do not store card details.</p>
              )}
              {paymentMethod !== "card" && paymentMethod !== "upi" && paymentMethod !== "netbanking" && paymentMethod !== "wallet" && (
                <p className="text-xs text-gray-500 mt-2 mb-6">Payment will be collected via {paymentMethod.toUpperCase()}.</p>
              )}

              <button
                type="submit"
                disabled={processing || cart.length === 0}
                className={`w-full py-3 rounded text-white font-semibold transition ${
                  processing || cart.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {processing ? "Processing..." : payCta}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-xl h-fit">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
            {cart.length === 0 ? (
              <p className="text-gray-600">Your cart is empty.</p>
            ) : (
              <>
                <ul className="divide-y divide-gray-200 mb-4">
                  {cart.map((item, index) => (
                    <li key={index} className="flex justify-between items-center py-3">
                      <div>
                        <p className="font-medium">{item.name} (x{item.quantity || 1})</p>
                        {item.description && (
                          <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">₹ {(item.price * (item.quantity || 1)).toFixed(2)}</span>
                        <button
                          type="button"
                          className="text-red-600 text-sm hover:underline"
                          onClick={() => removeFromCart(item.name)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Subtotal</span>
                  <span>₹ {subtotal.toFixed(2)}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-sm text-green-600 mb-2">
                    <span>Discount ({form.discountCode})</span>
                    <span>-₹ {discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Tax (5%)</span>
                  <span>₹ {tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mb-4">
                  <span>Shipping</span>
                  <span>₹ 0</span>
                </div>
                <div className="border-t mt-2 pt-2 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹ {total.toFixed(2)}</span>
                </div>

                {/* Discount Code Input */}
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium text-gray-700">Discount Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="discountCode"
                      value={form.discountCode}
                      onChange={onChange}
                      placeholder="Enter code (e.g., SAVE10)"
                      className={`flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.discountCode ? "border-red-500" : "border-gray-300"}`}
                    />
                    {discountApplied ? (
                      <button
                        type="button"
                        onClick={clearDiscount}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                      >
                        Remove
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={applyDiscount}
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                      >
                        Apply
                      </button>
                    )}
                  </div>
                  {errors.discountCode && <span className="text-red-600 text-xs">{errors.discountCode}</span>}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

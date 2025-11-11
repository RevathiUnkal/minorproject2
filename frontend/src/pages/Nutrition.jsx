import React, { useState } from "react";

// Use relative '/api' so the CRA proxy forwards to the backend (http://localhost:5001) in development.
// If you deploy with a different API base, set REACT_APP_API_URL and we will prefix requests with it.
const API_BASE = process.env.REACT_APP_API_URL || "";

const Nutrition = () => {
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [conditions, setConditions] = useState("");
  const [activityLevel, setActivityLevel] = useState("");
  const [planType, setPlanType] = useState("daily");
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setDietPlan(null);

    // Basic client-side validation
    if (!age || !weight || !activityLevel) {
      setError("Please fill age, weight, and activity level.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/diet/diet-plan', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: Number(age),
          weight: Number(weight),
          conditions,
          activityLevel,
          planType,
        }),
      });

      if (!res.ok) {
        // Try reading JSON error, fallback to text
        let msg = `Request failed with status ${res.status}`;
        try {
          const data = await res.json();
          if (data && (data.error || data.message)) {
            msg = data.error || data.message;
          }
        } catch (_) {
          const text = await res.text();
          if (text) msg = text;
        }
        throw new Error(msg);
      }

      const data = await res.json();
      setDietPlan(data);
    } catch (err) {
      console.error("Nutrition fetch error:", err);
      setError(err?.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-center mb-6">Create Your Nutrition Plan</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-lg font-medium mb-2" htmlFor="age">
              Age
            </label>
            <input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
              min="1"
            />
          </div>

          <div className="mb-4">
            <label className="block text-lg font-medium mb-2" htmlFor="weight">
              Weight (kg)
            </label>
            <input
              id="weight"
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
              min="1"
            />
          </div>

          <div className="mb-4">
            <label className="block text-lg font-medium mb-2" htmlFor="conditions">
              Medical Conditions (optional)
            </label>
            <input
              id="conditions"
              type="text"
              value={conditions}
              onChange={(e) => setConditions(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          <div className="mb-4">
            <label className="block text-lg font-medium mb-2" htmlFor="activityLevel">
              Activity Level
            </label>
            <select
              id="activityLevel"
              value={activityLevel}
              onChange={(e) => setActivityLevel(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            >
              <option value="">Select Activity Level</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-lg font-medium mb-2" htmlFor="planType">
              Plan Type
            </label>
            <select
              id="planType"
              value={planType}
              onChange={(e) => setPlanType(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            >
              <option value="daily">Daily Plan</option>
              <option value="weekly">Weekly Plan</option>
            </select>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded bg-red-100 text-red-700 border border-red-300 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-green-500 text-white text-lg rounded-lg hover:bg-green-600 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Plan"}
          </button>
        </form>

        {dietPlan && (
          <div className="mt-6">
            <h3 className="text-xl font-semibold">
              Your Customized {dietPlan.planType === 'weekly' ? 'Weekly' : 'Daily'} Diet Plan
            </h3>
            {dietPlan.planType === 'weekly' ? (
              <div className="mt-4 space-y-6">
                {Object.entries(dietPlan.plan).map(([day, meals]) => (
                  <div key={day} className="border rounded-lg p-4 bg-gray-50">
                    <h4 className="text-lg font-medium text-gray-800 mb-2">{day}</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong>Breakfast:</strong> {meals.breakfast}</li>
                      <li><strong>Lunch:</strong> {meals.lunch}</li>
                      <li><strong>Dinner:</strong> {meals.dinner}</li>
                      <li><strong>Snacks:</strong> {meals.snacks}</li>
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li><strong>Breakfast:</strong> {dietPlan.plan.breakfast}</li>
                <li><strong>Lunch:</strong> {dietPlan.plan.lunch}</li>
                <li><strong>Dinner:</strong> {dietPlan.plan.dinner}</li>
                <li><strong>Snacks:</strong> {dietPlan.plan.snacks}</li>
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Nutrition;

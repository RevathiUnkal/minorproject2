import React, { useState, useEffect } from "react";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

const Medication = () => {
  const { addToCart, removeFromCart, cart, message } = useCart();
  const navigate = useNavigate();
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);



  const medicines = [
    {
      name: "Aspirin",
      description: "Prevents clots & reduces heart attack risk",
      type: "Antiplatelet",
      price: 50,
      dosage: "81-325 mg daily, as prescribed",
      sideEffects: "Stomach upset, heartburn, increased bleeding risk",
      indications: "Prevents heart attacks and strokes in high-risk patients",
      precautions: "Avoid if you have ulcers, bleeding disorders, or are allergic to aspirin"
    },
    {
      name: "Statins",
      description: "Lowers cholesterol",
      type: "Lipid-lowering",
      price: 120,
      dosage: "10-80 mg daily, depending on type (e.g., Atorvastatin)",
      sideEffects: "Muscle pain, liver enzyme elevation, digestive issues",
      indications: "Reduces LDL cholesterol and cardiovascular risk",
      precautions: "Monitor liver function; avoid with certain grapefruit interactions"
    },
    {
      name: "Lisinopril",
      description: "Reduces blood pressure",
      type: "ACE Inhibitor",
      price: 90,
      dosage: "5-40 mg once daily",
      sideEffects: "Dry cough, dizziness, elevated potassium levels",
      indications: "Treats hypertension and heart failure",
      precautions: "Avoid in pregnancy; monitor kidney function and potassium"
    },
    {
      name: "Metoprolol",
      description: "Controls heart rate",
      type: "Beta-Blocker",
      price: 110,
      dosage: "25-200 mg daily, in divided doses if needed",
      sideEffects: "Fatigue, slow heart rate, cold hands/feet",
      indications: "Manages hypertension, angina, and post-heart attack care",
      precautions: "Do not stop abruptly; avoid in asthma or severe bradycardia"
    },
    {
      name: "Warfarin",
      description: "Prevents blood clots",
      type: "Anticoagulant",
      price: 85,
      dosage: "2-10 mg daily, adjusted based on INR monitoring",
      sideEffects: "Bleeding, bruising, skin necrosis",
      indications: "Prevents stroke in atrial fibrillation and treats DVT/PE",
      precautions: "Regular blood monitoring required; avoid sudden diet changes"
    },
    {
      name: "Clopidogrel",
      description: "Prevents platelet aggregation",
      type: "Antiplatelet",
      price: 150,
      dosage: "75 mg once daily",
      sideEffects: "Bleeding, bruising, stomach upset",
      indications: "Reduces cardiovascular events in high-risk patients",
      precautions: "Monitor for bleeding; avoid with proton pump inhibitors"
    },
    {
      name: "Amlodipine",
      description: "Relaxes blood vessels",
      type: "Calcium Channel Blocker",
      price: 95,
      dosage: "2.5-10 mg once daily",
      sideEffects: "Swelling in legs, dizziness, flushing",
      indications: "Treats hypertension and angina",
      precautions: "Avoid grapefruit juice; monitor blood pressure closely"
    },
    {
      name: "Furosemide",
      description: "Reduces fluid retention",
      type: "Diuretic",
      price: 70,
      dosage: "20-80 mg daily, in divided doses",
      sideEffects: "Increased urination, electrolyte imbalance, dizziness",
      indications: "Treats edema and hypertension",
      precautions: "Monitor potassium levels; avoid dehydration"
    },
    {
      name: "Digoxin",
      description: "Strengthens heart contractions",
      type: "Cardiac Glycoside",
      price: 130,
      dosage: "0.125-0.25 mg daily",
      sideEffects: "Nausea, vision changes, irregular heartbeat",
      indications: "Treats heart failure and atrial fibrillation",
      precautions: "Monitor heart rate and potassium; avoid certain medications"
    },
    {
      name: "Nitroglycerin",
      description: "Relieves chest pain",
      type: "Vasodilator",
      price: 200,
      dosage: "0.3-0.6 mg sublingually as needed",
      sideEffects: "Headache, dizziness, flushing",
      indications: "Treats angina pectoris",
      precautions: "Store properly; avoid alcohol; sit down when taking"
    },
    {
      name: "Spironolactone",
      description: "Blocks aldosterone effects",
      type: "Mineralocorticoid Receptor Antagonist",
      price: 140,
      dosage: "25-50 mg daily",
      sideEffects: "Increased urination, hyperkalemia, gynecomastia",
      indications: "Treats heart failure and hypertension",
      precautions: "Monitor potassium and kidney function"
    },
    {
      name: "Losartan",
      description: "Blocks angiotensin effects",
      type: "ARB",
      price: 100,
      dosage: "25-100 mg once daily",
      sideEffects: "Dizziness, hyperkalemia, kidney function changes",
      indications: "Treats hypertension and protects kidneys",
      precautions: "Avoid in pregnancy; monitor blood pressure and potassium"
    },
  ];

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center text-indigo-700 mb-4">24/7 Medication</h1>
      <p className="text-lg text-center text-gray-700 mb-10">Get access to reliable heart medications anytime.</p>

      {message && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded text-center font-semibold">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {medicines.map((medicine) => (
          <div key={medicine.name} className="bg-white rounded-xl p-6 shadow-md flex flex-col justify-between relative">

            <div>
              <h2 className="text-2xl font-semibold text-indigo-600">{medicine.name}</h2>
              <p className="text-gray-600 mt-2">{medicine.description}</p>
              <p className="text-sm text-gray-500 mt-1 italic">Type: {medicine.type}</p>
              <p className="text-green-600 font-semibold mt-3">₹ {medicine.price}</p>
            </div>
            <div className="flex flex-col space-y-2 mt-4">
              <button
                onClick={() => {
                  setSelectedMedicine(medicine);
                  setShowModal(true);
                }}
                className="self-center bg-purple-600 text-white py-2 px-6 rounded hover:bg-purple-700 transition-all"
              >
                View Details
              </button>
              <button
                onClick={() => addToCart(medicine)}
                className="self-center bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition-all"
              >
                Add to Cart
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Modal for Medicine Details */}
      {showModal && selectedMedicine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-indigo-600">{selectedMedicine.name}</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-3xl font-bold"
              >
                &times;
              </button>
            </div>
            <div className="space-y-4 text-gray-700">
              <div>
                <strong className="text-indigo-600">Description:</strong>
                <p className="mt-1">{selectedMedicine.description}</p>
              </div>
              <div>
                <strong className="text-indigo-600">Type:</strong>
                <p className="mt-1">{selectedMedicine.type}</p>
              </div>
              <div>
                <strong className="text-indigo-600">Price:</strong>
                <p className="mt-1 text-green-600 font-semibold">₹ {selectedMedicine.price}</p>
              </div>
              <div>
                <strong className="text-indigo-600">Dosage:</strong>
                <p className="mt-1">{selectedMedicine.dosage}</p>
              </div>
              <div>
                <strong className="text-indigo-600">Indications:</strong>
                <p className="mt-1">{selectedMedicine.indications}</p>
              </div>
              <div>
                <strong className="text-indigo-600">Side Effects:</strong>
                <p className="mt-1 text-orange-600">{selectedMedicine.sideEffects}</p>
              </div>
              <div>
                <strong className="text-indigo-600">Precautions:</strong>
                <p className="mt-1 text-red-600">{selectedMedicine.precautions}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowModal(false);
                  addToCart(selectedMedicine);
                }}
                className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition-all"
              >
                Add to Cart
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-500 text-white py-2 px-6 rounded hover:bg-gray-600 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default Medication;

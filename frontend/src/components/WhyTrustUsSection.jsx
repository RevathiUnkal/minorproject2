import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";

const WhyTrustUsSection = () => {
  const { cart } = useCart();

  return (
    <section className="py-16 px-8">
      <h2 className="text-4xl font-bold text-center text-red-600 mb-8">Why Trust Us?</h2>
      <div className="flex flex-wrap justify-center space-x-6 overflow-x-auto scrollbar-hide p-4">
        {[
          {
            title: "Certified Cardiologists",
            description: "Our team consists of board-certified cardiologists with years of experience in cardiovascular care, ensuring you receive expert medical advice and treatment."
          },
          {
            title: "Secure & Private",
            description: "Your health data is protected with enterprise-grade encryption and HIPAA-compliant security measures, keeping your personal and medical information completely confidential."
          },
          {
            title: "AI-Powered Predictions",
            description: "Advanced machine learning algorithms analyze your health data to provide accurate heart disease risk assessments and personalized prevention strategies."
          },
          {
            title: "Trusted by Thousands",
            description: "Join thousands of satisfied patients who have improved their heart health through our comprehensive care platform and proven treatment methods."
          }
        ].map((item, index) => (
          <div key={index} className="flex-none w-64 p-6 bg-white shadow-lg rounded-lg text-center m-2">
            <h3 className="text-xl font-bold text-red-500 mb-3">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Services Section with Cart */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-8">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Medication Service */}
          <Link to="/medication" className="block">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="text-center">
                <div className="text-4xl mb-4">💊</div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Medication</h3>
                <p className="text-gray-600">Access heart medications and manage your prescriptions with ease.</p>
              </div>
            </div>
          </Link>

          {/* Cart Service */}
          <Link to="/cart" className="block">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200 relative">
              <div className="text-center">
                <div className="text-4xl mb-4">🛒</div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Cart</h3>
                <p className="text-gray-600">View and manage your medication cart.</p>
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </div>
            </div>
          </Link>

          {/* Other Services */}
          <Link to="/find-doctor" className="block">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="text-center">
                <div className="text-4xl mb-4">👨‍⚕️</div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Find Doctor</h3>
                <p className="text-gray-600">Connect with certified cardiologists in your area.</p>
              </div>
            </div>
          </Link>

          <Link to="/lab-consult" className="block">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="text-center">
                <div className="text-4xl mb-4">🧪</div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Lab Tests</h3>
                <p className="text-gray-600">Book and manage your laboratory tests.</p>
              </div>
            </div>
          </Link>

          <Link to="/nutrition" className="block">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="text-center">
                <div className="text-4xl mb-4">🥗</div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Nutrition</h3>
                <p className="text-gray-600">Get personalized diet plans for heart health.</p>
              </div>
            </div>
          </Link>

          <Link to="/emergency" className="block">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="text-center">
                <div className="text-4xl mb-4">🚑</div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Emergency</h3>
                <p className="text-gray-600">24/7 emergency cardiac care services.</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyTrustUsSection;

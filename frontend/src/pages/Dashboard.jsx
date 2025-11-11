import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import WhyTrustUsSection from "../components/WhyTrustUsSection";
import About from "./About";
import Footer from "../components/Footer";
import axios from "axios";

const faqs = [
  { question: "What is your medical care?", answer: "One Medical provides high-quality and affordable service through innovative design, excellent customer service, and technology." },
  { question: "What happens if I need to go to a hospital?", answer: "Our team will guide you to the best facility based on your medical needs and insurance coverage." },
  { question: "Can I visit your medical office?", answer: "Yes, you can schedule an appointment or walk in during our working hours for medical consultations and check-ups." },
  { question: "Does your service provide urgent care?", answer: "Yes, we offer urgent care services for non-life-threatening emergencies, ensuring quick medical attention." },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(null);
  return (
    <section className="py-16 px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-red-600">Most questions by our beloved patients</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-100 p-4 rounded-lg shadow">
              <button
                className="flex justify-between w-full text-lg font-semibold text-left text-gray-700 focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                {faq.question}
                <span className="text-red-500 text-xl">
                  {openIndex === index ? "➖" : "➕"}
                </span>
              </button>
              {openIndex === index && <p className="mt-2 text-gray-600">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Dashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/api/doctors")
      .then((response) => {
        setDoctors(response.data.slice(0, 3)); // Show only first 3 doctors as featured
      })
      .catch((error) => {
        console.error("Error fetching doctors:", error);
      });
  }, []);

  return (
    <div>
      <HeroSection />
      <WhyTrustUsSection />

      <section className="py-16 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-red-600 mb-6">Featured Doctors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <div key={doctor._id} className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl font-semibold">{doctor.name}</h3>
                <p className="text-gray-600">{doctor.specialty}</p>
                <p className="text-gray-600">Experience: {doctor.experience} years</p>
                <p className="text-gray-600">
                  Location: {doctor.location && doctor.location.coordinates
                    ? `Lat: ${doctor.location.coordinates[1].toFixed(4)}, Lng: ${doctor.location.coordinates[0].toFixed(4)}`
                    : "N/A"}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <a href="/find-doctor" className="text-red-600 font-semibold hover:underline">
              View All Doctors
            </a>
          </div>
        </div>
      </section>

      <FAQSection />
      <About />
      <Footer />

      {/* Floating Chatbot Button */}
      <button
        onClick={() => navigate("/chatbot")}
        className="fixed bottom-6 right-6 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 transition duration-300 z-50"
        title="Chat with AI Assistant"
      >
        💬
      </button>
    </div>
  );
};

export default Dashboard;

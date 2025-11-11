import axios from "axios";

export const predictDisease = async (req, res) => {
  try {
    const { features } = req.body;

    // 🔗 Forward request to ML backend (Flask/FastAPI)
    const response = await axios.post("http://localhost:5000/predict", { features });

    res.json({
      success: true,
      prediction: response.data.prediction,
    });
  } catch (error) {
    console.error("❌ Prediction Error:", error.message);
    res.status(500).json({
      success: false,
      error: "Error in ML prediction",
      details: error.response?.data || error.message || "Unknown error",
    });
  }
};

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import axios from "axios";
import App from "./App";
import "./index.css";

/* Removed axios.defaults.baseURL to avoid conflict with proxy middleware */
// if (process.env.REACT_APP_API_URL) {
//   axios.defaults.baseURL = process.env.REACT_APP_API_URL;
// }

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Router>
    <App />
  </Router>
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Sect2 from "./components/LandingPage/Sect2.jsx";
import Sect4 from "./components/LandingPage/Sect4.jsx";
import Client from "./components/ProductsList/Client.jsx";
createRoot(document.getElementById("root")).render(
<StrictMode>
  <Client />
  <Sect2 />
  <Sect4 />
  
</StrictMode>
);

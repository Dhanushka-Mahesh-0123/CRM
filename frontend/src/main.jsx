import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./contexts/useAuth.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <BrowserRouter>
      {/* <Router> */}
      <App />
      {/* </Router> */}
    </BrowserRouter>
  </AuthProvider>
);

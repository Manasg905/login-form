import { useNavigate } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <h2>Welcome to PopX</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <button className="btn" onClick={() => navigate("/create")}>Create Account</button>
      <button className="btn-outline" onClick={() => navigate("/login")}>Already Registered? Login</button>
    </div>
  );
}

export default Welcome;

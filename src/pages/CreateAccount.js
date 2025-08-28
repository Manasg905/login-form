import "./Form.css";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/account"); // go to Account Settings after form submit
  };
  // const navigate = useNavigate();
  return (
    <div className="form-container">
      <h2>Create your PopX account</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required />
        <input type="text" placeholder="Phone number" required />
        <input type="email" placeholder="Email address" required />
        <input type="password" placeholder="Password" required />
        <input type="text" placeholder="Company name" />

        <label>Are you an Agency?</label>
        <div className="radio-group">
          <label><input type="radio" name="agency" /> Yes</label>
          <label><input type="radio" name="agency" /> No</label>
        </div>

        <button type="submit" className="btn" >Create Account</button>
      </form>
    </div>
  );
}

export default CreateAccount;

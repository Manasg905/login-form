import "./Form.css";

function Login() {
  return (
    <div className="form-container">
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <form>
        <input type="email" placeholder="Email address" required />
        <input type="password" placeholder="Password" required />
        <button type="submit" className="btn">Login</button>
      </form>
    </div>
  );
}

export default Login;

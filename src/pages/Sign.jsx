import { Link } from "react-router-dom";
import "../assets/styles/signup.css";
import image15 from "../assets/image/aruuke.svg"
import image16 from "../assets/image/gool.svg"




function Sign() {
  return (
    <div className="container">
      <div className="left">
  <img className="gool" src={image15} alt="" />
      </div>

      <div className="right">
        <h1>Create an account</h1>
        <p>Enter your details below</p>

        <input type="text" placeholder="Name" />
        <input type="text" placeholder="Email or Phone Number" />
        <input type="password" placeholder="Password" />

        <button className="createBtn">Create Account</button>

        <button className="googleBtn">
          <img  src={image16} className="googleIcon" />
          Sign up with Google
        </button>

        <p className="loginText">
          Already have account?{" "}
          <Link to="/login"C className="loginLink">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default Sign;
import { Link } from "react-router-dom";
import image15 from "../assets/image/aruuke.svg"
import "../assets/styles/login.css";


function Login() {
  return (
    <div >
      <div className="containe">
        <div className="lef">
          <img className="goo" src={image15} alt="" />
        </div>

        <div className="righ">
          <h1>Log in to Exclusive</h1>
          <p>Enter your details below</p>

          <input type="text" placeholder="Name" />
          <input type="text" placeholder="Email or Phone Number" />
          <input type="password" placeholder="Password" />

          <button className="createBt">Log In</button>
          <p>Forget Password?</p>


        </div>
        <Link to="/">Back to Signup</Link>
      </div>
    </div>
  );
}

export default Login;
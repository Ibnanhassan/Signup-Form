import "./Registration.css";
import { 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  getAuth 
} from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { app } from "../../firebase"
import SignupInput from "./input field/SignupInput";

function Registration() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();
  const navigate = useNavigate();

  const HandleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      console.log("Logged In");
      navigate('/home'); // Navigate to home after login
    } catch (error) {
      console.log(error.code);
      setError(error.message);
    }
  };

  const HandleGoogleLogin = async () => {
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      console.log("Google Login Done");
      navigate('/home'); // Navigate to home after Google login
    } catch (error) {
      console.log(error);
      setError(error.message);
    }
  };

  const HandleSignUpClick = () => {
    alert("Sign up button clicked!");
  };

  return (
    <div className="container">
      {error && <p style={{color: 'red', marginBottom: '10px'}}>{error}</p>}

      <form className="log" onSubmit={HandleLogin}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        <button type="submit">Log in</button>
      </form>

      <div className="googlesignup">
        <button type="button" onClick={HandleSignUpClick}>
          Sign Up
        </button>
        <button type="button" className="googleLogin" onClick={HandleGoogleLogin}>
          Continue With Google
        </button>
        <SignupInput 
          
        
        />
      </div>
    </div>
  );
}

export default Registration;
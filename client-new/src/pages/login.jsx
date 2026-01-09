import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Axios zaroori hai!

const Login = ({ setUser }) => { 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState(''); 
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1. BACKEND KO CALL KARO
      const url = isLogin 
        ? 'http://localhost:5000/api/auth/login' 
        : 'http://localhost:5000/api/auth/register';

      const payload = isLogin 
        ? { email, password } 
        : { username, email, password };

      const res = await axios.post(url, payload);

      // 2. REAL DATA SAVE KARO (Ab token "fake" nahi hoga)
      // res.data mein backend se { token, username, email } mil raha hai
      localStorage.setItem('user', JSON.stringify(res.data));
      
      // 3. Update App State
      if (setUser) setUser(res.data);
      
      alert(isLogin ? "Login Success!" : "Registered Successfully!");
      navigate('/');

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{isLogin ? "Sign In" : "Sign Up"}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Username" 
              required 
              onChange={(e) => setUsername(e.target.value)} 
            />
          )}
          
          <input 
            type="email" 
            placeholder="Email" 
            required 
            onChange={(e) => setEmail(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            required 
            onChange={(e) => setPassword(e.target.value)} 
          />
          
          <button type="submit">{isLogin ? "Sign In" : "Register"}</button>
        </form>
        <p onClick={() => setIsLogin(!isLogin)} style={{cursor: 'pointer', marginTop: '10px', color: 'blue'}}>
          {isLogin ? "New to MovieAI? Sign up now." : "Already have an account? Sign in."}
        </p>
      </div>
    </div>
  );
};

export default Login;
import React, { useState } from 'react';
import "../Css/loginsignup.css";

function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    if (!name || !password) {
      alert("Please fill in both username and password.");
      return;
    }

    const loginData = {
      username: name,
      email: email,       
      password: password
    };

    try {
      const response = await fetch('http://localhost:5298/api/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message);
      } else {
        alert(result.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server error");
    }
  };

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>Login</h1>
        <form className="loginsignup-filed" onSubmit={handleLoginSubmit}>
          <input type="text" placeholder='Your Name' value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder='Email Address' value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit">Continue</button>
        </form>
      </div>
    </div>
  );
}

export default Login;

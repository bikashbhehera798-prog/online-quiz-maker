import React, { useState } from 'react';

function LoginRegister() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    alert('Login feature to be implemented.');
  };

  const handleRegister = () => {
    alert('Register feature to be implemented.');
  };

  return (
    <div>
      <h2>Login / Register</h2>
      <div>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default LoginRegister;

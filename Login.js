import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function submit(e) {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      setUser(JSON.parse(atob(data.token.split('.')[1])));
      setMessage('Logged in as ' + data.role);
    } else {
      setMessage(data.error || 'Invalid login');
    }
  }

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
      <p>{message}</p>
      <Link to="/register">Don't have an account? Register here</Link>
    </form>
  );
}

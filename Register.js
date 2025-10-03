import React, { useState } from 'react';

export default function Register() {
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student'); // default role
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, full_name: fullName, role })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Registration successful! ID: ' + data.id);
      } else {
        setMessage('Error: ' + (data.error || 'Unknown'));
      }
    } catch (err) {
      setMessage('Network error: ' + err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Full Name"
        value={fullName}
        onChange={e => setFullName(e.target.value)}
        required
      />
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
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="lecturer">Lecturer</option>
        <option value="prl">PRL</option>
        <option value="pl">PL</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">Register</button>
      <p>{message}</p>
    </form>
  );
}

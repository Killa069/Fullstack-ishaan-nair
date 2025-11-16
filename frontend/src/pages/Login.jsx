// src/pages/Login.jsx
import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await API.post('/auth/login', form);
      const { accessToken, user } = res.data.data;
      localStorage.setItem('accessToken', accessToken);
      if (onLogin) onLogin(user);
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/');
    } catch (error) {
      setErr(error?.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submit} style={{ maxWidth: 400 }}>
        <div>
          <label>Email</label><br />
          <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        </div>
        <div style={{ marginTop: 10 }}>
          <button type="submit">Login</button>
        </div>
        <div style={{ color: 'red', marginTop: 10 }}>{err}</div>
      </form>
    </div>
  );
}
removeEventListener
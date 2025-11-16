import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Signup({ onSignup }){
  const [form, setForm] = useState({ name:'', email:'', password:'', address:'' });
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    setErrors([]);
    try {
      const res = await API.post('/auth/signup', form);
      const { accessToken, user } = res.data.data;
      localStorage.setItem('accessToken', accessToken);
      onSignup(user);
      navigate('/');
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || err?.response?.data?.errors || err.message;
      setErrors(Array.isArray(msg) ? msg : [msg]);
    }
  }

  return (
    <div>
      <h2>Signup</h2>
      <form onSubmit={submit} style={{maxWidth:400}}>
        <div><label>Name (min 20 chars)</label><br/>
          <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
        </div>
        <div><label>Email</label><br/>
          <input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        </div>
        <div><label>Address</label><br/>
          <textarea value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
        </div>
        <div><label>Password (8-16 chars, 1 uppercase, 1 special)</label><br/>
          <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        </div>
        <div style={{marginTop:10}}>
          <button type="submit">Create account</button>
        </div>
        <div style={{color:'red', marginTop:10}}>
          {errors.map((er,i)=><div key={i}>{er}</div>)}
        </div>
      </form>
    </div>
  );
}

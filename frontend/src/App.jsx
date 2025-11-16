import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Stores from './pages/Stores';

function App(){
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem('user');
    return s ? JSON.parse(s) : null;
  });

  const navigate = useNavigate();

  function handleLogout(){
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  }

  useEffect(() => {
    // if user exists, stay; else redirect to login
  }, [user]);

  return (
    <div style={{maxWidth:900, margin:'0 auto', padding:20, fontFamily:'Arial, sans-serif'}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20}}>
        <h1 style={{margin:0}}>Store Ratings</h1>
        <nav>
          {user ? (
            <>
              <span style={{marginRight:10}}>Hello, {user.name}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{marginRight:10}}>Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Stores user={user} />} />
        <Route path="/login" element={<Login onLogin={u => { setUser(u); localStorage.setItem('user', JSON.stringify(u)); }} />} />
        <Route path="/signup" element={<Signup onSignup={u => { setUser(u); localStorage.setItem('user', JSON.stringify(u)); }} />} />
        <Route path="*" element={<Stores user={user} />} />
      </Routes>
    </div>
  );
}

export default App;

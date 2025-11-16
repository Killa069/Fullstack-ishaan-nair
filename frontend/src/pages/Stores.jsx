import React, { useEffect, useState } from 'react';
import API from '../services/api';
import StoreCard from '../components/StoreCard';

export default function Stores({ user }){
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);

  async function fetchStores(){
    setLoading(true);
    try {
      const res = await API.get(`/stores?name=${encodeURIComponent(q)}`);
      setStores(res.data.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  }

  useEffect(()=>{ fetchStores(); }, []);

  return (
    <div>
      <h2>Stores</h2>
      <div style={{marginBottom:12}}>
        <input placeholder="Search by name" value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={fetchStores} style={{marginLeft:8}}>Search</button>
      </div>

      {loading ? <div>Loading...</div> : (
        <>
          {stores.length === 0 && <div>No stores yet</div>}
          <div style={{display:'grid', gap:12}}>
            {stores.map(s => <StoreCard key={s.id} store={s} user={user} onUpdate={() => fetchStores()} />)}
          </div>
        </>
      )}
    </div>
  );
}

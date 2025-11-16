import React, { useState, useEffect } from 'react';
import RatingInput from './RatingInput';
import API from '../services/api';

export default function StoreCard({ store, user, onUpdate }){
  const [userRating, setUserRating] = useState(null);
  const [average, setAverage] = useState(store.averageRating ?? 0);

  // Optionally fetch user's rating (if backend supports it). For now, show stored average and ratingsCount.

  useEffect(()=>{ setAverage(store.averageRating ?? 0); }, [store]);

  async function submitRating(value){
    try {
      const res = await API.post(`/stores/${store.id}/ratings`, { value });
      setAverage(res.data.data.averageRating);
      setUserRating(value);
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Failed to submit rating');
    }
  }

  return (
    <div style={{border:'1px solid #ddd', padding:12, borderRadius:6, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
      <div>
        <div style={{fontWeight:700}}>{store.name}</div>
        <div style={{fontSize:13, color:'#555'}}>{store.address}</div>
        <div style={{marginTop:8}}>Average: {average} ({store.ratingsCount || 0})</div>
      </div>

      <div style={{textAlign:'right'}}>
        {user ? (
          <RatingInput initial={userRating} onSubmit={submitRating} />
        ) : (
          <div style={{fontSize:12}}>Login to rate</div>
        )}
      </div>
    </div>
  );
}

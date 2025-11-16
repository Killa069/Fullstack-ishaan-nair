import React, { useState } from 'react';

export default function RatingInput({ initial = null, onSubmit }){
  const [val, setVal] = useState(initial);

  function choose(v){
    setVal(v);
    if (onSubmit) onSubmit(v);
  }

  return (
    <div>
      <div style={{marginBottom:6}}>Your rating:</div>
      <div>
        {[1,2,3,4,5].map(n => (
          <button
            key={n}
            onClick={() => choose(n)}
            style={{
              marginLeft:6,
              padding:'6px 8px',
              borderRadius:4,
              background: val === n ? '#333' : '#eee',
              color: val === n ? '#fff' : '#000',
              border:'none',
              cursor:'pointer'
            }}
          >{n}</button>
        ))}
      </div>
    </div>
  );
}

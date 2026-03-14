import React, { useState } from 'react';

export default function InputBar({ onSend }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() !== '') {
      onSend(text.trim()); // <-- this updates the parent state
      setText('');         // clear input
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div style={{ display: 'flex', marginTop: '10px' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your message..."
        style={{
          flex: 1,
          padding: '10px',
          borderRadius: '5px 0 0 5px',
          border: '1px solid #ccc',
          outline: 'none',
        }}
      />
      <button
        onClick={handleSend}
        style={{
          padding: '10px 20px',
          borderRadius: '0 5px 5px 0',
          border: '1px solid #ccc',
          backgroundColor: '#4f46e5',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        Send
      </button>
    </div>
  );
}

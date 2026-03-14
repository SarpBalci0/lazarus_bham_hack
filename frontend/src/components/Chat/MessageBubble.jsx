import React from 'react';

export default function MessageBubble({ text, sender }) {
  const isUser = sender === 'user';

  const bubbleStyle = {
    maxWidth: '70%',
    padding: '10px 15px',
    margin: '5px 0',
    borderRadius: '15px',
    backgroundColor: isUser ? '#4f46e5' : '#e5e7eb', // purple for user, gray for AI
    color: isUser ? 'white' : 'black',
    alignSelf: isUser ? 'flex-end' : 'flex-start',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...bubbleStyle }}>
      {text}
    </div>
  );
}

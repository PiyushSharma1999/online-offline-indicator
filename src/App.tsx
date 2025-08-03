import { useEffect, useState } from 'react'
import io from 'socket.io-client';
import './App.css'

const socket = io('http://localhost:3000');

function App() {
  const [message, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    socket.on('message', (msg: string) => {
      setMessages((prev) => [...prev, msg]);
    });
    
    return () => {
      socket.off('message');
    };
  }, []);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit('message', input);
      setInput('');
    }
  };

  return (
    <div style={{ padding: '20px'}}>
      <h1>Socket.IO Chat</h1>
      <ul>
        {message.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
      <input 
        value={input}
        onChange = {(e) => setInput(e.target.value)}
        placeholder="Type a message"
        />
        <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App

import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [facts, setFacts] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/facts/')
      .then(res => res.json())
      .then(data => setFacts(data));
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">📌 Facts List</h1>
      <ul className="facts-list">
        {facts.map(f => (
          <li key={f.id} className="fact-item">
            {f.fact}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

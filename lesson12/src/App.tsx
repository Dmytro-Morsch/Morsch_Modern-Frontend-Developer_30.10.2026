import { useState } from 'react';

import { SmileCard } from './SmileCard/SmileCard.tsx';

import './App.css';

type Emoji = {
  id: number;
  icon: string;
  counter: number;
};

export default function App() {
  const [emojis, setEmojis] = useState<Emoji[]>([
    { id: 1, icon: '😀', counter: 0 },
    { id: 2, icon: '😂', counter: 0 },
    { id: 3, icon: '😊', counter: 0 },
    { id: 4, icon: '😎', counter: 0 },
    { id: 5, icon: '😜', counter: 0 }
  ]);
  const [winner, setWinner] = useState<Emoji | null>(null);
  const [isDraw, setIsDraw] = useState(false);

  const handleIncrement = (id: number) => {
    setEmojis((prevEmojis) =>
      prevEmojis.map((emoji) =>
        emoji.id === id ? { ...emoji, counter: emoji.counter + 1 } : emoji
      )
    );
  };

  const handleWinner = () => {
    const emoji = emojis.reduce((prev, current) =>
      prev.counter > current.counter ? prev : current
    );
    if (emoji.counter > 0) {
      setIsDraw(false);
      setWinner(emoji);
    } else {
      setIsDraw(true);
    }
  };

  return (
    <div className="main">
      <div className="emojis">
        {emojis.map((emoji) => (
          <SmileCard
            key={emoji.id}
            icon={emoji.icon}
            counter={emoji.counter}
            onIncrement={() => handleIncrement(emoji.id)}
          />
        ))}
      </div>
      <div className="btn-block">
        <button onClick={() => handleWinner()}>Resolve winner</button>
      </div>
      {winner && !isDraw && (
        <div className="winner-block">
          <h1 className="winner-text">The winner!</h1>
          <div className="winner-icon">{winner.icon}</div>
          <div className="winner-counter">{winner.counter}</div>
        </div>
      )}
      {isDraw && <h1 className="draw-block">Draw!</h1>}
    </div>
  );
}

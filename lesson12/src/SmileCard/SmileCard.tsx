import './SmileCard.css';

interface SmileCardProps {
  icon: string;
  counter: number;
  onIncrement: () => void;
}

export function SmileCard({ icon, counter, onIncrement }: SmileCardProps) {
  return (
    <div className="emoji-block">
      <button onClick={onIncrement}>{icon}</button>
      <span className="counter">{counter}</span>
    </div>
  );
}

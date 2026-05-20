import { cardContext } from './context';
import { useContext } from 'react';
//Refactor this to use the useContext hook
export const Card = () => {
  const card = useContext(cardContext);
  return (
    <div className="card" style={{ backgroundColor: card.color }}>
      <h3>{card.text}</h3>
    </div>
  );
};

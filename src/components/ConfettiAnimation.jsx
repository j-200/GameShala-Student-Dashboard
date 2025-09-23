import { useEffect, useState } from 'react';

export default function ConfettiAnimation() {
  const [confettiPieces, setConfettiPieces] = useState([]);

  useEffect(() => {
    const pieces = [];
    const colors = ['#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ef4444', '#f97316'];
    
    for (let i = 0; i < 50; i++) {
      pieces.push({
        id: i,
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 3
      });
    }
    
    setConfettiPieces(pieces);
  }, []);

  return (
    <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-2 h-2 animate-confetti-fall"
          style={{
            left: `${piece.x}%`,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
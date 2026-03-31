import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setFood(generateFood());
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, generateFood, isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-black border-2 border-glitch-cyan shadow-[4px_4px_0px_#ff00ff] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-glitch-magenta/30 animate-pulse" />
      
      <div className="flex justify-between w-full items-center z-10">
        <h2 className="text-3xl font-pixel glitch-text text-glitch-cyan uppercase tracking-widest">SNAKE_PROCESS</h2>
        <div className="text-2xl font-pixel text-glitch-magenta">
          DATA_COLLECTED: <span className="text-glitch-yellow">{score}</span>
        </div>
      </div>

      <div 
        className="relative bg-zinc-950 border-2 border-glitch-cyan overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake segments */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute ${i === 0 ? 'bg-glitch-cyan shadow-[0_0_10px_#00ffff] z-10' : 'bg-glitch-cyan/40'}`}
            style={{
              width: '20px',
              height: '20px',
              left: `${segment.x * 20}px`,
              top: `${segment.y * 20}px`,
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute bg-glitch-magenta shadow-[0_0_15px_#ff00ff]"
          style={{
            width: '18px',
            height: '18px',
            left: `${food.x * 20 + 1}px`,
            top: `${food.y * 20 + 1}px`,
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-glitch-magenta animate-pulse">
            <h3 className="text-5xl font-pixel text-glitch-magenta glitch-text mb-6 uppercase">FATAL_ERROR</h3>
            <button 
              onClick={resetGame}
              className="px-8 py-2 bg-glitch-cyan text-black font-pixel text-2xl hover:bg-glitch-magenta hover:text-white transition-all transform active:scale-95"
            >
              REBOOT_SYSTEM
            </button>
          </div>
        )}

        {/* Pause Overlay */}
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-20">
             <button 
              onClick={() => setIsPaused(false)}
              className="px-10 py-4 bg-glitch-magenta text-black font-pixel text-3xl hover:bg-glitch-cyan transition-all shadow-[4px_4px_0px_#00ffff]"
            >
              INITIATE_SEQUENCE
            </button>
            <p className="mt-6 text-glitch-cyan font-pixel text-lg uppercase animate-pulse">Waiting for input...</p>
          </div>
        )}
      </div>

      <div className="flex gap-6 text-sm font-pixel text-zinc-500 uppercase">
        <span>[DIR_VECTORS: WASD/ARROWS]</span>
        <span>[INTERRUPT: SPACE]</span>
      </div>
    </div>
  );
}

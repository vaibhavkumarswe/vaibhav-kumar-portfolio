import React, { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, RotateCcw, Trophy } from "lucide-react";

interface Position {
  x: number;
  y: number;
}

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export const Snake: React.FC = () => {
  const [gameState, setGameState] = useState<"menu" | "playing" | "gameOver">(
    "menu"
  );
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem("snake-highscore");
    return saved ? parseInt(saved) : 0;
  });

  const gameIntervalRef = useRef<NodeJS.Timeout>();
  const directionRef = useRef<Direction>("RIGHT");

  const BOARD_SIZE = 20;
  const CELL_SIZE = 20;

  const generateFood = useCallback((snakeBody: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
    } while (
      snakeBody.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      )
    );
    return newFood;
  }, []);

  const checkCollision = useCallback(
    (head: Position, body: Position[]): boolean => {
      // Wall collision
      if (
        head.x < 0 ||
        head.x >= BOARD_SIZE ||
        head.y < 0 ||
        head.y >= BOARD_SIZE
      ) {
        return true;
      }

      // Self collision
      return body.some(
        (segment) => segment.x === head.x && segment.y === head.y
      );
    },
    []
  );

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };

      switch (directionRef.current) {
        case "UP":
          head.y -= 1;
          break;
        case "DOWN":
          head.y += 1;
          break;
        case "LEFT":
          head.x -= 1;
          break;
        case "RIGHT":
          head.x += 1;
          break;
      }

      // Check collision
      if (checkCollision(head, newSnake)) {
        setGameState("gameOver");
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem("snake-highscore", score.toString());
        }
        return prevSnake;
      }

      newSnake.unshift(head);

      // Check if food is eaten
      if (head.x === food.x && head.y === food.y) {
        setScore((prev) => prev + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [checkCollision, food, score, highScore, generateFood]);

  useEffect(() => {
    if (gameState === "playing") {
      gameIntervalRef.current = setInterval(moveSnake, 150);
    } else {
      if (gameIntervalRef.current) {
        clearInterval(gameIntervalRef.current);
      }
    }

    return () => {
      if (gameIntervalRef.current) {
        clearInterval(gameIntervalRef.current);
      }
    };
  }, [gameState, moveSnake]);

  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (gameState !== "playing") return;

      const newDirection = (() => {
        switch (e.key) {
          case "ArrowUp":
            return directionRef.current !== "DOWN"
              ? "UP"
              : directionRef.current;
          case "ArrowDown":
            return directionRef.current !== "UP"
              ? "DOWN"
              : directionRef.current;
          case "ArrowLeft":
            return directionRef.current !== "RIGHT"
              ? "LEFT"
              : directionRef.current;
          case "ArrowRight":
            return directionRef.current !== "LEFT"
              ? "RIGHT"
              : directionRef.current;
          default:
            return directionRef.current;
        }
      })();

      directionRef.current = newDirection;
      setDirection(newDirection);
    },
    [gameState]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleKeyPress]);

  const startGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection("RIGHT");
    directionRef.current = "RIGHT";
    setScore(0);
    setGameState("playing");
  };

  const restartGame = () => {
    setGameState("menu");
  };

  const renderBoard = () => {
    const cells = [];
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        const isSnake = snake.some(
          (segment) => segment.x === x && segment.y === y
        );
        const isFood = food.x === x && food.y === y;
        const isHead = snake[0]?.x === x && snake[0]?.y === y;

        cells.push(
          <div
            key={`${x}-${y}`}
            className={`w-5 h-5 border border-white/1 ${
              isHead
                ? "bg-primary"
                : isSnake
                ? "bg-primary/70"
                : isFood
                ? "bg-red-500"
                : "bg-transparent"
            }`}
          />
        );
      }
    }
    return cells;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="bg-glass border-white/1 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Snake Game
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm">Score: {score}</div>
            <div className="text-sm">High Score: {highScore}</div>
          </div>

          <div className="relative">
            <div
              className="grid border-2 border-white/20 rounded-lg p-2 bg-background/50"
              style={{
                gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
                width: BOARD_SIZE * CELL_SIZE + 16,
                height: BOARD_SIZE * CELL_SIZE + 16,
              }}
            >
              {renderBoard()}
            </div>

            {gameState === "menu" && (
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Snake Game</h2>
                <p className="text-center mb-4">Use arrow keys to control</p>
                <Button onClick={startGame} className="mb-2">
                  <Play className="w-4 h-4 mr-2" />
                  Start Game
                </Button>
                <p className="text-sm">High Score: {highScore}</p>
              </div>
            )}

            {gameState === "gameOver" && (
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white rounded-lg">
                <h2 className="text-2xl font-bold mb-2">Game Over!</h2>
                <p className="text-lg mb-2">Score: {score}</p>
                <p className="text-sm mb-4">High Score: {highScore}</p>
                <div className="flex gap-2">
                  <Button onClick={startGame}>
                    <Play className="w-4 h-4 mr-2" />
                    Play Again
                  </Button>
                  <Button onClick={restartGame} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Menu
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="text-center text-sm text-muted-foreground">
            Use arrow keys to control the snake
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

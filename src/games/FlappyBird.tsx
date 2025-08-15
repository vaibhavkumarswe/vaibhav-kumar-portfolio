import React, { useRef, useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, RotateCcw, Trophy } from "lucide-react";

interface Bird {
  x: number;
  y: number;
  velocity: number;
}

interface Pipe {
  x: number;
  topHeight: number;
  bottomY: number;
  passed: boolean;
}

export const FlappyBird: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<"menu" | "playing" | "gameOver">(
    "menu"
  );
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem("flappybird-highscore");
    return saved ? parseInt(saved) : 0;
  });

  const gameLoop = useRef<number>();
  const bird = useRef<Bird>({ x: 50, y: 200, velocity: 0 });
  const pipes = useRef<Pipe[]>([]);
  const gameStarted = useRef(false);

  const CANVAS_WIDTH = 400;
  const CANVAS_HEIGHT = 600;
  const BIRD_SIZE = 20;
  const PIPE_WIDTH = 50;
  const PIPE_GAP = 150;
  const GRAVITY = 0.6;
  const JUMP_FORCE = -12;
  const PIPE_SPEED = 2;

  const resetGame = useCallback(() => {
    bird.current = { x: 50, y: 200, velocity: 0 };
    pipes.current = [];
    setScore(0);
    gameStarted.current = false;
  }, []);

  const addPipe = useCallback(() => {
    const topHeight = Math.random() * (CANVAS_HEIGHT - PIPE_GAP - 100) + 50;
    pipes.current.push({
      x: CANVAS_WIDTH,
      topHeight,
      bottomY: topHeight + PIPE_GAP,
      passed: false,
    });
  }, []);

  const checkCollision = useCallback((bird: Bird, pipes: Pipe[]): boolean => {
    // Ground collision
    if (bird.y + BIRD_SIZE > CANVAS_HEIGHT - 50 || bird.y < 0) {
      return true;
    }

    // Pipe collision
    for (const pipe of pipes) {
      if (
        bird.x + BIRD_SIZE > pipe.x &&
        bird.x < pipe.x + PIPE_WIDTH &&
        (bird.y < pipe.topHeight || bird.y + BIRD_SIZE > pipe.bottomY)
      ) {
        return true;
      }
    }

    return false;
  }, []);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // Clear canvas with gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
      gradient.addColorStop(0, "#87CEEB");
      gradient.addColorStop(1, "#98D8E8");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw ground
      ctx.fillStyle = "#DEB887";
      ctx.fillRect(0, CANVAS_HEIGHT - 50, CANVAS_WIDTH, 50);

      // Draw pipes
      pipes.current.forEach((pipe) => {
        ctx.fillStyle = "#228B22";
        // Top pipe
        ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
        // Bottom pipe
        ctx.fillRect(
          pipe.x,
          pipe.bottomY,
          PIPE_WIDTH,
          CANVAS_HEIGHT - pipe.bottomY - 50
        );

        // Pipe borders
        ctx.strokeStyle = "#006400";
        ctx.lineWidth = 2;
        ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
        ctx.strokeRect(
          pipe.x,
          pipe.bottomY,
          PIPE_WIDTH,
          CANVAS_HEIGHT - pipe.bottomY - 50
        );
      });

      // Draw bird
      ctx.fillStyle = "#FFD700";
      ctx.fillRect(bird.current.x, bird.current.y, BIRD_SIZE, BIRD_SIZE);
      ctx.strokeStyle = "#FFA500";
      ctx.lineWidth = 2;
      ctx.strokeRect(bird.current.x, bird.current.y, BIRD_SIZE, BIRD_SIZE);

      // Draw score
      ctx.fillStyle = "#000";
      ctx.font = "24px Arial";
      ctx.fillText(`Score: ${score}`, 10, 30);
    },
    [score]
  );

  const gameLoop_ = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (gameState === "playing") {
      // Update bird
      bird.current.velocity += GRAVITY;
      bird.current.y += bird.current.velocity;

      // Update pipes
      pipes.current = pipes.current.filter((pipe) => pipe.x > -PIPE_WIDTH);
      pipes.current.forEach((pipe) => {
        pipe.x -= PIPE_SPEED;

        // Score point
        if (!pipe.passed && pipe.x + PIPE_WIDTH < bird.current.x) {
          pipe.passed = true;
          setScore((prev) => prev + 1);
        }
      });

      // Add new pipes
      if (
        pipes.current.length === 0 ||
        pipes.current[pipes.current.length - 1].x < CANVAS_WIDTH - 200
      ) {
        addPipe();
      }

      // Check collision
      if (checkCollision(bird.current, pipes.current)) {
        setGameState("gameOver");
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem("flappybird-highscore", score.toString());
        }
        return;
      }
    }

    draw(ctx);
    gameLoop.current = requestAnimationFrame(gameLoop_);
  }, [gameState, score, highScore, addPipe, checkCollision, draw]);

  useEffect(() => {
    gameLoop.current = requestAnimationFrame(gameLoop_);
    return () => {
      if (gameLoop.current) {
        cancelAnimationFrame(gameLoop.current);
      }
    };
  }, [gameLoop_]);

  const handleJump = useCallback(() => {
    if (gameState === "playing") {
      bird.current.velocity = JUMP_FORCE;
    }
  }, [gameState]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleJump();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleJump]);

  const startGame = () => {
    resetGame();
    setGameState("playing");
  };

  const restartGame = () => {
    resetGame();
    setGameState("menu");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="bg-glass border-white/1 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Flappy Bird
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <canvas
              ref={canvasRef}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              className="border border-white/20 rounded-lg cursor-pointer"
              onClick={handleJump}
            />

            {gameState === "menu" && (
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Flappy Bird</h2>
                <p className="text-center mb-4">Click or press SPACE to jump</p>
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
            Click the canvas or press SPACE to jump
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

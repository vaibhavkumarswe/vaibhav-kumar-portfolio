import React, { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Play, RotateCcw, Timer, Zap, Target } from "lucide-react";

interface Stats {
  wpm: number;
  accuracy: number;
  errors: number;
  timeLeft: number;
}

const sampleTexts = [
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet at least once.",
  "Programming is the art of telling another human being what one wants the computer to do. It requires patience and practice.",
  "Technology is best when it brings people together. Innovation distinguishes between a leader and a follower in any field.",
  "The only way to do great work is to love what you do. If you haven't found it yet, keep looking and don't settle.",
  "Success is not final, failure is not fatal, it is the courage to continue that counts in the journey of life.",
];

export const TypingTest: React.FC = () => {
  const [gameState, setGameState] = useState<"menu" | "playing" | "finished">(
    "menu"
  );
  const [currentText, setCurrentText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [stats, setStats] = useState<Stats>({
    wpm: 0,
    accuracy: 100,
    errors: 0,
    timeLeft: 60,
  });
  const [testDuration, setTestDuration] = useState(60);
  const [bestWPM, setBestWPM] = useState(() => {
    const saved = localStorage.getItem("typing-best-wpm");
    return saved ? parseInt(saved) : 0;
  });

  const startTime = useRef<number>(0);
  const timerRef = useRef<NodeJS.Timeout>();
  const inputRef = useRef<HTMLInputElement>(null);

  const getRandomText = useCallback(() => {
    return sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
  }, []);

  const calculateStats = useCallback(
    (input: string, text: string, timeElapsed: number): Stats => {
      const wordsTyped = input.trim().split(" ").length;
      const minutes = timeElapsed / 60000;
      const wpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;

      let errors = 0;
      for (let i = 0; i < Math.min(input.length, text.length); i++) {
        if (input[i] !== text[i]) {
          errors++;
        }
      }

      const accuracy =
        input.length > 0
          ? Math.round(((input.length - errors) / input.length) * 100)
          : 100;
      const timeLeft = Math.max(
        0,
        testDuration - Math.floor(timeElapsed / 1000)
      );

      return { wpm, accuracy, errors, timeLeft };
    },
    [testDuration]
  );

  const startTest = (duration: number = 60) => {
    setTestDuration(duration);
    setCurrentText(getRandomText());
    setUserInput("");
    setGameState("playing");
    startTime.current = Date.now();
    setStats({ wpm: 0, accuracy: 100, errors: 0, timeLeft: duration });

    // Focus input
    setTimeout(() => inputRef.current?.focus(), 100);

    // Start timer
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime.current;
      const timeLeft = Math.max(0, duration - Math.floor(elapsed / 1000));

      if (timeLeft === 0) {
        finishTest();
      } else {
        setStats((prev) => ({ ...prev, timeLeft }));
      }
    }, 1000);
  };

  const finishTest = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const elapsed = Date.now() - startTime.current;
    const finalStats = calculateStats(userInput, currentText, elapsed);
    setStats(finalStats);
    setGameState("finished");

    // Save best WPM
    if (finalStats.wpm > bestWPM) {
      setBestWPM(finalStats.wpm);
      localStorage.setItem("typing-best-wpm", finalStats.wpm.toString());
    }
  }, [userInput, currentText, calculateStats, bestWPM]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUserInput(value);

    if (gameState === "playing") {
      const elapsed = Date.now() - startTime.current;
      const newStats = calculateStats(value, currentText, elapsed);
      setStats(newStats);

      // Check if test is complete
      if (value === currentText) {
        finishTest();
      }
    }
  };

  const resetTest = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setGameState("menu");
    setUserInput("");
    setCurrentText("");
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const renderText = () => {
    return currentText.split("").map((char, index) => {
      let className = "text-muted-foreground";

      if (index < userInput.length) {
        className =
          userInput[index] === char
            ? "text-emerald-400 bg-emerald-500/20"
            : "text-red-400 bg-red-500/20";
      } else if (index === userInput.length) {
        className = "text-foreground bg-primary/30 animate-pulse";
      }

      return (
        <span key={index} className={`${className} px-0.5 rounded`}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="bg-glass border-white/1 backdrop-blur-xl max-w-4xl w-full">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Typing Speed Test
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {gameState === "menu" && (
            <div className="text-center space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  Test Your Typing Speed
                </h2>
                <p className="text-muted-foreground">
                  Choose a test duration and start typing!
                </p>
              </div>

              <div className="flex justify-center gap-4">
                <Button onClick={() => startTest(30)} variant="outline">
                  <Timer className="w-4 h-4 mr-2" />
                  30 seconds
                </Button>
                <Button onClick={() => startTest(60)}>
                  <Timer className="w-4 h-4 mr-2" />1 minute
                </Button>
                <Button onClick={() => startTest(120)} variant="outline">
                  <Timer className="w-4 h-4 mr-2" />2 minutes
                </Button>
              </div>

              <div className="text-sm text-muted-foreground">
                Best WPM: {bestWPM}
              </div>
            </div>
          )}

          {(gameState === "playing" || gameState === "finished") && (
            <>
              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
                  <CardContent className="p-3">
                    <div className="text-2xl font-bold text-primary">
                      {stats.wpm}
                    </div>
                    <div className="text-xs text-muted-foreground">WPM</div>
                  </CardContent>
                </Card>

                <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
                  <CardContent className="p-3">
                    <div className="text-2xl font-bold text-emerald-400">
                      {stats.accuracy}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Accuracy
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
                  <CardContent className="p-3">
                    <div className="text-2xl font-bold text-red-400">
                      {stats.errors}
                    </div>
                    <div className="text-xs text-muted-foreground">Errors</div>
                  </CardContent>
                </Card>

                <Card className="bg-glass border-white/1 backdrop-blur-xl text-center">
                  <CardContent className="p-3">
                    <div className="text-2xl font-bold text-amber-400">
                      {stats.timeLeft}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Time Left
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Text Display */}
              <Card className="bg-glass border-white/1 backdrop-blur-xl">
                <CardContent className="p-6">
                  <div className="text-lg leading-relaxed font-mono select-none">
                    {renderText()}
                  </div>
                </CardContent>
              </Card>

              {/* Input */}
              <div className="space-y-4">
                <Input
                  ref={inputRef}
                  value={userInput}
                  onChange={handleInputChange}
                  placeholder="Start typing here..."
                  className="text-lg p-4 font-mono"
                  disabled={gameState === "finished"}
                  autoComplete="off"
                  spellCheck={false}
                />

                <div className="flex justify-center gap-2">
                  <Button onClick={resetTest} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                  {gameState === "finished" && (
                    <Button onClick={() => startTest(testDuration)}>
                      <Play className="w-4 h-4 mr-2" />
                      Try Again
                    </Button>
                  )}
                </div>
              </div>

              {gameState === "finished" && (
                <Card className="bg-glass border-white/1 backdrop-blur-xl">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold mb-4">Test Complete!</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-2xl font-bold text-primary">
                          {stats.wpm} WPM
                        </div>
                        <div className="text-muted-foreground">
                          Words per minute
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-emerald-400">
                          {stats.accuracy}%
                        </div>
                        <div className="text-muted-foreground">Accuracy</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-amber-400">
                          {bestWPM} WPM
                        </div>
                        <div className="text-muted-foreground">
                          Personal Best
                        </div>
                      </div>
                    </div>
                    {stats.wpm > bestWPM && (
                      <div className="mt-4 text-primary font-semibold">
                        🎉 New Personal Best!
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

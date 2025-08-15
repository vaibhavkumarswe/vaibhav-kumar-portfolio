import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, CheckCircle, XCircle, Clock } from "lucide-react";

interface TestCase {
  input: any[];
  expected: any;
  description: string;
}

interface TestResult {
  passed: boolean;
  input: any[];
  expected: any;
  actual: any;
  error?: string;
  executionTime: number;
}

interface TestRunnerProps {
  tests: TestCase[];
  userCode: string;
  functionName: string;
}

export const TestRunner: React.FC<TestRunnerProps> = ({
  tests,
  userCode,
  functionName,
}) => {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [totalTime, setTotalTime] = useState(0);

  const runTests = useCallback(async () => {
    if (!userCode.trim()) return;

    setIsRunning(true);
    const results: TestResult[] = [];
    const startTime = performance.now();

    try {
      // Create a safe evaluation environment
      const safeCode = `
        ${userCode}
        
        // Return the function to test
        if (typeof ${functionName} === 'function') {
          ${functionName};
        } else {
          throw new Error('Function ${functionName} is not defined');
        }
      `;

      for (const test of tests) {
        const testStartTime = performance.now();

        try {
          // Create a new function scope for each test
          const testFunction = new Function("return " + safeCode)();
          const result = testFunction(...test.input);
          const testEndTime = performance.now();

          const passed =
            JSON.stringify(result) === JSON.stringify(test.expected);

          results.push({
            passed,
            input: test.input,
            expected: test.expected,
            actual: result,
            executionTime: testEndTime - testStartTime,
          });
        } catch (error) {
          const testEndTime = performance.now();
          results.push({
            passed: false,
            input: test.input,
            expected: test.expected,
            actual: null,
            error: error instanceof Error ? error.message : "Unknown error",
            executionTime: testEndTime - testStartTime,
          });
        }
      }
    } catch (error) {
      // If there's a syntax error or other issue with the code
      results.push({
        passed: false,
        input: [],
        expected: "Valid code",
        actual: null,
        error:
          error instanceof Error ? error.message : "Code compilation failed",
        executionTime: 0,
      });
    }

    const endTime = performance.now();
    setTotalTime(endTime - startTime);
    setTestResults(results);
    setIsRunning(false);
  }, [userCode, functionName, tests]);

  const passedTests = testResults.filter((r) => r.passed).length;
  const totalTests = testResults.length;

  return (
    <Card className="bg-glass border-white/1 backdrop-blur-xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Play className="w-5 h-5 text-primary" />
            Test Results
          </CardTitle>
          <Button onClick={runTests} disabled={isRunning} size="sm">
            {isRunning ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Run Tests
              </>
            )}
          </Button>
        </div>

        {testResults.length > 0 && (
          <div className="flex items-center gap-4 text-sm">
            <Badge
              variant={passedTests === totalTests ? "default" : "destructive"}
            >
              {passedTests}/{totalTests} Passed
            </Badge>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-3 h-3" />
              {totalTime.toFixed(2)}ms
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        {testResults.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            Click "Run Tests" to execute your code
          </div>
        ) : (
          testResults.map((result, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                result.passed
                  ? "border-emerald-500/30 bg-emerald-500/10"
                  : "border-red-500/30 bg-red-500/10"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {result.passed ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400" />
                  )}
                  <span className="font-medium">Test {index + 1}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {result.executionTime.toFixed(2)}ms
                </div>
              </div>

              <div className="space-y-2 text-sm font-mono">
                <div>
                  <span className="text-muted-foreground">Input: </span>
                  <span className="text-blue-400">
                    {JSON.stringify(result.input)}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Expected: </span>
                  <span className="text-emerald-400">
                    {JSON.stringify(result.expected)}
                  </span>
                </div>
                {result.error ? (
                  <div>
                    <span className="text-muted-foreground">Error: </span>
                    <span className="text-red-400">{result.error}</span>
                  </div>
                ) : (
                  <div>
                    <span className="text-muted-foreground">Actual: </span>
                    <span
                      className={
                        result.passed ? "text-emerald-400" : "text-red-400"
                      }
                    >
                      {JSON.stringify(result.actual)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};

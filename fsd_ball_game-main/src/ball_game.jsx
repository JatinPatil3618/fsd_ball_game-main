"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function BallGame() {
  const [initialValue, setInitialValue] = useState("")
  const [gameState, setGameState] = useState({
    boxA: { violet: 0, orange: 0, green: 0, white: 0 },
    boxB: { violet: 0, orange: 0, green: 0, white: 0 },
    boxC: { violet: 0, orange: 0, green: 0, white: 0 },
    boxD: { violet: 0, orange: 0, green: 0, white: 0 },
  })
  const [isInitialized, setIsInitialized] = useState(false)

  const initializeGame = () => {
    const numValue = Number(initialValue)
    if (numValue > 0) {
      setGameState({
        boxA: { violet: numValue, orange: 0, green: 0, white: 0 },
        boxB: { violet: 0, orange: numValue * 2, green: 0, white: 0 },
        boxC: { violet: 0, orange: 0, green: numValue * 4, white: 0 },
        boxD: { violet: 0, orange: 0, green: 0, white: numValue * 8 },
      })
      setIsInitialized(true)
    }
  }

  const resetGame = () => {
    setGameState({
      boxA: { violet: 0, orange: 0, green: 0, white: 0 },
      boxB: { violet: 0, orange: 0, green: 0, white: 0 },
      boxC: { violet: 0, orange: 0, green: 0, white: 0 },
      boxD: { violet: 0, orange: 0, green: 0, white: 0 },
    })
    setIsInitialized(false)
    setInitialValue("")
  }

  const getTotalBallsInBox = (box) => {
    return box.violet + box.orange + box.green + box.white
  }

  const choice1 = () => {
    setGameState((prev) => ({
      boxA: {
        violet: prev.boxA.violet * 2,
        orange: prev.boxA.orange * 2,
        green: prev.boxA.green * 2,
        white: prev.boxA.white * 2,
      },
      boxB: {
        violet: prev.boxB.violet * 2,
        orange: prev.boxB.orange * 2,
        green: prev.boxB.green * 2,
        white: prev.boxB.white * 2,
      },
      boxC: {
        violet: prev.boxC.violet * 2,
        orange: prev.boxC.orange * 2,
        green: prev.boxC.green * 2,
        white: prev.boxC.white * 2,
      },
      boxD: {
        violet: prev.boxD.violet * 2,
        orange: prev.boxD.orange * 2,
        green: prev.boxD.green * 2,
        white: prev.boxD.white * 2,
      },
    }))
  }

  const choice2 = () => {
    setGameState((prev) => {
      const totalViolet = prev.boxA.violet + prev.boxB.violet + prev.boxC.violet + prev.boxD.violet
      const totalOrange = prev.boxA.orange + prev.boxB.orange + prev.boxC.orange + prev.boxD.orange
      const totalGreen = prev.boxA.green + prev.boxB.green + prev.boxC.green + prev.boxD.green
      const totalWhite = prev.boxA.white + prev.boxB.white + prev.boxC.white + prev.boxD.white

      return {
        boxA: { violet: 0, orange: 0, green: 0, white: 0 },
        boxB: { violet: 0, orange: 0, green: 0, white: 0 },
        boxC: { violet: 0, orange: 0, green: 0, white: 0 },
        boxD: { violet: totalViolet, orange: totalOrange, green: totalGreen, white: totalWhite },
      }
    })
  }

  const choice3 = () => {
    setGameState((prev) => ({
      boxA: { violet: 0, orange: 0, green: 0, white: 0 },
      boxB: {
        violet: prev.boxB.violet + prev.boxA.violet,
        orange: prev.boxB.orange + prev.boxA.orange,
        green: prev.boxB.green + prev.boxA.green,
        white: prev.boxB.white + prev.boxA.white,
      },
      boxC: { violet: 0, orange: 0, green: 0, white: 0 },
      boxD: {
        violet: prev.boxD.violet + prev.boxC.violet,
        orange: prev.boxD.orange + prev.boxC.orange,
        green: prev.boxD.green + prev.boxC.green,
        white: prev.boxD.white + prev.boxC.white,
      },
    }))
  }

  const renderBalls = (ballsByColor) => {
    const balls = []
    let ballIndex = 0

    const ballColors = {
      violet: "bg-purple-500",
      orange: "bg-orange-500",
      green: "bg-green-500",
      white: "bg-gray-200 border border-gray-400",
    }

    Object.entries(ballsByColor).forEach(([color, count]) => {
      for (let i = 0; i < count; i++) {
        balls.push(
          <div
            key={`${color}-${i}`}
            className={`w-3 h-3 rounded-full ${ballColors[color]} shadow-sm animate-bounce`}
            style={{ animationDelay: `${ballIndex * 0.05}s`, animationDuration: "2s" }}
          />
        )
        ballIndex++
      }
    })

    return balls
  }

  const getTotalBalls = () => {
    return (
      gameState.boxA.violet +
      gameState.boxA.orange +
      gameState.boxA.green +
      gameState.boxA.white +
      gameState.boxB.violet +
      gameState.boxB.orange +
      gameState.boxB.green +
      gameState.boxB.white +
      gameState.boxC.violet +
      gameState.boxC.orange +
      gameState.boxC.green +
      gameState.boxC.white +
      gameState.boxD.violet +
      gameState.boxD.orange +
      gameState.boxD.green +
      gameState.boxD.white
    )
  }

  const getTotalByColor = () => {
    return {
      violet: gameState.boxA.violet + gameState.boxB.violet + gameState.boxC.violet + gameState.boxD.violet,
      orange: gameState.boxA.orange + gameState.boxB.orange + gameState.boxC.orange + gameState.boxD.orange,
      green: gameState.boxA.green + gameState.boxB.green + gameState.boxC.green + gameState.boxD.green,
      white: gameState.boxA.white + gameState.boxB.white + gameState.boxC.white + gameState.boxD.white,
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">🎯 Ball  and Boxes Arranging Game</h1>
          <p className="text-gray-400 text-lg">
            Enter a value and see the rainbow of balls bounce and grow in every box!
          </p>
        </div>

        {/* Game Controls */}
        <Card className="p-6 mb-8 bg-gray-800 border border-gray-700 shadow-lg rounded-2xl">
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <div className="flex items-center gap-2">
              <Label htmlFor="initial-value" className="text-gray-300">Initial Value:</Label>
              <Input
                id="initial-value"
                type="number"
                value={initialValue}
                onChange={(e) => setInitialValue(e.target.value)}
                className="w-20 bg-gray-700 text-white border-gray-600"
                min="1"
                disabled={isInitialized}
                placeholder="Enter number"
              />
            </div>

            <div className="flex gap-2">
              {!isInitialized ? (
                <Button
                  onClick={initializeGame}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white"
                  disabled={!initialValue || Number(initialValue) <= 0}
                >
                  Start Game
                </Button>
              ) : (
                <Button onClick={resetGame} variant="outline" className="border-gray-500 text-gray-200 hover:bg-gray-700">
                  Reset Game
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Game Choices */}
        {isInitialized && (
          <Card className="p-6 mb-8 bg-gray-800 border border-gray-700 shadow-lg rounded-2xl">
            <h2 className="text-xl font-semibold mb-4 text-center text-gray-200">Game Actions</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={choice1} className="bg-purple-600 hover:bg-purple-500 text-white">
                Choice 1: Double All Balls
              </Button>
              <Button onClick={choice2} className="bg-orange-600 hover:bg-orange-500 text-white">
                Choice 2: Move All to Last Box
              </Button>
              <Button onClick={choice3} className="bg-green-600 hover:bg-green-500 text-white">
                Choice 3: Odd → Even Boxes
              </Button>
            </div>
          </Card>
        )}

        {/* Game Stats */}
        {isInitialized && (
          <Card className="p-4 mb-8 bg-gray-800 border border-gray-700 shadow-md rounded-xl">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2 text-gray-200">Game Statistics</h3>
              <p className="text-gray-400">
                Total Balls: <span className="font-bold text-white">{getTotalBalls()}</span>
              </p>
            </div>
          </Card>
        )}

        {/* Game Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Box A - Violet */}
          <Card className="p-6 border-2 border-purple-400 bg-gray-800 rounded-2xl">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-purple-400">Box A</h3>
              <p className="text-purple-300">Primary: Violet Balls</p>
              <p className="text-2xl font-bold text-purple-300">{getTotalBallsInBox(gameState.boxA)}</p>
            </div>
            <div className="min-h-[150px] max-h-[400px] flex flex-wrap gap-1 justify-center items-start p-2 bg-gray-900 rounded-lg border border-gray-700 overflow-y-auto">
              {renderBalls(gameState.boxA)}
            </div>
          </Card>

          {/* Box B - Orange */}
          <Card className="p-6 border-2 border-orange-400 bg-gray-800 rounded-2xl">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-orange-400">Box B</h3>
              <p className="text-orange-300">Primary: Orange Balls</p>
              <p className="text-2xl font-bold text-orange-300">{getTotalBallsInBox(gameState.boxB)}</p>
            </div>
            <div className="min-h-[150px] max-h-[400px] flex flex-wrap gap-1 justify-center items-start p-2 bg-gray-900 rounded-lg border border-gray-700 overflow-y-auto">
              {renderBalls(gameState.boxB)}
            </div>
          </Card>

          {/* Box C - Green */}
          <Card className="p-6 border-2 border-green-400 bg-gray-800 rounded-2xl">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-green-400">Box C</h3>
              <p className="text-green-300">Primary: Green Balls</p>
              <p className="text-2xl font-bold text-green-300">{getTotalBallsInBox(gameState.boxC)}</p>
            </div>
            <div className="min-h-[150px] max-h-[400px] flex flex-wrap gap-1 justify-center items-start p-2 bg-gray-900 rounded-lg border border-gray-700 overflow-y-auto">
              {renderBalls(gameState.boxC)}
            </div>
          </Card>

          {/* Box D - White */}
          <Card className="p-6 border-2 border-gray-400 bg-gray-800 rounded-2xl">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-gray-300">Box D</h3>
              <p className="text-gray-400">Primary: White Balls</p>
              <p className="text-2xl font-bold text-gray-200">{getTotalBallsInBox(gameState.boxD)}</p>
            </div>
            <div className="min-h-[150px] max-h-[400px] flex flex-wrap gap-1 justify-center items-start p-2 bg-gray-900 rounded-lg border border-gray-700 overflow-y-auto">
              {renderBalls(gameState.boxD)}
            </div>
          </Card>
        </div>

        {/* Color Summary */}
        {isInitialized && (
          <Card className="p-6 mt-8 bg-gray-800 border border-gray-700 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4 text-center text-gray-200">Ball Count Summary Across All Boxes</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-3 bg-purple-900 rounded-lg">
                <div className="w-6 h-6 bg-purple-500 rounded-full mx-auto mb-2"></div>
                <p className="font-semibold text-purple-300">Violet: {getTotalByColor().violet}</p>
              </div>
              <div className="p-3 bg-orange-900 rounded-lg">
                <div className="w-6 h-6 bg-orange-500 rounded-full mx-auto mb-2"></div>
                <p className="font-semibold text-orange-300">Orange: {getTotalByColor().orange}</p>
              </div>
              <div className="p-3 bg-green-900 rounded-lg">
                <div className="w-6 h-6 bg-green-500 rounded-full mx-auto mb-2"></div>
                <p className="font-semibold text-green-300">Green: {getTotalByColor().green}</p>
              </div>
              <div className="p-3 bg-gray-700 rounded-lg">
                <div className="w-6 h-6 bg-gray-200 border border-gray-400 rounded-full mx-auto mb-2"></div>
                <p className="font-semibold text-gray-200">White: {getTotalByColor().white}</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}


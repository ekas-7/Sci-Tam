'use client';

import { useState, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TambolaTicket } from './TambolaTicket';
import { NumberBoard } from './NumberBoard';
import { GameControls } from './GameControls';
import { WinningPatterns, WinningPatternsSummary } from './WinningPatterns';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  GameState,
  TambolaTicket as TambolaTicketType,
  WinningPatterns as WinningPatternsType,
  generateTicket,
  initializeGame,
  callNextNumber,
  checkWinningPatterns,
} from '@/lib/tambola';

const MAX_TICKETS = 6;
const MIN_TICKETS = 1;

export function TambolaGame() {
  // Game state
  const [gameState, setGameState] = useState<GameState>(() => initializeGame());
  const [tickets, setTickets] = useState<TambolaTicketType[]>(() => [generateTicket()]);

  // Memoized set for O(1) lookup
  const calledNumbersSet = useMemo(
    () => new Set(gameState.calledNumbers),
    [gameState.calledNumbers]
  );

  // Calculate winning patterns for all tickets
  const ticketPatterns = useMemo<WinningPatternsType[]>(
    () => tickets.map((ticket) => checkWinningPatterns(ticket, calledNumbersSet)),
    [tickets, calledNumbersSet]
  );

  // Handlers
  const handleCallNumber = useCallback(() => {
    setGameState((prev) => callNextNumber(prev));
  }, []);

  const handleResetGame = useCallback(() => {
    setGameState(initializeGame());
    setTickets([generateTicket()]);
  }, []);

  const handleAddTicket = useCallback(() => {
    if (tickets.length < MAX_TICKETS) {
      setTickets((prev) => [...prev, generateTicket()]);
    }
  }, [tickets.length]);

  const handleRemoveTicket = useCallback(() => {
    if (tickets.length > MIN_TICKETS) {
      setTickets((prev) => prev.slice(0, -1));
    }
  }, [tickets.length]);

  return (
    <div className="container mx-auto max-w-6xl space-y-6 p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex-1" />
        <div className="text-center flex-1">
          <h1 className="text-4xl font-bold tracking-tight">Tambola</h1>
          <p className="text-muted-foreground">The classic Indian Housie game</p>
        </div>
        <div className="flex-1 flex justify-end">
          <ThemeToggle />
        </div>
      </div>

      {/* Game Controls */}
      <GameControls
        onCallNumber={handleCallNumber}
        onResetGame={handleResetGame}
        onAddTicket={handleAddTicket}
        onRemoveTicket={handleRemoveTicket}
        ticketCount={tickets.length}
        isGameOver={gameState.isGameOver}
        canRemoveTicket={tickets.length > MIN_TICKETS}
      />

      {/* Main Game Area */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Number Board */}
        <Card>
          <CardHeader>
            <CardTitle>Number Board</CardTitle>
          </CardHeader>
          <CardContent>
            <NumberBoard
              calledNumbers={calledNumbersSet}
              currentNumber={gameState.currentNumber}
            />
          </CardContent>
        </Card>

        {/* Winning Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Game Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <WinningPatternsSummary allPatterns={ticketPatterns} />
            
            {/* Called Numbers History */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                Last 10 Called Numbers
              </h4>
              <div className="flex flex-wrap gap-2">
                {gameState.calledNumbers
                  .slice(-10)
                  .reverse()
                  .map((num, idx) => (
                    <span
                      key={num}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                        idx === 0
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {num}
                    </span>
                  ))}
                {gameState.calledNumbers.length === 0 && (
                  <span className="text-sm text-muted-foreground">
                    No numbers called yet
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tickets */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Your Tickets</h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tickets.map((ticket, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Ticket {index + 1}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <TambolaTicket
                  ticket={ticket}
                  calledNumbers={calledNumbersSet}
                />
                <WinningPatterns
                  patterns={ticketPatterns[index]}
                  ticketIndex={index}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Game Over Message */}
      {gameState.isGameOver && (
        <Card className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
          <CardContent className="py-6 text-center">
            <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              🎉 Game Over! 🎉
            </h3>
            <p className="text-muted-foreground">
              All 90 numbers have been called. Click &quot;New Game&quot; to play again!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

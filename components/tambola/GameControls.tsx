'use client';

import { Button } from '@/components/ui/button';
import { Play, RotateCcw, Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GameControlsProps {
  onCallNumber: () => void;
  onResetGame: () => void;
  onAddTicket: () => void;
  onRemoveTicket: () => void;
  ticketCount: number;
  isGameOver: boolean;
  canRemoveTicket: boolean;
  className?: string;
}

export function GameControls({
  onCallNumber,
  onResetGame,
  onAddTicket,
  onRemoveTicket,
  ticketCount,
  isGameOver,
  canRemoveTicket,
  className,
}: GameControlsProps) {
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-3', className)}>
      {/* Call Number Button */}
      <Button
        size="lg"
        onClick={onCallNumber}
        disabled={isGameOver}
        className="gap-2"
      >
        <Play className="h-5 w-5" />
        {isGameOver ? 'Game Over' : 'Call Number'}
      </Button>

      {/* Reset Game Button */}
      <Button
        variant="outline"
        size="lg"
        onClick={onResetGame}
        className="gap-2"
      >
        <RotateCcw className="h-5 w-5" />
        New Game
      </Button>

      {/* Ticket Controls */}
      <div className="flex items-center gap-2 rounded-lg border bg-card p-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onRemoveTicket}
          disabled={!canRemoveTicket}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="min-w-[80px] text-center text-sm font-medium">
          {ticketCount} Ticket{ticketCount !== 1 ? 's' : ''}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onAddTicket}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

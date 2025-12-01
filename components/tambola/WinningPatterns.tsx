'use client';

import { Badge } from '@/components/ui/badge';
import { WinningPatterns as WinningPatternsType } from '@/lib/tambola';
import { Trophy, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WinningPatternsProps {
  patterns: WinningPatternsType;
  ticketIndex: number;
  className?: string;
}

const patternLabels: Record<keyof WinningPatternsType, { label: string; description: string }> = {
  earlyFive: { label: 'Early Five', description: 'First 5 numbers marked' },
  topLine: { label: 'Top Line', description: 'All numbers in top row' },
  middleLine: { label: 'Middle Line', description: 'All numbers in middle row' },
  bottomLine: { label: 'Bottom Line', description: 'All numbers in bottom row' },
  fullHouse: { label: 'Full House', description: 'All 15 numbers marked' },
};

const patternOrder: (keyof WinningPatternsType)[] = [
  'earlyFive',
  'topLine',
  'middleLine',
  'bottomLine',
  'fullHouse',
];

export function WinningPatterns({ patterns, ticketIndex, className }: WinningPatternsProps) {
  const hasAnyWin = Object.values(patterns).some(Boolean);

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center gap-2">
        <Trophy className={cn('h-4 w-4', hasAnyWin ? 'text-yellow-500' : 'text-muted-foreground')} />
        <span className="text-sm font-medium">Ticket {ticketIndex + 1} Patterns</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {patternOrder.map((key) => (
          <PatternBadge
            key={key}
            label={patternLabels[key].label}
            isWon={patterns[key]}
          />
        ))}
      </div>
    </div>
  );
}

interface PatternBadgeProps {
  label: string;
  isWon: boolean;
}

function PatternBadge({ label, isWon }: PatternBadgeProps) {
  return (
    <Badge
      variant={isWon ? 'default' : 'outline'}
      className={cn(
        'gap-1 transition-all duration-300',
        isWon && 'bg-green-600 hover:bg-green-600 animate-pulse'
      )}
    >
      {isWon && <Star className="h-3 w-3 fill-current" />}
      {label}
    </Badge>
  );
}

interface WinningPatternsSummaryProps {
  allPatterns: WinningPatternsType[];
  className?: string;
}

export function WinningPatternsSummary({ allPatterns, className }: WinningPatternsSummaryProps) {
  // Aggregate wins across all tickets
  const aggregatedWins = patternOrder.map((pattern) => ({
    pattern,
    label: patternLabels[pattern].label,
    count: allPatterns.filter((p) => p[pattern]).length,
  }));

  const totalWins = aggregatedWins.reduce((sum, w) => sum + w.count, 0);

  if (totalWins === 0) {
    return (
      <div className={cn('text-center text-muted-foreground text-sm', className)}>
        No wins yet. Keep playing!
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center justify-center gap-2">
        <Trophy className="h-5 w-5 text-yellow-500" />
        <span className="font-semibold">Wins Summary</span>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {aggregatedWins
          .filter((w) => w.count > 0)
          .map((win) => (
            <Badge key={win.pattern} variant="default" className="bg-green-600 hover:bg-green-600">
              {win.label}: {win.count}x
            </Badge>
          ))}
      </div>
    </div>
  );
}

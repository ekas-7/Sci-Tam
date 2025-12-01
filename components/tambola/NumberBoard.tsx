'use client';

import { TOTAL_NUMBERS } from '@/lib/tambola';
import { cn } from '@/lib/utils';

interface NumberBoardProps {
  calledNumbers: Set<number>;
  currentNumber: number | null;
  className?: string;
}

export function NumberBoard({ calledNumbers, currentNumber, className }: NumberBoardProps) {
  // Create array of numbers 1-90
  const numbers = Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Current Number Display */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Current Number</span>
        <div
          className={cn(
            'flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold transition-all duration-300',
            currentNumber
              ? 'bg-primary text-primary-foreground animate-pulse shadow-lg'
              : 'bg-muted text-muted-foreground'
          )}
        >
          {currentNumber ?? '-'}
        </div>
      </div>

      {/* Number Grid */}
      <div className="rounded-lg border bg-card p-3">
        <div className="grid grid-cols-10 gap-1">
          {numbers.map((num) => (
            <NumberCell
              key={num}
              number={num}
              isCalled={calledNumbers.has(num)}
              isCurrent={num === currentNumber}
            />
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-center gap-6 text-sm">
        <div className="text-center">
          <span className="font-bold text-primary">{calledNumbers.size}</span>
          <span className="text-muted-foreground"> called</span>
        </div>
        <div className="text-center">
          <span className="font-bold text-muted-foreground">{TOTAL_NUMBERS - calledNumbers.size}</span>
          <span className="text-muted-foreground"> remaining</span>
        </div>
      </div>
    </div>
  );
}

interface NumberCellProps {
  number: number;
  isCalled: boolean;
  isCurrent: boolean;
}

function NumberCell({ number, isCalled, isCurrent }: NumberCellProps) {
  return (
    <div
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded text-xs font-medium transition-all duration-200',
        isCurrent && 'ring-2 ring-primary ring-offset-2',
        isCalled
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted/50 text-muted-foreground'
      )}
    >
      {number}
    </div>
  );
}

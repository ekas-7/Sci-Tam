'use client';

import { TambolaTicket as TambolaTicketType } from '@/lib/tambola';
import { cn } from '@/lib/utils';

interface TambolaTicketProps {
  ticket: TambolaTicketType;
  calledNumbers: Set<number>;
  highlightedRow?: number | null;
  className?: string;
}

export function TambolaTicket({
  ticket,
  calledNumbers,
  highlightedRow,
  className,
}: TambolaTicketProps) {
  return (
    <div className={cn('rounded-lg border-2 border-primary/20 bg-card p-2', className)}>
      <div className="grid grid-rows-3 gap-1">
        {ticket.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={cn(
              'grid grid-cols-9 gap-1',
              highlightedRow === rowIndex && 'ring-2 ring-green-500 rounded'
            )}
          >
            {row.map((cell, colIndex) => (
              <TicketCell
                key={`${rowIndex}-${colIndex}`}
                value={cell}
                isMarked={cell !== null && calledNumbers.has(cell)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface TicketCellProps {
  value: number | null;
  isMarked: boolean;
}

function TicketCell({ value, isMarked }: TicketCellProps) {
  if (value === null) {
    return (
      <div className="h-10 w-full rounded bg-muted/30" />
    );
  }

  return (
    <div
      className={cn(
        'flex h-10 w-full items-center justify-center rounded text-sm font-bold transition-all duration-200',
        isMarked
          ? 'bg-primary text-primary-foreground scale-105 shadow-md'
          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
      )}
    >
      {value}
    </div>
  );
}

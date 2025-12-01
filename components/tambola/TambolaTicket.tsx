'use client';

import { TambolaTicket as TambolaTicketType, QuestionItem } from '@/lib/tambola';
import { cn } from '@/lib/utils';

interface TambolaTicketProps {
  ticket: TambolaTicketType;
  calledNumbers: Set<number>;
  questions: QuestionItem[];
  highlightedRow?: number | null;
  className?: string;
}

export function TambolaTicket({
  ticket,
  calledNumbers,
  questions,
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
            {row.map((cell, colIndex) => {
              const question = cell !== null ? questions.find((q) => q.id === cell) : null;
              return (
                <TicketCell
                  key={`${rowIndex}-${colIndex}`}
                  value={cell}
                  isMarked={cell !== null && calledNumbers.has(cell)}
                  answer={question?.answer}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

interface TicketCellProps {
  value: number | null;
  isMarked: boolean;
  answer?: string;
}

function TicketCell({ value, isMarked, answer }: TicketCellProps) {
  if (value === null) {
    return (
      <div className="h-14 w-full rounded bg-muted/30" />
    );
  }

  return (
    <div
      className={cn(
        'flex h-14 w-full flex-col items-center justify-center rounded text-xs font-bold transition-all duration-200 p-1 overflow-hidden',
        isMarked
          ? 'bg-primary text-primary-foreground scale-105 shadow-md'
          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
      )}
      title={`#${value}: ${answer}`}
    >
      {answer ? (
        <span className="text-[9px] text-center leading-tight line-clamp-2 px-0.5">
          {answer}
        </span>
      ) : (
        <span className="text-sm">{value}</span>
      )}
      {isMarked && (
        <span className="text-[10px] mt-0.5">✓</span>
      )}
    </div>
  );
}

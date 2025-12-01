'use client';

import { TOTAL_NUMBERS, QuestionItem } from '@/lib/tambola';
import { cn } from '@/lib/utils';

interface NumberBoardProps {
  calledNumbers: Set<number>;
  currentNumber: number | null;
  currentQuestion: QuestionItem | null;
  questions: QuestionItem[];
  className?: string;
}

export function NumberBoard({ 
  calledNumbers, 
  currentNumber, 
  currentQuestion,
  questions,
  className 
}: NumberBoardProps) {
  // Create array of numbers 1-90
  const numbers = Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Current Question Display */}
      <div className="flex flex-col items-center gap-3">
        <span className="text-sm font-medium text-muted-foreground">Current Question</span>
        <div
          className={cn(
            'flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold transition-all duration-300',
            currentNumber
              ? 'bg-primary text-primary-foreground animate-pulse shadow-lg'
              : 'bg-muted text-muted-foreground'
          )}
        >
          {currentNumber ?? '-'}
        </div>
        {currentQuestion && (
          <div className="text-center space-y-2 max-w-md">
            <p className="text-lg font-medium">{currentQuestion.question}</p>
            <p className="text-xl font-bold text-primary">{currentQuestion.answer}</p>
          </div>
        )}
      </div>

      {/* Number Grid */}
      <div className="rounded-lg border bg-card p-3">
        <div className="grid grid-cols-10 gap-1">
          {numbers.map((num) => {
            const question = questions.find((q) => q.id === num);
            return (
              <NumberCell
                key={num}
                number={num}
                isCalled={calledNumbers.has(num)}
                isCurrent={num === currentNumber}
                answer={question?.answer}
              />
            );
          })}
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
  answer?: string;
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

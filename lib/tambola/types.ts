// Tambola Game Types and Constants

// A Tambola ticket is a 3x9 grid
export const TICKET_ROWS = 3;
export const TICKET_COLS = 9;
export const NUMBERS_PER_ROW = 5;
export const TOTAL_NUMBERS = 90;

// Column ranges for Tambola ticket (1-9, 10-19, ..., 80-90)
export const COLUMN_RANGES: [number, number][] = [
  [1, 9],
  [10, 19],
  [20, 29],
  [30, 39],
  [40, 49],
  [50, 59],
  [60, 69],
  [70, 79],
  [80, 90],
];

// Question/Answer item from JSON
export interface QuestionItem {
  id: number;
  question: string;
  answer: string;
}

// Cell in a Tambola ticket (null means empty cell)
export type TicketCell = number | null;

// A row in the ticket (9 cells, 5 with numbers, 4 empty)
export type TicketRow = TicketCell[];

// Complete Tambola ticket (3 rows x 9 columns)
export type TambolaTicket = TicketRow[];

// Game state
export interface GameState {
  calledNumbers: number[];
  currentNumber: number | null;
  currentQuestion: QuestionItem | null;
  remainingNumbers: number[];
  isGameOver: boolean;
}

// Winning patterns
export type WinPattern = 'topLine' | 'middleLine' | 'bottomLine' | 'fullHouse' | 'earlyFive';

export interface WinningPatterns {
  topLine: boolean;
  middleLine: boolean;
  bottomLine: boolean;
  fullHouse: boolean;
  earlyFive: boolean;
}

// Player ticket with marked numbers
export interface PlayerTicket {
  id: string;
  ticket: TambolaTicket;
  markedNumbers: Set<number>;
}

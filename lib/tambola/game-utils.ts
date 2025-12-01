import {
  TambolaTicket,
  TicketRow,
  COLUMN_RANGES,
  TICKET_ROWS,
  TICKET_COLS,
  NUMBERS_PER_ROW,
  TOTAL_NUMBERS,
  GameState,
  WinningPatterns,
  QuestionItem,
} from './types';

/**
 * Shuffles an array using Fisher-Yates algorithm
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generates a valid Tambola ticket following standard rules:
 * - 3 rows, 9 columns
 * - Each row has exactly 5 numbers and 4 blank spaces
 * - Column 1: 1-9, Column 2: 10-19, ..., Column 9: 80-90
 * - Numbers in each column are arranged in ascending order
 */
export function generateTicket(): TambolaTicket {
  // Initialize empty ticket
  const ticket: TambolaTicket = Array(TICKET_ROWS)
    .fill(null)
    .map(() => Array(TICKET_COLS).fill(null));

  // For each column, decide which rows will have numbers (at least 1, at most 3)
  const columnAssignments: number[][] = [];

  for (let col = 0; col < TICKET_COLS; col++) {
    // Get available numbers for this column
    const [min, max] = COLUMN_RANGES[col];
    const availableNumbers: number[] = [];
    for (let n = min; n <= max; n++) {
      availableNumbers.push(n);
    }
    columnAssignments.push(shuffleArray(availableNumbers));
  }

  // Track how many numbers each row has
  const rowCounts = [0, 0, 0];

  // First, ensure each column has at least one number
  for (let col = 0; col < TICKET_COLS; col++) {
    // Find the row with fewest numbers that's under 5
    const availableRows = [0, 1, 2].filter((r) => rowCounts[r] < NUMBERS_PER_ROW);
    if (availableRows.length === 0) continue;

    const row = availableRows[Math.floor(Math.random() * availableRows.length)];
    ticket[row][col] = columnAssignments[col].pop()!;
    rowCounts[row]++;
  }

  // Fill remaining slots to ensure each row has exactly 5 numbers
  for (let row = 0; row < TICKET_ROWS; row++) {
    while (rowCounts[row] < NUMBERS_PER_ROW) {
      // Find columns that don't have a number in this row and have available numbers
      const availableCols = [];
      for (let col = 0; col < TICKET_COLS; col++) {
        if (ticket[row][col] === null && columnAssignments[col].length > 0) {
          availableCols.push(col);
        }
      }

      if (availableCols.length === 0) break;

      const col = availableCols[Math.floor(Math.random() * availableCols.length)];
      ticket[row][col] = columnAssignments[col].pop()!;
      rowCounts[row]++;
    }
  }

  // Sort numbers within each column (ascending from top to bottom)
  for (let col = 0; col < TICKET_COLS; col++) {
    const colNumbers: { row: number; value: number }[] = [];
    for (let row = 0; row < TICKET_ROWS; row++) {
      if (ticket[row][col] !== null) {
        colNumbers.push({ row, value: ticket[row][col]! });
      }
    }

    // Sort by value
    colNumbers.sort((a, b) => a.value - b.value);

    // Get original row positions (sorted)
    const rows = colNumbers.map((n) => n.row).sort((a, b) => a - b);

    // Assign sorted values to sorted row positions
    for (let i = 0; i < colNumbers.length; i++) {
      ticket[rows[i]][col] = colNumbers[i].value;
    }
  }

  return ticket;
}

/**
 * Generates multiple unique tickets
 */
export function generateTickets(count: number): TambolaTicket[] {
  const tickets: TambolaTicket[] = [];
  for (let i = 0; i < count; i++) {
    tickets.push(generateTicket());
  }
  return tickets;
}

/**
 * Initializes a new game state
 */
export function initializeGame(): GameState {
  const allNumbers = Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1);
  return {
    calledNumbers: [],
    currentNumber: null,
    currentQuestion: null,
    remainingNumbers: shuffleArray(allNumbers),
    isGameOver: false,
  };
}

/**
 * Calls the next number in the game
 */
export function callNextNumber(state: GameState, questions: QuestionItem[]): GameState {
  if (state.remainingNumbers.length === 0) {
    return { ...state, isGameOver: true };
  }

  const [nextNumber, ...remaining] = state.remainingNumbers;
  const currentQuestion = questions.find((q) => q.id === nextNumber) || null;
  
  return {
    ...state,
    currentNumber: nextNumber,
    currentQuestion,
    calledNumbers: [...state.calledNumbers, nextNumber],
    remainingNumbers: remaining,
    isGameOver: remaining.length === 0,
  };
}

/**
 * Checks if a row is complete (all numbers in the row have been called)
 */
export function isRowComplete(row: TicketRow, calledNumbers: Set<number>): boolean {
  return row.every((cell) => cell === null || calledNumbers.has(cell));
}

/**
 * Checks winning patterns for a ticket
 */
export function checkWinningPatterns(
  ticket: TambolaTicket,
  calledNumbers: Set<number>
): WinningPatterns {
  const markedCount = ticket.flat().filter((cell) => cell !== null && calledNumbers.has(cell)).length;

  return {
    topLine: isRowComplete(ticket[0], calledNumbers),
    middleLine: isRowComplete(ticket[1], calledNumbers),
    bottomLine: isRowComplete(ticket[2], calledNumbers),
    fullHouse:
      isRowComplete(ticket[0], calledNumbers) &&
      isRowComplete(ticket[1], calledNumbers) &&
      isRowComplete(ticket[2], calledNumbers),
    earlyFive: markedCount >= 5,
  };
}

/**
 * Gets the count of marked numbers on a ticket
 */
export function getMarkedCount(ticket: TambolaTicket, calledNumbers: Set<number>): number {
  return ticket.flat().filter((cell) => cell !== null && calledNumbers.has(cell)).length;
}

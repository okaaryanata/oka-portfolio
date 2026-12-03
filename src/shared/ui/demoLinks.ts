export const demoLinks = [
  ['maze-section', 'Pathfinding'],
  ['queens-section', 'N-Queens'],
  ['booking-section', 'Booking'],
  ['sudoku-section', 'Sudoku'],
  ['cats-section', 'Cat GIFs'],
  ['chat-section', 'IM Chat'],
] as const;
export type DemoId = (typeof demoLinks)[number][0];

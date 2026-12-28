export interface Grid {
  cols: number
  rows: number
  cells: Uint8Array
}

/** Lowercase pixel glyphs, 5 wide. Rows 0-1 are ascenders, 7-8 descenders. */
const GLYPHS: Record<string, string[]> = {
  f: ['..##.', '.#...', '####.', '.#...', '.#...', '.#...', '.#...'],
  r: ['', '', '#.##.', '##..#', '#....', '#....', '#....'],
  a: ['', '', '.###.', '....#', '.####', '#...#', '.####'],
  n: ['', '', '#.##.', '##..#', '#...#', '#...#', '#...#'],
  l: ['.##..', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  g: ['', '', '.####', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
  b: ['#....', '#....', '#.##.', '##..#', '#...#', '#...#', '####.'],
}

const GLYPH_ADVANCE = 6
const GLYPH_HEIGHT = 9

export function textWidth(text: string): number {
  return text.length * GLYPH_ADVANCE - 1
}

export function createGrid(cols: number, rows: number): Grid {
  return { cols, rows, cells: new Uint8Array(cols * rows) }
}

/** Clears the grid and writes text on it, left aligned and vertically centred. */
export function writeText(grid: Grid, text: string) {
  grid.cells.fill(0)
  const top = Math.floor((grid.rows - GLYPH_HEIGHT) / 2)
  ;[...text].forEach((char, i) => {
    GLYPHS[char]?.forEach((line, y) => {
      ;[...line].forEach((pixel, x) => {
        if (pixel === '#') setAlive(grid, i * GLYPH_ADVANCE + x, top + y)
      })
    })
  })
}

export function setAlive({ cols, rows, cells }: Grid, x: number, y: number) {
  if (x >= 0 && x < cols && y >= 0 && y < rows) cells[y * cols + x] = 1
}

/** One generation of Conway's Game of Life. Edges wrap around. */
export function step({ cols, rows, cells }: Grid): Grid {
  const next = createGrid(cols, rows)
  for (let y = 0; y < rows; y++) {
    const up = ((y + rows - 1) % rows) * cols
    const mid = y * cols
    const down = ((y + 1) % rows) * cols
    for (let x = 0; x < cols; x++) {
      const left = (x + cols - 1) % cols
      const right = (x + 1) % cols
      const neighbours =
        cells[up + left] + cells[up + x] + cells[up + right] +
        cells[mid + left] + cells[mid + right] +
        cells[down + left] + cells[down + x] + cells[down + right]
      next.cells[mid + x] =
        neighbours === 3 || (neighbours === 2 && cells[mid + x]) ? 1 : 0
    }
  }
  return next
}

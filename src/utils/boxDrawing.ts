// Unicode box-drawing characters for terminal UI

export const boxChars = {
  // Single line
  topLeft: '┌',
  topRight: '┐',
  bottomLeft: '└',
  bottomRight: '┘',
  horizontal: '─',
  vertical: '│',
  cross: '┼',
  teeDown: '┬',
  teeUp: '┴',
  teeLeft: '┤',
  teeRight: '├',

  // Double line
  dTopLeft: '╔',
  dTopRight: '╗',
  dBottomLeft: '╚',
  dBottomRight: '╝',
  dHorizontal: '═',
  dVertical: '║',

  // Rounded corners
  rTopLeft: '╭',
  rTopRight: '╮',
  rBottomLeft: '╰',
  rBottomRight: '╯',

  // Block characters
  fullBlock: '█',
  lightShade: '░',
  mediumShade: '▒',
  darkShade: '▓',
};

export function createBox(width: number, height: number, rounded = false): string {
  const tl = rounded ? boxChars.rTopLeft : boxChars.topLeft;
  const tr = rounded ? boxChars.rTopRight : boxChars.topRight;
  const bl = rounded ? boxChars.rBottomLeft : boxChars.bottomLeft;
  const br = rounded ? boxChars.rBottomRight : boxChars.bottomRight;
  const h = boxChars.horizontal;
  const v = boxChars.vertical;

  const innerWidth = width - 2;
  const lines: string[] = [];

  // Top border
  lines.push(tl + h.repeat(innerWidth) + tr);

  // Middle rows
  for (let i = 0; i < height - 2; i++) {
    lines.push(v + ' '.repeat(innerWidth) + v);
  }

  // Bottom border
  lines.push(bl + h.repeat(innerWidth) + br);

  return lines.join('\n');
}

export function createProgressBar(
  value: number,
  max: number,
  width: number,
  filled = '█',
  empty = '░'
): string {
  const percentage = Math.min(1, Math.max(0, value / max));
  const filledCount = Math.round(percentage * width);
  const emptyCount = width - filledCount;

  return filled.repeat(filledCount) + empty.repeat(emptyCount);
}

export function createTable(
  headers: string[],
  rows: string[][],
  columnWidths?: number[]
): string {
  const widths =
    columnWidths ||
    headers.map((h, i) =>
      Math.max(h.length, ...rows.map((r) => (r[i] || '').length))
    );

  const formatRow = (cells: string[]): string => {
    return (
      boxChars.vertical +
      cells.map((cell, i) => ` ${(cell || '').padEnd(widths[i])} `).join(boxChars.vertical) +
      boxChars.vertical
    );
  };

  const separator = (left: string, mid: string, right: string): string => {
    return (
      left +
      widths.map((w) => boxChars.horizontal.repeat(w + 2)).join(mid) +
      right
    );
  };

  const lines: string[] = [];

  lines.push(separator(boxChars.topLeft, boxChars.teeDown, boxChars.topRight));
  lines.push(formatRow(headers));
  lines.push(separator(boxChars.teeRight, boxChars.cross, boxChars.teeLeft));

  for (const row of rows) {
    lines.push(formatRow(row));
  }

  lines.push(separator(boxChars.bottomLeft, boxChars.teeUp, boxChars.bottomRight));

  return lines.join('\n');
}

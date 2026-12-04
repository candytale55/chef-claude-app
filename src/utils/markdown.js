const TABLE_SEPARATOR = /^:?-{3,}:?$/;

/**
 * Repairs provider output that concatenates a Markdown table into one line.
 *
 * @param {string} markdown Provider-generated Markdown.
 * @returns {string} Markdown with detected table rows separated by newlines.
 */
export function normalizeMarkdownTables(markdown) {
  return markdown
    .split(/\r?\n/)
    .map(line => normalizeTableLine(line))
    .join("\n");
}

function normalizeTableLine(line) {
  const firstPipe = line.indexOf("|");
  if (firstPipe === -1) return line;

  const prefix = line.slice(0, firstPipe);
  const table = line.slice(firstPipe);
  const cells = table.split("|").map(cell => cell.trim());
  if (cells[0] === "") cells.shift();
  if (cells.at(-1) === "") cells.pop();

  const separatorIndex = cells.findIndex(cell => TABLE_SEPARATOR.test(cell));
  if (separatorIndex < 1) return line;

  const columnCount = cells
    .slice(separatorIndex)
    .findIndex(cell => !TABLE_SEPARATOR.test(cell));
  const separatorCount = columnCount === -1
    ? cells.length - separatorIndex
    : columnCount;
  if (separatorCount < 1 || separatorIndex < separatorCount) return line;

  const header = cells.slice(0, separatorIndex).filter(Boolean);
  if (header.length !== separatorCount) return line;

  const rows = [
    header,
    cells.slice(separatorIndex, separatorIndex + separatorCount),
  ];
  let dataIndex = separatorIndex + separatorCount;
  if (cells[dataIndex] === "") dataIndex += 1;

  while (dataIndex + separatorCount <= cells.length) {
    rows.push(cells.slice(dataIndex, dataIndex + separatorCount));
    dataIndex += separatorCount;
    if (cells[dataIndex] === "") dataIndex += 1;
  }

  return `${prefix}${rows
    .map(row => `| ${row.join(" | ")} |`)
    .join("\n")}`;
}

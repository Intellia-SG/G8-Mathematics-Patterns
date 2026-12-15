export function toSpokenText(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/n²/g, 'n squared')
    .replace(/3n\s*\+\s*2/g, '3 n plus 2')
    .replace(/2n\s*\+\s*1/g, '2 n plus 1')
    .replace(/4n\s*-\s*1/g, '4 n minus 1')
    .replace(/4n\s*\+\s*1/g, '4 n plus 1')
    .replace(/4n\s*\+\s*2/g, '4 n plus 2')
    .replace(/n\(n\s*\+\s*1\)\s*\/\s*2/g, 'n times n plus 1 divided by 2')
    .replace(/,\s*\?/g, ', blank')
    .replace(/"([^"]*)"/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

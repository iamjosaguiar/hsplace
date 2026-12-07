// Split a heading around the italic phrase, matching the previous React pages.
export function italicParts(title, italicWord) {
  if (!italicWord || !String(title).includes(italicWord)) {
    return [{ text: title, italic: false }]
  }
  const parts = String(title).split(italicWord)
  const out = []
  parts.forEach((part, i) => {
    if (part) out.push({ text: part, italic: false })
    if (i < parts.length - 1) out.push({ text: italicWord, italic: true })
  })
  return out
}

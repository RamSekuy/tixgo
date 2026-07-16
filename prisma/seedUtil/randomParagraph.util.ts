export function randomParagraph(maxLength = 255) {
  const words = [
    "lorem",
    "ipsum",
    "dolor",
    "sit",
    "amet",
    "consectetur",
    "adipisicing",
    "elit",
    "sed",
    "do",
    "eiusmod",
    "tempor",
    "incididunt",
    "ut",
    "labore",
    "et",
    "dolore",
    "magna",
    "aliqua",
    "enim",
    "minim",
    "veniam",
  ]

  let result = ""

  while (true) {
    const word = words[Math.floor(Math.random() * words.length)]
    const next = result ? `${result} ${word}` : word

    if (next.length > maxLength) break

    result = next
  }

  return result
}

// A shared concept and its TeX formula precede each group of numbered pages.
function registerNotes(id, rows) {
  let context, reference
  const notes = []
  for (const row of rows) {
    if (row.length === 2) {
      context = row[0]
      reference = row[1]
      continue
    }
    const [page, title, explanation, derivation, formula, example, question, answer] = row
    if (page !== notes.length + 1 || !context || !formula || row.length !== 8 ||
        row.slice(1).some(value => !value?.trim())) {
      throw Error('伴读字段或页码异常 ' + id + '/p' + page)
    }
    notes.push({context, reference, title, explanation, derivation, formula, example, question, answer})
  }
  if (notes.length !== decks[id].pages.length) throw Error('课件与伴读页数不符 ' + id)
  decks[id].notes = notes
}

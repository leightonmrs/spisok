import { types } from './bookView'

// Сравнивает название и автора без учёта регистра и внешних пробелов.
export function matchKey(book) {
  return JSON.stringify([book.title.trim(), (book.author ?? '').trim()]).toLocaleLowerCase('ru')
}

// Проверяет поля записи, в том числе старую отметку о прочтении.
function validBook(book) {
  if (typeof book?.title !== 'string' || !book.title.trim()) return false
  const { author, type, status, read, rating } = book
  return (author === undefined || typeof author === 'string') &&
    (type === undefined || type === '' || types.some(([value]) => value === type)) &&
    (status === undefined || ['to-read', 'reading', 'read'].includes(status)) &&
    (read === undefined || typeof read === 'boolean') &&
    (rating === undefined || rating === null || (Number.isInteger(rating) && rating >= 1 && rating <= 5))
}

// Проверяет весь файл до показа действий импорта.
export function parseBackup(text) {
  const data = JSON.parse(text)
  if (data?.version !== 1) return { error: 'Неподдерживаемый формат копии.' }
  if (!Array.isArray(data.books) || !data.books.every(validBook)) {
    return { error: 'В копии есть некорректные данные.' }
  }
  return { books: data.books }
}

// Находит повторные записи по порядку в файле.
export function findMatches(current, incoming) {
  const seen = new Set(current.map(({ book }) => matchKey(book)))
  const matches = new Set()
  incoming.forEach((book, index) => {
    const key = matchKey(book)
    if (seen.has(key)) matches.add(index)
    seen.add(key)
  })
  return matches
}

// Скачивает все сохранённые записи в исходном порядке.
export function downloadBackup() {
  const books = JSON.parse(localStorage.getItem('books') ?? '[]')
  if (!Array.isArray(books) || !books.every(validBook)) return false
  const text = JSON.stringify({ version: 1, books }, null, 2)
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'spisok-backup.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}

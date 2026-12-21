export const initialView = { type: '', rating: '', status: '', sort: '' }

export const types = [
  ['print', 'Печатная книга'],
  ['ebook', 'Электронная книга'],
  ['audio', 'Аудиокнига'],
]
const typeLabels = new Map(types)

// Учитывает прежний формат записей без поля статуса.
export function statusOf(book) {
  return book.status ?? (book.read === true ? 'read' : 'to-read')
}

// Считает отсутствующие и некорректные оценки невыставленными.
function scoreOf({ rating }) {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : null
}

// Проверяет все выбранные условия одновременно.
export function matchesView(book, view) {
  const type = typeLabels.has(book.type) ? book.type : 'unspecified'
  return (!view.type || type === view.type) &&
    (!view.rating || String(scoreOf(book) ?? 'unrated') === view.rating) &&
    (!view.status || statusOf(book) === view.status)
}

// Сортирует копию списка, оставляя записи без выбранного признака в конце.
export function visibleBooks(books, view) {
  const result = books.filter(({ book }) => matchesView(book, view))
  if (view.sort === 'type') {
    result.sort((first, second) => {
      const left = typeLabels.get(first.book.type)
      const right = typeLabels.get(second.book.type)
      return left && right ? left.localeCompare(right, 'ru') : Number(!left) - Number(!right)
    })
  } else if (view.sort === 'rating-desc' || view.sort === 'rating-asc') {
    const direction = view.sort === 'rating-desc' ? -1 : 1
    result.sort((first, second) => {
      const left = scoreOf(first.book)
      const right = scoreOf(second.book)
      if (left === null || right === null) return Number(left === null) - Number(right === null)
      return (left - right) * direction
    })
  }
  return result
}

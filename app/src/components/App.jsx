import { useState } from 'react'
import Header from './Header'
import BookForm from './BookForm'
import Shelf from './Shelf'

const shelves = [
  { status: 'to-read', title: 'Хочу прочитать', empty: 'Список пока пуст.' },
  { status: 'reading', title: 'Читаю', empty: 'Пока нет начатых книг.' },
  { status: 'read', title: 'Прочитано', empty: 'Пока нет прочитанных книг.' },
]

// Читает прежний список без изменений в хранилище.
function loadList() {
  try {
    const source = localStorage.getItem('books')
    const entries = JSON.parse(source ?? '[]')
    if (Array.isArray(entries) && entries.every(isBook)) {
      return { source, books: entries.map(withKey) }
    }
  } catch {
    // При недоступном хранилище также запрещаем перезапись.
  }
  return { books: [], error: 'Не удалось загрузить список. Проверьте данные и обновите страницу.' }
}

// Проверяет поля, необходимые для показа и сравнения книг.
function isBook(book) {
  return typeof book?.title === 'string' && typeof (book.author ?? '') === 'string'
}

// Назначает ключ только для отображения, не меняя формат записи.
function withKey(book) {
  return { key: crypto.randomUUID(), book }
}

// Сравнивает название и автора без учёта регистра и внешних пробелов.
function matchKey(book) {
  return JSON.stringify([book.title.trim(), (book.author ?? '').trim()]).toLocaleLowerCase('ru')
}

// Показывает полки и управляет списком.
export default function App() {
  const [list, setList] = useState(loadList)
  const [message, setMessage] = useState('')

  // Записывает новую книгу только если сохранённая версия не изменилась.
  function addBook(book) {
    if (list.error) return list.error
    const duplicate = list.books.some(({ book: saved }) => matchKey(saved) === matchKey(book))
    if (duplicate && !window.confirm(`Книга «${book.title}» с таким автором уже есть. Добавить ещё одну запись?`)) {
      return 'Повторная запись не добавлена.'
    }
    const books = [...list.books, withKey(book)]
    const source = JSON.stringify(books.map(entry => entry.book))
    try {
      if (localStorage.getItem('books') !== list.source) {
        return 'Список изменился в другой вкладке. Обновите страницу.'
      }
      localStorage.setItem('books', source)
    } catch {
      return 'Не удалось сохранить изменения.'
    }
    setList({ books, source })
    setMessage(`Книга «${book.title}» добавлена.`)
    return ''
  }

  return (
    <>
      <Header />
      <main className="grid gap-4">
        <BookForm onAdd={addBook} />
        <p role="status" className="wrap-anywhere text-on-surface-variant empty:sr-only">{list.error || message}</p>
        {shelves.map(shelf => (
          <Shelf key={shelf.status} {...shelf} books={list.books.filter(({ book }) =>
            (book.status ?? (book.read === true ? 'read' : 'to-read')) === shelf.status
          )} />
        ))}
      </main>
    </>
  )
}

import { useLayoutEffect, useRef, useState } from 'react'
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

  const [expanded, setExpanded] = useState(null)
  const focusTarget = useRef(null)
  const groups = shelves.map(shelf => ({
    ...shelf,
    books: list.books.filter(({ book }) =>
      (book.status ?? (book.read === true ? 'read' : 'to-read')) === shelf.status
    ),
  }))

  // Возвращает фокус после перемещения корешка или удаления книги.
  useLayoutEffect(() => {
    if (focusTarget.current) {
      document.getElementById(focusTarget.current)?.focus()
      focusTarget.current = null
    }
  }, [list])

  // Проверяет совпадения перед добавлением.
  function addBook(book) {
    if (list.error) return list.error
    const duplicate = list.books.some(({ book: saved }) => matchKey(saved) === matchKey(book))
    if (duplicate && !window.confirm(`Книга «${book.title}» с таким автором уже есть. Добавить ещё одну запись?`)) {
      return 'Повторная запись не добавлена.'
    }
    return saveBooks([...list.books, withKey(book)], `Книга «${book.title}» добавлена.`)
  }

  // Сохраняет список, если другая вкладка не изменила его.
  function saveBooks(books, message) {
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
    setMessage(message)
    return ''
  }

  // Обновляет выбранную запись, сохраняя её ключ и остальные поля.
  function updateBook(key, changes, message) {
    const books = list.books.map(entry => entry.key === key
      ? { ...entry, book: { ...entry.book, ...changes } }
      : entry)
    const error = saveBooks(books, message)
    if (error) {
      setMessage(error)
    } else if (changes.status) {
      setExpanded(null)
      focusTarget.current = key
    }
  }

  // Удаляет подтверждённую запись и выбирает соседний корешок по порядку полок.
  function deleteBook(key, title) {
    if (!window.confirm(`Удалить книгу «${title}»?`)) return
    const books = list.books.filter(entry => entry.key !== key)
    const error = saveBooks(books, `Книга «${title}» удалена.`)
    if (error) {
      setMessage(error)
      return
    }
    const order = groups.flatMap(group => group.books)
    const index = order.findIndex(entry => entry.key === key)
    focusTarget.current = order[index + 1]?.key ?? order[index - 1]?.key ?? 'add-book'
    setExpanded(null)
  }

  return (
    <>
      <Header />
      <main className="grid gap-4">
        <BookForm onAdd={addBook} />
        <p role="status" className="wrap-anywhere text-on-surface-variant empty:sr-only">{list.error || message}</p>
        {groups.map(group => (
          <Shelf key={group.status} {...group} expanded={expanded} onExpand={setExpanded}
            onUpdate={updateBook} onDelete={deleteBook} />
        ))}
      </main>
    </>
  )
}

import Footer from './Footer'
import { useLayoutEffect, useRef, useState } from 'react'
import Backup from './Backup'
import { matchKey } from '@/lib/backup'
import Header from './Header'
import BookForm from './BookForm'
import BookFilters from './BookFilters'
import { initialView, matchesView, statusOf, visibleBooks } from '@/lib/bookView'
import Shelf from './Shelf'

const shelves = [
  { status: 'to-read', title: 'Хочу прочитать', empty: 'Список пока пуст.' },
  { status: 'reading', title: 'Читаю', empty: 'Пока нет начатых книг.' },
  { status: 'read', title: 'Прочитано', empty: 'Пока нет прочитанных книг.' },
]

// Читает прежний список без изменений в хранилище.
function loadList() {
  let source
  try {
    source = localStorage.getItem('books')
    const entries = JSON.parse(source ?? '[]')
    if (Array.isArray(entries) && entries.every(isBook)) {
      return { source, books: entries.map(withKey) }
    }
  } catch {
    // При недоступном хранилище также запрещаем перезапись.
  }
  return { source, books: [], error: 'Не удалось загрузить список. Обновите страницу или восстановите копию.' }
}

// Проверяет поля, необходимые для показа и сравнения книг.
function isBook(book) {
  return typeof book?.title === 'string' && typeof (book.author ?? '') === 'string'
}

// Назначает ключ только для отображения, не меняя формат записи.
function withKey(book) {
  return { key: crypto.randomUUID(), book }
}

// Показывает полки и управляет списком.
export default function App() {
  const [list, setList] = useState(loadList)
  const [message, setMessage] = useState('')

  const [expanded, setExpanded] = useState(null)
  const focusTarget = useRef(null)
  const [view, setView] = useState(initialView)
  const visible = visibleBooks(list.books, view)
  const filtering = Boolean(view.type || view.rating || view.status)
  const noResults = filtering && visible.length === 0
  const ordered = view.sort === 'status' ? [...shelves].reverse() : shelves
  const groups = ordered
    .filter(shelf => !view.status || view.status === shelf.status)
    .map(shelf => ({
      ...shelf,
      empty: filtering ? 'Нет подходящих книг' : shelf.empty,
      books: visible.filter(({ book }) => statusOf(book) === shelf.status),
    }))

  // При смене условий закрывает карточку и убирает прошлое уведомление.
  function changeView(nextView) {
    setView(nextView)
    setExpanded(null)
    setMessage('')
  }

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

  // Сохраняет импорт целиком и возвращает полки к обычному виду.
  function importBooks(entries, replace) {
    const imported = entries.map(withKey)
    const books = replace ? imported : [...list.books, ...imported]
    const error = saveBooks(books, '')
    if (!error) changeView(initialView)
    return error
  }

  // Обновляет выбранную запись, сохраняя её ключ и остальные поля.
  function updateBook(key, changes, message) {
    const books = list.books.map(entry => entry.key === key
      ? { ...entry, book: { ...entry.book, ...changes } }
      : entry)
    const error = saveBooks(books, message)
    if (error) {
      setMessage(error)
    } else if (!matchesView(books.find(entry => entry.key === key).book, view)) {
      setExpanded(null)
      focusTarget.current = changes.status ? 'filter-status' : changes.type ? 'filter-type' : 'filter-rating'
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
        <BookFilters shelves={shelves} view={view} onChange={changeView} />
        {noResults && <p role="status">По выбранным фильтрам книг нет</p>}
        <p role="status" className="wrap-anywhere text-on-surface-variant empty:sr-only">{list.error || message}</p>
        {groups.map(group => (
          <Shelf key={group.status} {...group} empty={noResults ? null : group.empty} expanded={expanded} onExpand={setExpanded}
            onUpdate={updateBook} onDelete={deleteBook} />
        ))}
        <Backup list={list} shelves={shelves} onImport={importBooks} />
      </main>
      <Footer />
    </>
  )
}

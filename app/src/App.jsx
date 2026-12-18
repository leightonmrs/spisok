import { useState } from 'react'
import BookCard from './components/BookCard.jsx'
import BookForm from './components/BookForm.jsx'
import Header from './components/Header.jsx'

const initialBooks = [
  {
    id: 'little-prince',
    title: 'Маленький принц',
    author: 'Антуан де Сент-Экзюпери',
    rating: 5,
  },
  {
    id: 'hobbit',
    title: 'Хоббит',
    author: 'Джон Р. Р. Толкин',
    rating: 4,
  },
  {
    id: 'master-and-margarita',
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    rating: null,
  },
  {
    id: 'crime-and-punishment',
    title: 'Преступление и наказание',
    author: 'Фёдор Достоевский',
    rating: null,
  },
]

// Показывает форму, счётчик и список книг.
export default function App() {
  const [books, setBooks] = useState(initialBooks)
  const [isListVisible, setIsListVisible] = useState(true)

  // Добавляет книгу без оценки в конец списка.
  function addBook({ title, author }) {
    const book = { id: crypto.randomUUID(), title, author, rating: null }
    setBooks((currentBooks) => [...currentBooks, book])
  }

  return (
    <>
      <Header title="Хочу прочитать на React" subtitle="" />
      <main>
        <BookForm onAdd={addBook} />
        <p className="mt-4 text-body">Всего книг: {books.length}</p>
        <button
          type="button"
          className="min-h-[44px] min-w-[44px] px-4"
          aria-expanded={isListVisible}
          aria-controls="book-list"
          onClick={() => setIsListVisible(!isListVisible)}
        >
          {isListVisible ? 'Скрыть список' : 'Показать список'}
        </button>
        <ul
          id="book-list"
          hidden={!isListVisible}
          className={isListVisible ? 'grid list-none gap-4' : undefined}
        >
          {books.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              rating={book.rating}
            />
          ))}
        </ul>
      </main>
    </>
  )
}

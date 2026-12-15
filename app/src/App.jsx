import BookCard from './components/BookCard.jsx'

const books = [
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

// Показывает заголовок и список книг.
export default function App() {
  return (
    <>
      <header className="mb-4 border-b border-outline-variant py-4">
        <h1 className="text-display font-extrabold tracking-display">Хочу прочитать на React</h1>
      </header>
      <main>
        <ul className="grid list-none gap-4">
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

import { Card } from './ui/card'
import BookCard from './BookCard'

// Собирает стопку книг одного статуса.
export default function Shelf({ title, books, empty, status }) {
  return (
    <section aria-labelledby={status} className="min-w-0">
      <Card className="gap-4 border-b-8 border-amber-800 bg-surface-container px-4 shadow-level-1">
        <h2 id={status} className="text-xl font-bold">{title}</h2>
        {books.length === 0 ? <p className="text-base text-on-surface-variant">{empty}</p> : (
          <ul className="grid gap-1">
            {books.map(({ key, book }) => <BookCard key={key} book={book} read={status === 'read'} />)}
          </ul>
        )}
      </Card>
    </section>
  )
}

// Показывает название, автора и оценку книги.
export default function BookCard({ title, author, rating }) {
  return (
    <li className="grid gap-2 rounded-medium border border-outline-variant bg-surface-container p-4 shadow-level-1 wrap-anywhere">
      <h2 className="font-spine text-title font-bold text-primary">{title}</h2>
      <p className="font-spine text-body italic text-on-surface-variant">{author}</p>
      <p className="text-label text-primary">
        {rating === null ? (
          'Не оценено'
        ) : (
          <>
            <span aria-hidden="true">{'★'.repeat(rating)}</span>
            <span className="sr-only">Оценка {rating} из 5</span>
          </>
        )}
      </p>
    </li>
  )
}

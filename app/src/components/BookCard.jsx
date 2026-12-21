import { Badge } from './ui/badge'

const colors = { print: 'bg-primary', ebook: 'bg-teal-900', audio: 'bg-indigo-900' }

// Показывает корешок и оценку прочитанной книги.
export default function BookCard({ book, read }) {
  const { title, author, type, rating } = book
  const color = Object.hasOwn(colors, type) ? colors[type] : 'bg-stone-700'
  const rated = Number.isInteger(rating) && rating >= 1 && rating <= 5
  return (
    <li className={`flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 rounded-lg px-4 py-2 font-spine text-white wrap-anywhere ${color}`}>
      <span className="text-title font-bold">{title}</span>
      {author && <span className="text-base italic">{author}</span>}
      {read && <Badge className="ml-auto bg-surface text-on-surface">{rated ? `★ ${rating}/5` : 'Не оценено'}</Badge>}
    </li>
  )
}

import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Label } from './ui/label'

const colors = { print: 'bg-primary', ebook: 'bg-teal-900', audio: 'bg-indigo-900' }
const destinations = [
  { status: 'reading', title: 'Читаю' },
  { status: 'read', title: 'Прочитано' },
  { status: 'to-read', title: 'Хочу прочитать' },
]
const selectStyle = 'min-h-11 w-full min-w-0 rounded-lg border border-outline-variant bg-surface-container px-2 text-base'

// Показывает корешок и действия для текущей полки.
export default function BookCard({ id, book, status, expanded, onExpand, onUpdate, onDelete }) {
  const { title, author, type, rating } = book
  const color = Object.hasOwn(colors, type) ? colors[type] : 'bg-stone-700'
  const rated = Number.isInteger(rating) && rating >= 1 && rating <= 5
  const read = status === 'read'

  // Проверяет оценку и позволяет снять её.
  function changeRating(event) {
    const value = event.target.value
    const score = value === '' ? null : Number(value)
    if (score !== null && (Number.isNaN(score) || !Number.isInteger(score) || score < 1 || score > 5)) return
    onUpdate(id, { rating: score }, `Оценка книги «${title}» ${score === null ? 'снята' : 'сохранена'}.`)
  }

  // Подбирает подпись перехода в зависимости от текущего статуса.
  function moveLabel(destination) {
    if (destination.status === 'read') return 'Отметить прочитанной'
    if (destination.status === 'reading' && !read) return 'Начать читать'
    return `В раздел «${destination.title}»`
  }

  return (
    <li className="min-w-0">
      <h3>
        <button id={id} type="button" aria-expanded={expanded}
          onClick={() => onExpand(expanded ? null : id)}
          className={`flex min-h-11 w-full cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 rounded-lg px-4 py-2 text-left font-spine text-white wrap-anywhere transition-transform hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-expanded:translate-x-1 ${color}`}>
          <span className="text-title font-bold">{title}</span>
          {author && <span className="text-base italic">{author}</span>}
          {read && <Badge className="ml-auto bg-surface text-on-surface">{rated ? `★ ${rating}/5` : 'Не оценено'}</Badge>}
        </button>
      </h3>
      {expanded && (
        <Card className="my-2 bg-surface px-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid min-w-0 gap-2">
              <Label htmlFor={id + '-type'}>Тип</Label>
              <select id={id + '-type'} className={selectStyle} value={type ?? ''}
                onChange={event => onUpdate(id, { type: event.target.value }, `Тип книги «${title}» сохранён.`)}>
                <option value="" disabled>Тип не указан</option>
                <option value="print">Печатная книга</option>
                <option value="ebook">Электронная книга</option>
                <option value="audio">Аудиокнига</option>
              </select>
            </div>
            {read && (
              <div className="grid min-w-0 gap-2">
                <Label htmlFor={id + '-rating'}>Оценка</Label>
                <select id={id + '-rating'} className={selectStyle} value={rated ? rating : ''} onChange={changeRating}>
                  <option value="">Не оценено</option>
                  {[1, 2, 3, 4, 5].map(score => <option key={score} value={score}>{score} из 5</option>)}
                </select>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {destinations.filter(item => item.status !== status).map(item => (
              <Button key={item.status} variant="outline" className="min-h-11 whitespace-normal text-primary"
                onClick={() => onUpdate(id, { status: item.status }, `Книга «${title}» в разделе «${item.title}».`)}>
                {moveLabel(item)}
              </Button>
            ))}
            <Button variant="ghost" className="min-h-11 text-primary" onClick={() => onDelete(id, title)}>Удалить</Button>
          </div>
        </Card>
      )}
    </li>
  )
}

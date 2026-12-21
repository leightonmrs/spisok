import { Button } from './ui/button'
import { Card } from './ui/card'
import { Label } from './ui/label'
import { initialView, types } from '@/lib/bookView'

const ratings = [1, 2, 3, 4, 5].map(score => [String(score), score])

// Показывает фильтры и порядок книг над полками.
export default function BookFilters({ shelves, view, onChange }) {
  const fields = [
    ['type', 'Тип', [['', 'Все типы'], ['unspecified', 'Не указан'], ...types]],
    ['rating', 'Оценка', [['', 'Все оценки'], ['unrated', 'Не оценено'], ...ratings]],
    ['status', 'Статус', [['', 'Все статусы'], ...shelves.map(shelf => [shelf.status, shelf.title])]],
    ['sort', 'Сортировка', [
      ['', 'По добавлению'],
      ['type', 'По типу'],
      ['rating-desc', 'Сначала высокие оценки'],
      ['rating-asc', 'Сначала низкие оценки'],
      ['status', 'По статусу'],
    ]],
  ]

  return (
    <Card className="min-w-0 bg-surface-container px-4 shadow-level-1">
      <section aria-label="Фильтры и сортировка" className="grid gap-4 sm:grid-cols-2">
        {fields.map(([name, label, options]) => (
          <div key={name} className="grid min-w-0 gap-2">
            <Label htmlFor={`filter-${name}`}>{label}</Label>
            <select id={`filter-${name}`} value={view[name]}
              className="min-h-11 w-full min-w-0 rounded-lg border border-outline-variant bg-surface px-2 text-base"
              onChange={event => onChange({ ...view, [name]: event.target.value })}>
              {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
            </select>
          </div>
        ))}
        <Button variant="outline" className="min-h-11 justify-self-start px-4 text-primary"
          onClick={() => onChange(initialView)}>Сбросить</Button>
      </section>
    </Card>
  )
}

import { useRef, useState } from 'react'
import { downloadBackup, findMatches, parseBackup } from '@/lib/backup'
import { statusOf } from '@/lib/bookView'
import { Button } from './ui/button'
import { Card } from './ui/card'

// Показывает предварительный просмотр и предлагает добавить книги или заменить список.
export default function Backup({ list, shelves, onImport }) {
  const input = useRef(null)
  const request = useRef(0)
  const [books, setBooks] = useState(null)
  const [selected, setSelected] = useState([])
  const [message, setMessage] = useState('')
  const matches = findMatches(list.books, books ?? [])

  // Сообщает о невозможности скачать повреждённый список.
  function download() {
    try {
      if (downloadBackup()) {
        setMessage('Копия подготовлена.')
        return
      }
    } catch {
      // Хранилище или скачивание могут быть недоступны.
    }
    setMessage('Не удалось скачать копию списка.')
  }

  // При быстром выборе нескольких файлов показывает только последний.
  async function preview(event) {
    const file = event.target.files[0]
    if (!file) return
    event.target.value = ''
    const current = ++request.current
    setBooks(null)
    setSelected([])
    setMessage('Читаем копию…')
    try {
      const result = parseBackup(await file.text())
      if (current !== request.current) return
      setBooks(result.books ?? null)
      setMessage(result.error ?? '')
    } catch {
      if (current === request.current) setMessage('Не удалось прочитать копию.')
    }
  }

  // Закрывает просмотр только после успешной записи.
  function save(entries, replace) {
    const error = onImport(entries, replace)
    if (error) {
      setMessage(error)
      return
    }
    setBooks(null)
    setMessage(replace ? `Восстановлено книг: ${entries.length}.` : `Добавлено книг: ${entries.length}.`)
  }

  // Пропускает совпадения, которые пользователь не отметил.
  function append() {
    const entries = books.filter((_, index) => !matches.has(index) || selected.includes(index))
    if (entries.length === 0) {
      setMessage('Нет книг для добавления.')
      return
    }
    save(entries, false)
  }

  // Предупреждает о потере текущих записей перед полной заменой.
  function replace() {
    const removal = list.error
      ? 'Текущий список повреждён. Все его данные будут удалены. Число записей определить не удалось.'
      : `Все текущие записи будут удалены (${list.books.length}).`
    const prompt = books.length === 0
      ? `Копия пуста. ${removal} В списке останется 0 книг. Продолжить?`
      : `Заменить список? ${removal} Будет восстановлено записей: ${books.length}.`
    if (window.confirm(prompt)) save(books, true)
  }

  return (
    <section aria-labelledby="backup-heading" className="min-w-0">
      <Card className="bg-surface-container px-4 text-base shadow-level-1">
        <h2 id="backup-heading" className="text-xl font-bold">Резервная копия</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="min-h-11 text-primary" onClick={download}>Скачать копию</Button>
          <Button variant="outline" className="min-h-11 text-primary" onClick={() => input.current.click()}>Выбрать копию</Button>
          <label hidden>Файл резервной копии
            <input type="file" ref={input} accept=".json,application/json" onChange={preview} />
          </label>
        </div>
        <p role="status" className="empty:sr-only">{message}</p>
        {books && (
          <>
            <div aria-live="polite">
              <p className="font-semibold">Всего книг: {books.length}</p>
              {shelves.map(shelf => (
                <p key={shelf.status}>{shelf.title}: {books.filter(book => statusOf(book) === shelf.status).length}</p>
              ))}
            </div>
            {matches.size > 0 && !list.error && (
              <fieldset className="min-w-0">
                <legend className="font-semibold">Совпадения ({matches.size})</legend>
                <p>Отметьте записи, которые хотите добавить.</p>
                {[...matches].map(index => (
                  <label key={index} className="flex min-h-11 cursor-pointer items-center gap-2 wrap-anywhere">
                    <input type="checkbox" className="size-11 shrink-0 accent-primary"
                      checked={selected.includes(index)}
                      onChange={event => setSelected(event.target.checked
                        ? [...selected, index] : selected.filter(value => value !== index))} />
                    {index + 1}. {books[index].title} {books[index].author}
                  </label>
                ))}
              </fieldset>
            )}
            <div className="flex flex-wrap gap-2">
              {books.length > 0 && !list.error && (
                <Button className="min-h-11" onClick={append}>Добавить из копии</Button>
              )}
              <Button variant="outline" className="min-h-11 text-primary" onClick={replace}>Заменить список</Button>
            </div>
          </>
        )}
      </Card>
    </section>
  )
}

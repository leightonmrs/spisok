import { useState } from 'react'
import { Button } from './ui/button'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog'
import { Input } from './ui/input'
import { Label } from './ui/label'

// Открывает форму и сохраняет введённое до успешного добавления или отмены.
export default function BookForm({ onAdd }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [type, setType] = useState('')
  const [error, setError] = useState('')

  // Очищает поля при закрытии окна.
  function changeOpen(nextOpen) {
    setOpen(nextOpen)
    if (!nextOpen) {
      setTitle('')
      setAuthor('')
      setType('')
      setError('')
    }
  }

  // Проверяет название и закрывает окно только после записи книги.
  function handleSubmit(event) {
    event.preventDefault()
    const name = title.trim()
    const problem = name === '' ? 'Введите название книги.' :
      onAdd({ title: name, author: author.trim(), type, status: 'to-read' })
    if (problem) {
      setError(problem)
      event.currentTarget.elements.namedItem('title').focus()
    } else {
      changeOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <Button id="add-book" className="min-h-11 justify-self-start px-4 text-base">Добавить книгу</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} aria-describedby={undefined}
        className="max-h-[90dvh] overflow-y-auto bg-surface-container">
        <DialogTitle>Добавить книгу</DialogTitle>
        <form className="grid gap-2" onSubmit={handleSubmit} noValidate>
          <Label htmlFor="title">Название</Label>
          <Input id="title" name="title" required className="min-h-11" value={title}
            onChange={event => setTitle(event.target.value)}
            aria-invalid={Boolean(error)} aria-describedby={error ? 'book-error' : undefined} />
          {error && <p id="book-error" role="alert" className="text-primary">{error}</p>}
          <Label htmlFor="author" className="mt-2">Автор (необязательно)</Label>
          <Input id="author" className="min-h-11" value={author} onChange={event => setAuthor(event.target.value)} />
          <Label htmlFor="type" className="mt-2">Тип</Label>
          <select id="type" className="min-h-11 min-w-0 rounded-lg border border-input px-2 text-base"
            value={type} onChange={event => setType(event.target.value)}>
            <option value="">Тип не указан</option>
            <option value="print">Печатная книга</option>
            <option value="ebook">Электронная книга</option>
            <option value="audio">Аудиокнига</option>
          </select>
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" className="min-h-11" onClick={() => changeOpen(false)}>Отмена</Button>
            <Button type="submit" className="min-h-11">Добавить</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

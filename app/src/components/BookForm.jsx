import { useState } from 'react'

const inputClassName = 'min-h-[44px] w-full min-w-0 rounded-medium border border-on-surface-variant bg-surface px-4 text-body'

// Показывает форму добавления книги и сообщение об ошибке.
export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [titleError, setTitleError] = useState('')

  // Проверяет название и передаёт данные книги в список.
  function handleSubmit(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedAuthor = author.trim()

    if (trimmedTitle === '') {
      setTitleError('Введите название')
      event.currentTarget.elements.title.focus()
    } else {
      onAdd({ title: trimmedTitle, author: trimmedAuthor })
      setTitle('')
      setAuthor('')
      setTitleError('')
    }
  }

  return (
    <form
      aria-labelledby="book-form-heading"
      className="grid gap-4 rounded-medium border border-outline-variant bg-surface-container p-4 shadow-level-1"
      noValidate
      onSubmit={handleSubmit}
    >
      <h2 id="book-form-heading" className="font-spine text-title font-bold text-primary">
        Добавить книгу
      </h2>
      <label className="grid gap-2">
        Название
        <input
          className={inputClassName}
          type="text"
          name="title"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-invalid={Boolean(titleError)}
          aria-describedby={titleError ? 'book-title-error' : undefined}
        />
      </label>
      {titleError && <p id="book-title-error" role="alert" className="text-label text-primary">{titleError}</p>}
      <label className="grid gap-2">
        Автор
        <input
          className={inputClassName}
          type="text"
          name="author"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />
      </label>
      <button
        type="submit"
        className="min-h-[44px] min-w-[44px] justify-self-start rounded-medium bg-primary px-4 font-bold text-surface-container"
      >
        Добавить
      </button>
    </form>
  )
}

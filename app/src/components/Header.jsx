import { useState } from 'react'

const tips = [
  'Начните с десяти страниц.',
  'Запишите цитату, которую хочется запомнить.',
  'Держите книгу под рукой.',
  'Добавьте в список книгу, которую вам посоветовали.',
  'Попробуйте книгу в новом для себя жанре.',
]

// Выбирает приветствие по местному времени и совет на время просмотра.
export default function Header() {
  const [hour] = useState(() => new Date().getHours())
  const greeting = hour < 12 ? 'Доброе утро' : hour < 18 ? 'Добрый день' : 'Добрый вечер'
  const [tip] = useState(() => tips[Math.floor(Math.random() * tips.length)])
  return (
    <header className="mb-4 grid gap-2 border-b border-outline-variant py-4">
      <p className="font-semibold text-primary">{greeting}</p>
      <h1 className="text-display font-extrabold tracking-display">Хочу прочитать</h1>
      <p className="text-on-surface-variant">Совет дня: {tip}</p>
    </header>
  )
}

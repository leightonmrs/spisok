import { Card } from './ui/card'
import FeedbackForm from './FeedbackForm'

const tips = [
  'Добавляйте книги по названию и, если знаете, указывайте автора.',
  'Отмечайте, какие книги вы читаете и какие уже прочитали.',
  'Ставьте прочитанным книгам от 1 до 5 звёзд.',
]

// Показывает описание проекта и форму обратной связи под полками.
export default function Footer() {
  return (
    <footer className="mt-4 grid gap-4">
      <section aria-labelledby="about-heading" className="min-w-0">
        <Card className="bg-surface-container px-4 text-base shadow-level-1">
          <h2 id="about-heading" className="text-xl font-bold">О проекте</h2>
          <p>Эта страница для тех, кто хочет запоминать книги на будущее и вести личный список чтения.</p>
          <ul className="list-disc space-y-2 ps-5">
            {tips.map(tip => <li key={tip}>{tip}</li>)}
          </ul>
          <a className="inline-flex min-h-11 items-center self-start text-primary underline underline-offset-4 focus-visible:outline-2"
            href="https://github.com/leightonmrs/spisok" target="_blank" rel="noopener noreferrer">
            Репозиторий на GitHub
          </a>
        </Card>
      </section>
      <section aria-labelledby="feedback-heading" className="min-w-0">
        <Card className="bg-surface-container px-4 text-base shadow-level-1">
          <h2 id="feedback-heading" className="text-xl font-bold">Обратная связь</h2>
          <p className="text-sm text-on-surface-variant">Форма проверяет ввод только в этом браузере. Сообщение никуда не отправляется.</p>
          <FeedbackForm />
        </Card>
      </section>
    </footer>
  )
}

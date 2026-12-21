import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const feedbackFields = [
  {
    id: "feedback-name", label: "Имя", type: "text", autoComplete: "name",
    requiredMessage: "Введите имя.",
    invalidMessage: "Имя должно содержать от 2 до 100 символов.",
    pattern: /^[\s\S]{2,100}$/u,
  },
  {
    id: "feedback-email", label: "E-mail", type: "email", autoComplete: "email",
    requiredMessage: "Введите E-mail.",
    invalidMessage: "Введите корректный E-mail, например name@example.com.",
    pattern: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
  },
  {
    id: "feedback-phone", label: "Номер", type: "tel", autoComplete: "tel",
    requiredMessage: "Введите номер телефона.",
    invalidMessage: "Введите корректный номер телефона: от 7 до 15 цифр.",
    pattern: /^\+?(?:[ ()-]*[0-9]){7,15}[ ()-]*$/,
  },
  {
    id: "feedback-message", label: "Сообщение", type: "textarea",
    requiredMessage: "Введите сообщение.",
    invalidMessage: "Сообщение должно содержать от 10 до 2000 символов.",
    pattern: /^[\s\S]{10,2000}$/u,
  },
]

// Сначала проверяет наличие текста, затем его формат.
function validate(field, value) {
  const text = value.trim()
  if (text === '') return field.requiredMessage
  return field.pattern.test(text) ? '' : field.invalidMessage
}

// Проверяет ввод в браузере без сохранения и отправки данных.
export default function FeedbackForm() {
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  // Обновляет только уже показанную ошибку.
  function changeField(field, value) {
    setSuccess(false)
    if (errors[field.id]) {
      setErrors({ ...errors, [field.id]: validate(field, value) })
    }
  }

  // Показывает все ошибки и переводит фокус на первую из них.
  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const messages = {}
    for (const field of feedbackFields) {
      messages[field.id] = validate(field, form.elements.namedItem(field.id).value)
    }
    setErrors(messages)
    const first = feedbackFields.find(field => messages[field.id])
    if (first) {
      setSuccess(false)
      form.elements.namedItem(first.id).focus()
    } else {
      form.reset()
      setSuccess(true)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-4">
      {feedbackFields.map(field => {
        const { id, label, type, autoComplete } = field
        const props = {
          id,
          required: true,
          'aria-invalid': Boolean(errors[id]),
          'aria-describedby': errors[id] ? id + '-error' : undefined,
          onChange: event => changeField(field, event.target.value),
        }
        return (
          <div key={id} className="grid min-w-0 gap-2">
            <Label htmlFor={id}>{label}</Label>
            {type === 'textarea' ? (
              <textarea {...props} rows={4}
                className="min-h-11 w-full min-w-0 resize-y rounded-lg border border-outline-variant bg-surface p-2 focus-visible:outline-2 focus-visible:outline-primary" />
            ) : (
              <Input {...props} type={type} autoComplete={autoComplete}
                className="min-h-11 border-outline-variant bg-surface md:text-base" />
            )}
            {errors[id] && <p id={id + '-error'} role="alert" className="text-sm text-primary">{errors[id]}</p>}
          </div>
        )
      })}
      <Button type="submit" className="min-h-11 justify-self-start px-4 text-base">Отправить</Button>
      <p role="status" className="text-primary empty:sr-only">{success && 'Спасибо, сообщение получено'}</p>
    </form>
  )
}

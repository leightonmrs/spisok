export default function Header({ title }) {
  return (
    <header className="mb-4 border-b border-outline-variant py-4">
      <h1 className="text-display font-extrabold tracking-display">{title}</h1>
    </header>
  )
}

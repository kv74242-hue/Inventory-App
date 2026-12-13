import useLocalStorage from "../hooks/useLocalStorage"
function Card({ title, children, className = "" }) {
  const [isExpanded, setIsExpanded] = useLocalStorage(`card-open-${title}`, false)

  const handleToggle = () => {
    setIsExpanded((prev) => !prev)
  }

  return (
    <section className={`card ${className}`}>
      <h2>{title}</h2>
      <div>
        <button type="button" onClick={handleToggle}>
          {isExpanded ? 'Hide' : 'Show'}
        </button>

        {isExpanded && (
          <div>{children}</div>
        )}
      </div>
    </section>
  )
}

export default Card
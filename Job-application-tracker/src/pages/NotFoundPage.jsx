import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <nav>
      <h1>Page Not Found</h1>
      <Link to='/'>Page</Link>
    </nav>
  )
}

export default NotFoundPage

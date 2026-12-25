import { Link } from 'react-router-dom'

export function Brand() {
  return (
    <Link className="brand" to="/">
      <img className="brand-logo" src="/ag-markets-logo-navy.png" alt="AG Markets" />
    </Link>
  )
}

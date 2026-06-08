import { Link } from "react-router-dom"
function Errorpage() {
  return (
    <div>
        <h2>Error!...page not found</h2>
        <Link to='/' className="btn btn-primary">Return to home</Link>
    </div>
  )
}

export default Errorpage
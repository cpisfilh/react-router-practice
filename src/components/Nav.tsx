import { Link } from "react-router-dom"

const Nav = () => {
  return (
    <ul>
        <li>
           <Link to="/login">Ir a Login</Link> 
        </li>
        <li>
           <Link to="/">Ir a Landing</Link> 
        </li>
        <li>
           <Link to="/dashboard">Ir a dashboard</Link> 
        </li>
        <li>
           <Link to="/dashboard/config">Ir a config - dashboard</Link> 
        </li>
        <li>
           <Link to="/admin">Ir a Admin</Link> 
        </li>
    </ul>
  )
}
export default Nav
import { Navigate } from "react-router-dom"
import PrivateLayout from "../routes/layout/PrivateLayout"

const PrivateRoutes = ({ isLogged }: { isLogged: boolean }) => isLogged ? <PrivateLayout /> : <Navigate to="/login" replace />

export default PrivateRoutes
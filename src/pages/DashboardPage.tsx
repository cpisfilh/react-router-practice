import { Outlet } from "react-router-dom"

const DashboardPage = () => {
    return (
        <>
            <div>DashboardPage</div>
            <div>{<Outlet />}</div>
        </>
    )
}
export default DashboardPage
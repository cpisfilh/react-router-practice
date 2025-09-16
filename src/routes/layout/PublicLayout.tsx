import { Outlet } from "react-router-dom"

const PublicLayout = () => {
    return (
        <>
            <h1>PublicLayout</h1>
            <Outlet />
        </>

    )
}
export default PublicLayout
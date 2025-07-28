import {Navigate, Route, Routes} from "react-router-dom";
import {UserPage} from "../pages/UserPages.jsx";
import {Navbar} from "../components/layout/Navbar.jsx";
import {RegisterPages} from "../pages/RegisterPages.jsx";
import {useAuth} from "../auth/hooks/useAuth.js";

export const UserRoutes = () => {
    const {login} = useAuth();
    return (
        <>
            <Navbar/>
            <Routes>
                <Route path="users" element={<UserPage/>}/>
                {login.isAdmin &&
                    <>
                        <Route path="users/register"
                               element={<RegisterPages/>}/>
                        <Route path="users/edit/:id"
                               element={<RegisterPages/>}/>
                    </>}
                <Route path="/" element={<Navigate to="/users"/>}/>
            </Routes>
        </>
    )
}
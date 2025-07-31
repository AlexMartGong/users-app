import {Navigate, Route, Routes} from "react-router-dom";
import {UserPage} from "../pages/UserPages.jsx";
import {Navbar} from "../components/layout/Navbar.jsx";
import {RegisterPages} from "../pages/RegisterPages.jsx";
import {useSelector} from "react-redux";

export const UserRoutes = () => {
    const {isAdmin} = useSelector(state => state.auth);
    return (
        <>
            <Navbar/>
            <Routes>
                <Route path="users" element={<UserPage/>}/>
                <Route path="users/page/:page" element={<UserPage/>}/>
                {isAdmin &&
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
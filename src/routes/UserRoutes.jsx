import {Navigate, Route, Routes} from "react-router-dom";
import {UserPage} from "../pages/UserPages.jsx";
import {Navbar} from "../components/layout/Navbar.jsx";
import {RegisterPages} from "../pages/RegisterPages.jsx";
import {UserProvider} from "../context/UserProvider.jsx";
import {useContext} from "react";
import {AuthContext} from "../auth/context/AuthContext.jsx";

export const UserRoutes = () => {
    const {login} = useContext(AuthContext);
    return (
        <>
            <UserProvider>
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
            </UserProvider>
        </>
    )
}
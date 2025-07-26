import {AuthContext} from "./AuthContext.jsx";
import {useAuth} from "../hooks/useAuth.js";

export const AuthProvider = ({children}) => {

    const {login, handleLogout, handleLogin} = useAuth();

    return (
        <>
            <AuthContext.Provider value={
                {
                    login,
                    handleLogout,
                    handleLogin,
                }
            }>
                {children}
            </AuthContext.Provider>
        </>
    )
}
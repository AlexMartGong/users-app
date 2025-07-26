import {useReducer} from "react";
import {loginReducer} from "../reducers/loginReducer.js";
import Swal from "sweetalert2";
import {LOGIN, LOGOUT} from "../reducers/loginAction.js";
import {loginValidation} from "../service/authService.js";
import {useNavigate} from "react-router-dom";

const initialLoginState = JSON.parse(sessionStorage.getItem("login")) || {
    isAuth: false,
    isAdmin: false,
    user: undefined,
}

export const useAuth = () => {

    const [login, dispatch] = useReducer(loginReducer, initialLoginState);
    const navigate = useNavigate();

    const handleLogin = async ({username, password}) => {

        try {
            const response = await loginValidation({username, password})
            const token = response.data.token;
            const claims = JSON.parse(atob(token.split('.')[1]));
            const user = {username: claims.sub}
            console.log(claims);

            const isAdmin = claims.authorities?.includes("isAdmin:true") || false;
            console.log("isAdmin extracted:", isAdmin);
            console.log("authorities:", claims.authorities);

            dispatch({
                type: LOGIN,
                payload: {user, isAdmin: claims.isAdmin},
            });

            sessionStorage.setItem('login', JSON.stringify({isAuth: true, isAdmin: isAdmin, user}));
            sessionStorage.setItem('token', `Bearer ${token}`);
            navigate('/users');
        } catch (error) {
            if (error.response?.status === 401) {
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: 'Invalid username or password.',
                });
            } else if (error.response?.status === 403) {
                Swal.fire({
                    icon: 'error',
                    title: 'Access Denied',
                    text: 'You do not have permission to access this resource.',
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'An unexpected error occurred. Please try again later.',
                });
            }
            console.error("Error in handleLogin:", error);
        }
    }

    const handleLogout = () => {
        dispatch({
            type: LOGOUT,
        });
        sessionStorage.removeItem('login');
        sessionStorage.removeItem('token');
        sessionStorage.clear();
    }

    return {
        login,
        handleLogin,
        handleLogout
    }

}
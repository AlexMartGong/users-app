import Swal from "sweetalert2";
import {loginValidation} from "../service/authService.js";
import {useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {onInitLogin, onLogin, onLogout} from "../../store/slices/auth/authSlice.js";

export const useAuth = () => {
    const dispatch = useDispatch();
    const {user, isAdmin, isAuth} = useSelector(state => state.auth);
    const navigate = useNavigate();

    const handleLogin = async ({username, password}) => {

        try {
            dispatch(onInitLogin());
            const response = await loginValidation({username, password})
            const token = response.data.token;
            const claims = JSON.parse(atob(token.split('.')[1]));
            const user = {username: claims.sub};

            const isAdmin = claims.authorities?.includes("isAdmin:true") || false;
            dispatch(onLogin({user, isAdmin: claims.isAdmin}));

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
            dispatch(onLogout());
        }
    }

    const handleLogout = () => {
        dispatch(onLogout());
        sessionStorage.removeItem('login');
        sessionStorage.removeItem('token');
        sessionStorage.clear();
    }

    return {
        login: {
            isAuth,
            isAdmin,
            user
        },
        handleLogin,
        handleLogout
    }

}
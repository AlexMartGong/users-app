import {createSlice} from "@reduxjs/toolkit";

const initialLoginState = JSON.parse(sessionStorage.getItem("login")) || {
    isAuth: false,
    isAdmin: false,
    user: undefined,
    isLoginLoading: false,
}

export const authSlice = createSlice({
    name: 'auth',
    initialState: initialLoginState,
    reducers: {
        onLogin: (state, action) => {
            state.isAuth = true;
            state.user = action.payload.user;
            state.isAdmin = action.payload.isAdmin;
            state.isLoginLoading = false;
        },
        onLogout: (state) => {
            state.isAuth = false;
            state.user = undefined;
            state.isAdmin = false;
            state.isLoginLoading = false;
        },
        onInitLogin: (state) => {
            state.isLoginLoading = true;
        }
    }
});
export const {
    onLogin,
    onLogout,
    onInitLogin,
} = authSlice.actions;

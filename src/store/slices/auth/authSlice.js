import {createSlice} from "@reduxjs/toolkit";

const initialLoginState = JSON.parse(sessionStorage.getItem("login")) || {
    isAuth: false,
    isAdmin: false,
    user: undefined,
}

export const authSlice = createSlice({
    name: 'auth',
    initialState: initialLoginState,
    reducers: {
        onLogin: (state, action) => {
            state.isAuth = true;
            state.user = action.payload.user;
            state.isAdmin = action.payload.isAdmin;
        },
        onLogout: (state) => {
            state.isAuth = false;
            state.user = undefined;
            state.isAdmin = false;
        }
    }
});
export const {
    onLogin,
    onLogout
} = authSlice.actions;

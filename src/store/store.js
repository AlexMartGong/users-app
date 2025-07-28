import {configureStore} from "@reduxjs/toolkit";
import {userSlice} from "./slices/users/userSlice.js";
import {authSlice} from "./slices/auth/authSlice.js";

export const store = configureStore({
    reducer: {
        users: userSlice.reducer,
        auth: authSlice.reducer,
    }
})
import {createSlice} from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name: 'users',
    initialState: {
        users: [],
    },
    reducers: {
        addUser: (state, action) => {
            state.users.push({
                ...action.payload,
            });
        },
        removeUser: (state, action) => {
            state.users = state.users.filter(user => user.id !== action.payload.id);
        },
        editUser: (state, action) => {
            state.users = state.users.map(user => {
                if (!user || !user.id) return user;
                return user.id === action.payload.id ? {
                    ...action.payload,
                    password: user.password
                } : user;
            });
        },
        getAllUsers: (state, action) => {
            state.users = action.payload;
        }
    }
});

export const {
    addUser,
    removeUser,
    editUser,
    getAllUsers
} = userSlice.actions;

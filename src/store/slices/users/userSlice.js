import {createSlice} from "@reduxjs/toolkit";

export const initialUserForm = {
    id: 0,
    username: '',
    password: '',
    email: '',
    admin: false,
}

const initialError = {
    username: '',
    password: '',
    email: ''
}

export const userSlice = createSlice({
    name: 'users',
    initialState: {
        users: [],
        userSelected: initialUserForm,
        visibleForm: false,
        errors: initialError,
        isLoading: true,
        pagination: {
            page: 0,
            size: 10,
            totalElements: 0,
            totalPages: 0,
            first: true,
            last: false,
            empty: false,
        },
        sortBy: 'id',
        sortDir: 'asc',
    },
    reducers: {
        userAdd: (state, action) => {
            state.users.push({
                ...action.payload,
            });
            state.userSelected = initialUserForm;
            state.visibleForm = false;
        },
        userRemove: (state, action) => {
            state.users = state.users.filter(user => user.id !== action.payload);
        },
        userEdit: (state, action) => {
            state.users = state.users.map(user => {
                if (!user || !user.id) return user;
                return user.id === action.payload.id ? {
                    ...action.payload,
                    password: user.password
                } : user;
            });
            state.userSelected = initialUserForm;
            state.visibleForm = false;
        },
        getUsers: (state, action) => {
            const {content, page, size, totalElements, totalPages, first, last, empty} = action.payload;
            state.users = content;
            state.pagination = {
                page,
                size,
                totalElements,
                totalPages,
                first,
                last,
                empty
            };
            state.isLoading = false;
        },
        onUserSelectedForm: (state, action) => {
            state.userSelected = action.payload;
            state.visibleForm = true;
        },
        onVisibleForm: (state, action) => {
            state.visibleForm = action.payload;
            if (!action.payload) {
                state.userSelected = initialUserForm;
            }
        },
        loadingErrors: (state, {payload}) => {
            state.errors = payload;
        },
    }
});

export const {
    userAdd,
    userRemove,
    userEdit,
    getUsers,
    onUserSelectedForm,
    onVisibleForm,
    loadingErrors,
} = userSlice.actions;

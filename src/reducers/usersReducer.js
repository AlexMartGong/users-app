import {ADD_USER, EDIT_USER, GET_ALL_USERS, REMOVE_USER} from "./userAction.js";

export const usersReducer = (state = [], action) => {
    switch (action.type) {
        case ADD_USER:
            return [...state, {
                ...action.payload,
            }];
        case REMOVE_USER:
            return state.filter(user => user.id !== action.payload.id);
        case EDIT_USER:
            return state.map(user => {
                if (!user || !user.id) return user;
                return user.id === action.payload.id ? {
                    ...action.payload,
                    password: user.password
                } : user;
            });
        case GET_ALL_USERS:
            return action.payload;
        default:
            return state;
    }
}
import {LOGIN, LOGOUT} from "./loginAction.js";

export const loginReducer = (state = {}, action) => {
    switch (action.type) {
        case LOGIN:
            return {isAuth: true, user: action.payload.user, isAdmin: action.payload.isAdmin}
        case LOGOUT:
            return {isAuth: false, user: undefined, isAdmin: false}
        default:
            return state;
    }
}
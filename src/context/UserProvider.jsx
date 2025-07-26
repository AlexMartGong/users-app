import {UserContext} from "./UserContext.jsx";
import {useUser} from "../hooks/useUser.js";

export const UserProvider = ({children}) => {
    const {
        users,
        userSelected,
        initialUserForm,
        visibleForm,
        errors,
        handleUserAdded,
        handleUserRemoved,
        handleUserEdit,
        handleUserFormVisibility,
        getAllUsers,
    } = useUser();
    return (
        <UserContext.Provider value={
            {
                users,
                userSelected,
                initialUserForm,
                visibleForm,
                errors,
                handleUserAdded,
                handleUserRemoved,
                handleUserEdit,
                handleUserFormVisibility,
                getAllUsers,
            }
        }>
            {children}
        </UserContext.Provider>
    )
}
import {ADD_USER, EDIT_USER} from "../reducers/userAction.js";
import Swal from "sweetalert2";
import {useNavigate} from "react-router-dom";
import {addUser, editUser, findAllUserPages, removeUser} from "../services/userService.js";
import {useDispatch, useSelector} from "react-redux";
import {
    getUsers,
    initialUserForm, loadingErrors,
    onUserSelectedForm,
    onVisibleForm,
    userAdd,
    userEdit,
    userRemove
} from "../store/slices/users/userSlice.js";
import {useAuth} from "../auth/hooks/useAuth.js";

export const useUser = () => {
    const {users, visibleForm, errors, isLoading, pagination} = useSelector(state => state.users);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {login, handleLogout} = useAuth();

    const getAllUsers = async (page, size, sortBy, sortDir) => {
        try {
            const result = await findAllUserPages(page, size, sortBy, sortDir);
            if (result.status === 200) {
                dispatch(getUsers(result.data));
            } else {
                Swal.fire(
                    'Error',
                    'There was an error fetching the users.',
                    'error'
                );
            }
        } catch (error) {
            console.error("Error fetching users:", error);
            if (error.response && error.response.status === 401) {
                Swal.fire({
                    icon: 'error',
                    title: 'Unauthorized',
                    text: 'You are not authorized to perform this action. Please log in again.',
                });
                handleLogout();
                // navigate('/login');
            } else {
                Swal.fire(
                    'Error',
                    'There was an error fetching the users.',
                    'error'
                );
            }
        }
    }

    const handleUserAdded = async (newUser) => {
        const type = newUser.id === 0 ? ADD_USER : EDIT_USER;
        let result;

        if (!login.isAdmin) {
            Swal.fire(
                'Permission Denied',
                'You do not have permission to add or edit users.',
                'error'
            );
            return;
        }

        try {
            if (newUser.id === 0) {
                result = await addUser(newUser);
                dispatch(userAdd(result.data));
            } else {
                result = await editUser(newUser);
                dispatch(userEdit(result.data));
            }
            if (result && result.data) {
                Swal.fire(
                    type === ADD_USER ? 'User Created' : 'User Edited',
                    `The user ${newUser.username} has been ${type === ADD_USER ? 'created' : 'edited'}.`,
                    'success'
                );
                handleUserFormVisibility();
                navigate('/users');
            } else {
                Swal.fire(
                    'Error',
                    'There was an error processing your request.',
                    'error'
                );
            }
        } catch (error) {
            console.error("Error handling user addition/editing:", error);

            if (error.response && error.response.status === 401) {
                Swal.fire({
                    icon: 'error',
                    title: 'Unauthorized',
                    text: 'You are not authorized to perform this action. Please log in again.',
                });
                handleLogout();
                // navigate('/login');
                return;
            }

            if (error.response && error.response.status === 400) {
                dispatch(loadingErrors(error.response.data));
            } else {
                throw error;
            }
        }
    }

    const handleUserRemoved = (id) => {

        if (!login.isAdmin) {
            Swal.fire(
                'Permission Denied',
                'You do not have permission to remove users.',
                'error'
            );
            return;
        }

        try {
            Swal.fire({
                title: 'Are you sure?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then(async (result) => {
                if (result.isConfirmed) {
                    await removeUser(id);
                    dispatch(userRemove(id));
                    Swal.fire(
                        'Deleted!',
                        'The user has been deleted.',
                        'success'
                    )
                }
            })
        } catch (error) {
            if (error.response && error.response.status === 401) {
                Swal.fire({
                    icon: 'error',
                    title: 'Unauthorized',
                    text: 'You are not authorized to perform this action. Please log in again.',
                });
                handleLogout();
                // navigate('/login');
            }
        }
    }

    const handleUserEdit = (id) => {
        const userToEdit = users.find((user) => user.id === id)
        dispatch(onUserSelectedForm(userToEdit));
    }

    const handleUserFormVisibility = () => {
        dispatch(onVisibleForm(!visibleForm));
        if (!visibleForm) {
            dispatch(onUserSelectedForm(initialUserForm));
            dispatch(loadingErrors({}));
        }
    }

    return {
        users,
        errors,
        isLoading,
        pagination,
        handleUserAdded,
        handleUserRemoved,
        handleUserFormVisibility,
        handleUserEdit,
        getAllUsers,
        initialUserForm,
    }

}
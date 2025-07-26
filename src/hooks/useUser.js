import {ADD_USER, EDIT_USER, GET_ALL_USERS, REMOVE_USER} from "../reducers/userAction.js";
import {useContext, useReducer, useState} from "react";
import {usersReducer} from "../reducers/usersReducer.js";
import Swal from "sweetalert2";
import {useNavigate} from "react-router-dom";
import {addUser, editUser, findAllUsers, removeUser} from "../services/userService.js";
import {AuthContext} from "../auth/context/AuthContext.jsx";

const initialUsers = [];

const initialUserForm = {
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

export const useUser = () => {
    const [users, dispatch] = useReducer(usersReducer, initialUsers);
    const [userSelected, setUserSelected] = useState(initialUserForm);
    const [visibleForm, setVisibleForm] = useState(false);
    const navigate = useNavigate();
    const [errors, setErrors] = useState(initialError);
    const {login, handleLogout} = useContext(AuthContext);

    const getAllUsers = async () => {

        try {
            const result = await findAllUsers();
            if (result.status === 200) {
                console.log(result);
                dispatch({
                    type: GET_ALL_USERS,
                    payload: result.data
                });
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
            } else {
                result = await editUser(newUser);
            }
            if (result && result.data) {
                dispatch({
                    type: type,
                    payload: result.data,
                });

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
                setErrors(error.response.data);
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
                    dispatch({
                        type: REMOVE_USER,
                        payload: {id}
                    })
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
        if (!login.isAdmin) {
            Swal.fire(
                'Permission Denied',
                'You do not have permission to edit users.',
                'error'
            );
            return;
        }
        setVisibleForm(true);
        const userToEdit = users.find((user) => user.id === id)
        setUserSelected({...userToEdit})
    }

    const handleUserFormVisibility = () => {
        setVisibleForm(!visibleForm);
        setUserSelected(initialUserForm);
        setErrors(initialError);
    }

    return {
        users,
        userSelected,
        initialUserForm,
        visibleForm,
        errors,
        handleUserAdded,
        handleUserRemoved,
        handleUserFormVisibility,
        handleUserEdit,
        getAllUsers,
    }

}
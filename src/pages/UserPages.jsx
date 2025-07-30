import {UserModalForm} from "../components/UserModalForm.jsx";
import {UsersList} from "../components/UsersList.jsx";
import {useEffect} from "react";
import {useUser} from "../hooks/useUser.js";
import {useAuth} from "../auth/hooks/useAuth.js";

export const UserPage = () => {

    const {
        users, visibleForm, handleUserFormVisibility, getAllUsers, isLoading,
    } = useUser();

    const {login} = useAuth();

    useEffect(() => {
        getAllUsers();
    }, []);

    if (isLoading) {
        return (
            <div className="container mt-5">
                <div className="row-center">
                    <div className="col text-center">
                        <div className="spinner-border text-primary spinner-border-lg" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            {!visibleForm || <UserModalForm/>}

            <div className="container mt-5">
                <div className="row">
                    <div className="col">
                        {(visibleForm || !login.isAdmin) ||
                            <button className="btn btn-primary" onClick={handleUserFormVisibility}>Add User</button>}
                        {users.length === 0 ? <p className="alert alert-warning">There are no users</p> : <UsersList/>}
                    </div>
                </div>
            </div>
        </>)
}

import {UserModalForm} from "../components/UserModalForm.jsx";
import {UsersList} from "../components/UsersList.jsx";
import {useEffect, useCallback} from "react";
import {useUser} from "../hooks/useUser.js";
import {useAuth} from "../auth/hooks/useAuth.js";
import {Paginator} from "../components/Paginator.jsx";
import {useParams} from "react-router-dom";

export const UserPage = () => {

    const {page: pageParam} = useParams();
    const currentPage = pageParam ? parseInt(pageParam) : 0;

    const {
        users, visibleForm, handleUserFormVisibility, getAllUsers, isLoading,
    } = useUser();

    const {login} = useAuth();

    const loadUsers = useCallback(() => {
        getAllUsers(currentPage);
    }, [getAllUsers, currentPage]);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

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
                                <button className="btn btn-primary" onClick={handleUserFormVisibility}>Add
                                    User</button>}
                            {users.length === 0 ? <p className="alert alert-warning">There are no users</p> :
                                <>
                                    <UsersList/>
                                    <Paginator url={'/users/page'}/>
                                </>
                            }
                        </div>
                    </div>
                </div>
        </>)
}

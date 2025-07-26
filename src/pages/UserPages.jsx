import {UserModalForm} from "../components/UserModalForm.jsx";
import {UsersList} from "../components/UsersList.jsx";
import {useContext, useEffect} from "react";
import {UserContext} from "../context/UserContext.jsx";
import {AuthContext} from "../auth/context/AuthContext.jsx";

export const UserPage = () => {

    const {
        users, visibleForm, handleUserFormVisibility, getAllUsers,
    } = useContext(UserContext);

    const {login} = useContext(AuthContext);

    useEffect(() => {
        getAllUsers();
    }, []);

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

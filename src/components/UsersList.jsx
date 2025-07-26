import {UserRow} from "./UserRow";
import {useContext} from "react";
import {UserContext} from "../context/UserContext.jsx";
import {AuthContext} from "../auth/context/AuthContext.jsx";

export const UsersList = () => {

    const {users} = useContext(UserContext);
    const {login} = useContext(AuthContext);

    return (
        <div>
            <h1>Users List</h1>
            <table className="table table-striped table-bordered table-hover table-responsive">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Admin</th>
                    {login.isAdmin && (
                        <th>Action</th>
                    )}
                </tr>
                </thead>
                <tbody>
                {users.map(({id, username, email, admin}) => (
                    <UserRow key={id} id={id} username={username} email={email} admin={admin}/>
                ))}
                </tbody>
            </table>
        </div>
    );
}
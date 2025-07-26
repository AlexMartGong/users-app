import {NavLink} from "react-router-dom";
import {useContext} from "react";
import {UserContext} from "../context/UserContext.jsx";
import {AuthContext} from "../auth/context/AuthContext.jsx";

export const UserRow = ({id, username, email, admin}) => {

    const {handleUserRemoved, handleUserEdit} = useContext(UserContext);
    const {login} = useContext(AuthContext);

    return (
        <tr key={id}>
            <td>{id}</td>
            <td>{username}</td>
            <td>{email}</td>
            <td>{admin ? 'Yes' : 'No'}</td>
            {login.isAdmin && (
                <td>
                    <button className="btn btn-danger" onClick={() => handleUserRemoved(id)}>
                        Delete
                    </button>
                    <button className="btn btn-primary" onClick={() => handleUserEdit(id)}>
                        Edit modal
                    </button>
                    <NavLink className="btn btn-primary" to={'/users/edit/' + id}>
                        Edit route
                    </NavLink>
                </td>
            )}
        </tr>
    )
}
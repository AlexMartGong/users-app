import {NavLink} from "react-router-dom";
import {useUser} from "../hooks/useUser.js";
import {useAuth} from "../auth/hooks/useAuth.js";

export const UserRow = ({id, username, email, admin}) => {

    const {handleUserRemoved, handleUserEdit} = useUser();
    const {login} = useAuth();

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
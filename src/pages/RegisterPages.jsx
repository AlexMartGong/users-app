import {UserForm} from "../components/UserForm.jsx";
import {useContext, useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {UserContext} from "../context/UserContext.jsx";

export const RegisterPages = () => {

    const {initialUserForm, users = []} = useContext(UserContext);

    const [userSelected, setUserSelected] = useState(initialUserForm);
    const {id} = useParams();

    useEffect(() => {
        if (id) {
            const userId = parseInt(id);
            const user = users.find(user => user.id === userId) || initialUserForm;
            setUserSelected(user);
        }
    }, [id, initialUserForm, users]);

    return (
        <>
            <div className="container my-4">
                <h4>{userSelected.id > 0 ? 'Edit' : 'Register'} user</h4>
                <div className="row">
                    <UserForm userSelected={userSelected}/>
                </div>
            </div>
        </>
    )
}
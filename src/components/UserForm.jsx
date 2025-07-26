import {useContext, useEffect, useState} from "react";
import Swal from "sweetalert2";
import {UserContext} from "../context/UserContext.jsx";

export const UserForm = ({userSelected, handleUserFormVisibility}) => {

    const {handleUserAdded, initialUserForm, errors} = useContext(UserContext);

    const [userForm, setUserForm] = useState(initialUserForm);
    const [checked, setChecked] = useState(userSelected.admin);
    const {id, username, password, email, admin} = userForm;

    useEffect(() => {
        setUserForm({...userSelected, password: ''});
    }, [userSelected]);

    const onInputChange = ({target}) => {
        const {name, value} = target;
        setUserForm({
            ...userForm,
            [name]: value
        })
    }

    const onCheckboxChange = () => {
        setChecked(!checked);
        setUserForm({
            ...userForm,
            admin: checked,
        });
    }

    const onSubmit = (event) => {
        event.preventDefault();
        handleUserAdded(userForm);
    }

    const clearForm = () => {
        setUserForm(initialUserForm);
    }

    return (
        <>
            <h1>User Form</h1>
            <form onSubmit={onSubmit}>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username</label>
                    <input type="text" className="form-control" id="username" name="username" value={username}
                           onChange={onInputChange}/>
                    {errors.username && <div className="text-danger">{errors.username}</div>}
                </div>
                {id > 0 || (
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" name="password" value={password}
                               onChange={onInputChange}/>
                        {errors.password && <div className="text-danger">{errors.password}</div>}
                    </div>
                )}
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" value={email} name="email"
                           onChange={onInputChange}/>
                    {errors.email && <div className="text-danger">{errors.email}</div>}
                </div>

                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="admin" name="admin"
                           checked={admin} onChange={onCheckboxChange}/>
                    <label className="form-check-label" htmlFor="admin">Admin</label>
                </div>

                <input type="hidden" name="id" value={id}/>
                <button type="submit" className="btn btn-primary">
                    {id > 0 ? 'Edit' : 'Create'}
                </button>
                <button type="button" className="btn btn-secondary ms-2" onClick={clearForm}>Clear</button>
                {!handleUserFormVisibility || <button type="button" className="btn btn-danger ms-2"
                                                      onClick={handleUserFormVisibility}>Close</button>}

            </form>
        </>
    )
}
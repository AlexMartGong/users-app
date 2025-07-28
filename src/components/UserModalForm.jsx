import {UserForm} from "./UserForm.jsx";
import {useUser} from "../hooks/useUser.js";

export const UserModalForm = () => {

    const {userSelected, handleUserFormVisibility} = useUser();

    return (
        <>
            <div className="abrir-modal animacion fedeIn">
                <div className="modal" tabIndex="-1" style={{display: 'block'}}>
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">User Form</h5>
                            </div>
                            <div className="modal-body">
                                <UserForm userSelected={userSelected}
                                          handleUserFormVisibility={handleUserFormVisibility}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
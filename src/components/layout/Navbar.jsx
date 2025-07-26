import {NavLink} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from "../../auth/context/AuthContext.jsx";

export const Navbar = () => {
    const {handleLogout, login} = useContext(AuthContext);

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">UserApp</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                            aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <NavLink className='nav-link' to='/users'>Users</NavLink>
                            </li>
                            {login.isAdmin && (
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/users/register">User register</NavLink>
                                </li>
                            )}
                        </ul>
                        <form className="d-flex">
                            {login.isAuth ? (
                                <>
                                    <span className='nav-item nav-link text-primary mx-3'>{login.user?.username}</span>
                                    <button onClick={handleLogout} className='btn btn-outline-danger'>Logout</button>
                                </>
                            ) : (
                                <button className='btn btn-outline-success'>Login</button>
                            )}
                        </form>
                    </div>
                </div>
            </nav>
        </>
    )
}
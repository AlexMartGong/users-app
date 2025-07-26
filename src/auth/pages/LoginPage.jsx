import {useContext, useState} from "react";
import Swal from "sweetalert2";
import {AuthContext} from "../context/AuthContext.jsx";

const initialLoginForm = {
    username: '',
    password: '',
}

export const LoginPage = () => {
    const {handleLogin} = useContext(AuthContext);

    const [loginForm, setLoginForm] = useState(initialLoginForm);
    const {username, password} = loginForm;

    const onInputChange = ({target}) => {
        const {name, value} = target;
        setLoginForm({
            ...loginForm,
            [name]: value
        });
    }

    const onSubmit = (e) => {
        e.preventDefault();
        if (username.trim().length <= 0 || password.trim().length <= 0) {
            Swal.fire({
                title: 'Error',
                text: 'Por favor, completa todos los campos.',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            });
            return;
        }
        handleLogin({username, password});
        setLoginForm(initialLoginForm);
    }

    return (
        <>
            <div className="modal-backdrop fade show"></div>
            <div className="modal fade show" style={{display: "block"}} tabIndex="-1" aria-labelledby="loginModalLabel">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content shadow-lg border-0">

                        <div className="modal-header border-0 pb-0">
                            <div className="w-100 text-center">
                                <h3 className="modal-title fw-bold text-primary mb-0" id="loginModalLabel">
                                    <i className="bi bi-person-circle fs-1 d-block mb-2"></i>
                                    Iniciar Sesión
                                </h3>
                                <p className="text-muted small mb-0">Ingresa tus credenciales para continuar</p>
                            </div>
                        </div>
                        <div className="modal-body px-4 py-3">
                            <form onSubmit={onSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="username" className="form-label fw-medium">
                                        <i className="bi bi-person-fill me-2 text-primary"></i>
                                        Usuario
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0">
                                            <i className="bi bi-person text-muted"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control border-start-0 ps-0"
                                            id="username"
                                            name="username"
                                            value={username}
                                            onChange={onInputChange}
                                            placeholder="Ingresa tu usuario"
                                            autoComplete="username"
                                        />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div className="mb-4">
                                    <label htmlFor="password" className="form-label fw-medium">
                                        <i className="bi bi-lock-fill me-2 text-primary"></i>
                                        Contraseña
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0">
                                            <i className="bi bi-lock text-muted"></i>
                                        </span>
                                        <input
                                            type="password"
                                            className="form-control border-start-0 ps-0"
                                            id="password"
                                            name="password"
                                            value={password}
                                            onChange={onInputChange}
                                            placeholder="Ingresa tu contraseña"
                                            autoComplete="current-password"
                                        />
                                    </div>
                                </div>
                                {/* Login Button */}
                                <div className="d-grid mb-3">
                                    <button type="submit" className="btn btn-primary btn-lg py-2 fw-medium">
                                        <i className="bi bi-box-arrow-in-right me-2"></i>
                                        Iniciar Sesión
                                    </button>
                                </div>

                                {/* Divider */}
                                <div className="position-relative mb-3">
                                    <hr className="text-muted"/>
                                    <span
                                        className="position-absolute top-50 start-50 translate-middle bg-white px-3 text-muted small">
                                        O
                                    </span>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer border-0 pt-0 justify-content-center">
                            <p className="text-muted small mb-0">
                                ¿No tienes cuenta?
                                <a href="#" className="text-decoration-none fw-medium ms-1">
                                    Regístrate aquí
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
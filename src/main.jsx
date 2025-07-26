import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import {UserApp} from "./UserApp.jsx";
import {BrowserRouter} from "react-router-dom";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <UserApp/>
        </BrowserRouter>
    </StrictMode>,
)

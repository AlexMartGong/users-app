import axios from "axios";

export const loginValidation = async ({username, password}) => {
    try {
        return await axios.post('http://localhost:8080/login', {username, password})
    } catch (error) {
        console.error("Error in loginValidation:", error);
        return {
            theError: error,
        };
    }
}
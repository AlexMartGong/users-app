import usersApi from "../apis/usersApi.js";

export const findAllUsers = async () => {
    try {
        return await usersApi.get('');
    } catch (error) {
        throw new Error(`Failed to fetch users: ${error.message}`);
    }
}

export const findAllUserPages = async (page = 0, size = 5, sortBy = 'id', sortDir = 'asc') => {
    try {
        return await usersApi.get('', {
            params: {
                page,
                size,
                sortBy,
                sortDir,
            }
        });
    } catch (error) {
        throw new Error(`Failed to fetch user pages: ${error.message}`);
    }
}

export const findUserById = async (id) => {
    try {
        return await usersApi.get(`/${id}`);
    } catch (error) {
        throw new Error(`Failed to fetch user ${id}: ${error.message}`);
    }
}

export const addUser = async ({username, email, password, admin}) => {
    try {
        return await usersApi.post('', {
            username,
            email,
            password,
            admin,
        });
    } catch (error) {
        throw new Error(`Failed to add user: ${error.message}`);
    }
}

export const editUser = async ({id, username, email, admin}) => {
    try {
        return await usersApi.put(`/${id}`, {
            username,
            email,
            admin,
        });
    } catch (error) {
        throw new Error(`Failed to edit user ${id}: ${error.message}`);
    }
}

export const removeUser = async (id) => {
    try {
        return await usersApi.delete(`/${id}`);
    } catch (error) {
        throw new Error(`Failed to remove user ${id}: ${error.message}`);
    }
}
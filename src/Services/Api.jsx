import axios from "axios";

const api = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com'
}

)

//get method

export const fetchUsers = () => api.get('/users');

//delete method
export const deleteUser = (id) => api.delete(`/users/${id}`);

//post method
export const addUser = (post) => api.post('/users', post);

// put method
export const updateUser = (id, Post) => api.put(`/users/${id}`, Post);
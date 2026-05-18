import { apiClient } from "./api.client.js";

export const getUsers=()=>

    apiClient({
        url:"/users",
        method:"GET"
    });

export const getUserById =(id)=>
    apiClient({
        url:`/users/${id}`,
        method:"GET"
    });

export const creaetuser=(data)=>
    apiClient({
        url:"/users",
        method:"POST",
        data
    });

export const deleteUser= (id)=>
    apiClient({
        url:`/users/${id}`,
        method:"DELETE"
    });





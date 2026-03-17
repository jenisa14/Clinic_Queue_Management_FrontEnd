import { api } from "./api"

export const loginService = async (data) => {

    const response = await api.post('/auth/login', data);

    if(!response.data.error){

        localStorage.setItem("token", response.data.data.token); 
        

        const payload = JSON.parse(atob(response.data.data.token.split(".")[1]));

        localStorage.setItem("user", JSON.stringify(payload));
    }

    return response.data;
};

export const logoutService = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

export const getUserData = () => {

    return JSON.parse(localStorage.getItem("user"));
};

export const getToken = () => {

    return localStorage.getItem("token");
};
import axios from "axios"; //axios is used to make http requests to backend api

//creates a axios instance with a base url
const api = axios.create({
    baseURL: "http://localhost:4000/api",
    withCredentials: true,
});

//interceptor to add the token to the request headers before sending the request to backend
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers){
        config.headers.Authorization = `Bearer ${token}`; //add the token to verif user's identity
    }
    return config;
})

export default api; //exporting so that we can use it in other files
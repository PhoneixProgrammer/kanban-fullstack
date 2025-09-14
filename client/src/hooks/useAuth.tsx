import { useState} from "react"; // this is react hook;useState allows us to store and manage  component state;
import api from "../lib/api.ts";
import {useNavigate} from "react-router-dom";//useNaviagte hook from react-router
//useNaviagte allows us to programaticaaly redirect the user to another route,like after login or lougout.

export const useAuth = () => { //declaring a custom hook  named "useAuth" which handles authentication logic and provides functions and state to components
    const [user, setUser] = useState(() => {
  const token = localStorage.getItem('token');
  return token ? { id: 1, email: 'b.vasavi96@gmail.com' } : null;
});

    const navigate = useNavigate();

    const login = async (email: string,password:string)=>{ //declaring an asynchronous function which takes email and password; this function will be called when the user submits  the login form
        const {data } = await api.post('/auth/login',{email,password});
        localStorage.setItem('token',data.token);
        setUser(data.user);
        navigate('/dashboard');
    };

    const logout =() =>{
        localStorage.removeItem('token');
        setUser(null);
        navigate('/login')
    }

    return { user,login,logout};
    
}
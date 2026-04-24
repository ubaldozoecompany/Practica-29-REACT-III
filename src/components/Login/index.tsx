import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

type FormState = {
    username: string;
    password: string;
}

const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState<FormState>({
        username: '',
        password: '',
    });

    const [error, setError] = useState<string | null>(null);
    const USERMANE:string ='Admin';
    const PASSWORD:string = 'Admin';
    
    const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        const {username, password} = form;
        if (username === USERMANE && password === PASSWORD){
            
            navigate('/albums'); 

        }else  {
           setError("El usuario o contraseña es invalido")
        }
    };
    
    const handleInputChange =(e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
            setForm(prev => ({...prev,[name]: value}))
        }; 

    return (
        <section>
            <h1>Login Practica 29 </h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>USER</label>
                    <input 
                        type="text" 
                        name="username" 
                        value={form.username} 
                        onChange={(e) => handleInputChange(e)}
                    />
                </div>
                <div>
                    <label>PASSWORD</label>
                    <input 
                        type="password" 
                        name="password"
                        value={form.password}
                        onChange={(e) => handleInputChange(e)}
                    />
                </div>
                <button type="submit">Login</button>
            </form>
            {error && <p>{error}</p>}
        </section>
    )
}
export default Login;
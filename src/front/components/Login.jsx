import { useEffect, useState } from "react"
import userServices from "../services/userServices";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useNavigate } from 'react-router-dom';


const Login = () => {
    const navigate = useNavigate();
    const { store, dispatch } = useGlobalReducer()
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })


    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            navigate('/private'); // redirige si ya está logueado
        }
    }, [navigate]);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = e => {
        e.preventDefault();
        userServices.login(formData).then(data => {
            if (data.success) {
                localStorage.setItem('token', data.token)
                dispatch({ type: "user_logged_in" })
                navigate('/private');
            }
        })
    }


    return (
        <div className="d-flex justify-content-center my-5">

            <form onSubmit={handleSubmit}>
                <h2 className="d-flex justify-content-center">IDENTIFICATE!!!!!</h2>
                <input type="text" value={formData.email} name="email" onChange={handleChange} className="mx-4" placeholder="Email"/>
                <input type="password" value={formData.password} name="password" onChange={handleChange} placeholder="Contraseña"/>
                <input type="submit" className="mx-2 bg-primary-subtle"/>
            </form>
        </div>
    )
}


export default Login
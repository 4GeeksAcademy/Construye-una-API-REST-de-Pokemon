import { useEffect, useState } from "react"
import userServices from "../services/userServices"
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            navigate('/private'); // redirige si ya está logueado
        }
    }, [navigate])
    const handleChange = e => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = e => {
        e.preventDefault();
        userServices.register(formData).then(data => console.log(data))
        navigate('/login');
    }

    return (
        <div className="d-flex justify-content-center my-5">
            <form onSubmit={handleSubmit}>
                <h2 className="d-flex justify-content-center">PRESENTATE!!!!!</h2>
                <input type="text" value={formData.email} name="email" onChange={handleChange} className="mx-4" placeholder="Email" />
                <input type="password" value={formData.password} name="password" onChange={handleChange} placeholder="Contraseña" />
                <input type="submit" className="mx-2 bg-success" />
            </form>
        </div>
    )
}


export default Register
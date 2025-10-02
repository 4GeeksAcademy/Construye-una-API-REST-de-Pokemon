import { useEffect } from "react"
import userServices from "../services/userServices"
import { useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"

const Private = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate()
    useEffect(() => {
        userServices.private().then(data => {

            if (!data) navigate('/login')
            dispatch({
                type: "save_user",
                payload: data.data
            })
        })
    }, [])

    const handleLogout = () => {
        dispatch({ type: "user_logged_out" })
        navigate('/')
    }

    return (
        <div className="d-flex justify-content-center my-5">
            <div>
                <div className="d-flex justify-content-center">
                    <h1 className="marg">Welcome!!!! </h1>
                    <img src="https://static.wikia.nocookie.net/gensin-impact/images/b/b5/Icon_Emoji_Paimon%27s_Paintings_07_Kaedehara_Kazuha_1.png/revision/latest?cb=20220101201357" alt="kazuha" />
                </div>
                <h2 className="my-3">user with the email {store.user?.email}</h2>
                <button onClick={handleLogout} className="bg-danger">log out</button>
            </div>
        </div>


    )

}

export default Private
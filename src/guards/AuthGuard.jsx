import { useEffect } from "react";
import { useNavigate } from "react-router";

const AuthGuard = ({children})=>{
    const navigate = useNavigate();

    useEffect(()=>{
        const token = localStorage.getItem("token");

        if(!token){
            navigate("/auth/login");
        }
    }, [])
    return <>{children}</>
}

export default AuthGuard;
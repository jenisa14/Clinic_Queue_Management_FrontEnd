import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

function Dashboard(){

    const { user } = useAuth();


    return(
        <>
            <h1>Welcome Home - {user?.data?.name}</h1>
        </>
    );
}

export default Dashboard;
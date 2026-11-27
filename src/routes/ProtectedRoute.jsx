import { Navigate } from "react-router";

//this protect routing uses in authenticating system
const ProtectedRoute = ({children}) => {

    let isAdmin = false;

    if(!isAdmin){
        console.log("I am running")
        alert("You cann't acces because you are not a admin...")
       return <Navigate to={"/"} />
    }


  return children
}

export default ProtectedRoute
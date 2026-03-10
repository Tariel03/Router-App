import {useState} from "react";
import {Navigate} from "react-router-dom";

export default function About(){

    const[user,setUser]= useState("mario");

    if(!user){
        return (
            <Navigate to={`/`}></Navigate>
        )
    }
    return (
        <div className="about">
            <h2>
                About page
            </h2>
            <p>Lorem ipsum dolor sit amet,
                consectetur adipisicing elit. Adipisci cum debitis,
                deleniti deserunt, dolor dolorum ducimus ea eaque eveniet
                explicabo fuga ipsam iste nam neque nesciunt odio, repellendus sequi tempora!</p>
            <button onClick={() => setUser(null)}>
                Logout
            </button>
        </div>
    )
}
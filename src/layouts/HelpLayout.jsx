import {NavLink, Outlet} from "react-router-dom";

export default function HelpLayout(){
    return (
        <div className="help-layout">
            <header >
                <nav>
                    <h1>Additional help</h1>
                    <NavLink to="faq">FAQ</NavLink>
                    <NavLink to="contact">Contact</NavLink>

                </nav>
            </header>
            <h2>Help page</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum, voluptas.</p>
            <Outlet />

        </div>
    )
}
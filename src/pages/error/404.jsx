import {Link} from "react-router";

export default function Error404(){
    return(
        <div>
            <h1>404!!!</h1>
            <h3>Not found!</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A consequatur culpa cupiditate debitis, enim ex mollitia, nobis non numquam obcaecati officia perspiciatis placeat quia ratione recusandae repellendus totam voluptatibus. Optio!</p>
            <p>Go to the <Link to='/'>Home</Link></p>
        </div>
    )
}
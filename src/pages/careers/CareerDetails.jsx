import {useLoaderData, useParams} from "react-router";

export default function CareerDetails() {
    const {id} = useParams();
    const career = useLoaderData();
    return(
        <div className="career-details">
            <h2>Career details for {career.title}</h2>
            <p>Starting salary :{ career.salary}</p>
            <p>Location : {career.location}</p>
            <div className="details">
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Ab aperiam corporis cum delectus doloremque dolores excepturi
                    fuga fugiat impedit ipsa ipsam molestiae nobis odit placeat quidem,
                    sit tenetur voluptatem voluptatum!</p>
            </div>
        </div>
    );
}

export const careerDetailsLoader = async ({params}) => {
    const {id} = params;
    const res = await fetch("http://localhost:4000/careers/" + id)
    if(!res.ok){
        throw new Error("Could not find the career "+res.statusText)
    }
    return res.json()
}
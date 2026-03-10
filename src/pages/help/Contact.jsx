import {Form, useActionData} from "react-router-dom";
import {redirect} from "react-router";

export default function Contact() {
    const data = useActionData()
    return (
        <div className="contact">
        <h3>Contact us</h3>
            <Form method="post" action = "/help/contact">
                <label>
                    <span>Your email:</span>
                    <input type = "email" name = "email" required={true} />
                </label>
                <label>
                    <span>Your message:</span>
                    <textarea name = "message" required={true} />
                </label>
                <button type="submit">Submit</button>
                {data && data.error && <p>{data.error}</p>}
            </Form>
        </div>
    )
}

export const contactAction = async ({request}) => {

    const data = await request.formData();
    const submission = {
        email: data.get('email'),
        message: data.get('message')
    };

    console.log(submission);
    //send post request
    if(submission.message.length < 3){
        return {error: "Message must be over 3 characters long"};
    }
    return redirect(`/help`);
}
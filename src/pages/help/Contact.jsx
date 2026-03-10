import {Form} from "react-router-dom";

export default function Contact() {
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
                    <textarea name = "messsage" required={true} />
                </label>
                <button type="submit">Submit</button>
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

}
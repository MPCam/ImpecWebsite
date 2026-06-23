import { useState } from "react";
import "./ContactForm.css";

export default function ContactForm() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: ""
    });

    function handleSubmit(e) {
        e.preventDefault();
        document.querySelector(".contact-form-container").className = "dom-body"
        document.querySelector(".dom-body").innerText = "Form Submitted! Thank you and we will be in touch shortly"

            setForm({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                message: ""
            });

    }

    return (
        <div className="contact-form-container">
            <form onSubmit={handleSubmit}>
                <label>
                    First name:
                    <input alt="Input first name" type="text" value={form.firstName}
                    onChange={(e)=>setForm({...form, firstName: e.target.value})}/>
                </label>
                <br/>
                <label>
                    Last name:
                    <input alt="Input last name" type="text" value={form.lastName}
                    onChange={(e)=>setForm({...form, lastName: e.target.value})}/>
                </label>
                <br/>
                <label>
                    Email:
                    <input alt="Input email address" type="email" value={form.email}
                    onChange={(e)=>setForm({...form, email: e.target.value})}/>
                </label>
                <br/>
                <label>
                    Phone:
                    <input alt="Input phone number" type="text" value={form.phone}
                    onChange={(e)=>setForm({...form, phone: e.target.value})}/>
                </label>
                <br/>
                <label>
                    Please provide a brief description:
                </label>
                <textarea rows={20} cols={50} value={form.message}
                    onChange={(e)=>setForm({...form, message: e.target.value})}/>
            </form>
            <button onClick={handleSubmit}>Send</button>
        </div>
    )
}
import { useState } from "react";
import axios from "axios";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("https://ved-tech-task-3.onrender.com/api/contact", form);
        alert("Form Submitted");
    };

    return (
        <form onSubmit={handleSubmit} className="form-container" >
            <input placeholder="Name"
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <br /><br />

            <input placeholder="Email"
                onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <br /><br />

            <textarea placeholder="Message"
                onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <br /><br />

            <button type="submit">Send</button>
        </form>
    );
}
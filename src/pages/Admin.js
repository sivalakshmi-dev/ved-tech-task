import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/api/contact")
            .then(res => setData(res.data));
    }, []);

    return (
        <div className="container">
            <h2 style={{ textAlign: "center" }}>Submitted Data</h2>

            {data.filter(item => item.name).map((item, i) => (
                <div key={i} className="card">
                    <p>Name: {item.name}</p>
                    <p>Email: {item.email}</p>
                    <p>Message: {item.message}</p>
                </div>
            ))}
        </div>
    );
}
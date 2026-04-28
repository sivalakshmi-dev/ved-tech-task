import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5")
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="container">
            <h1>Business Website</h1>

            <h3>Public API Data:</h3>
            {data.map((item) => (
                <div key={item.id} className="card">
                    <p><b>{item.title}</b></p>
                    <p>{item.body}</p>
                </div>
            ))}
        </div>
    );
}
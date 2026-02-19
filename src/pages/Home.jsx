import { useNavigate } from "react-router-dom"

export default function Home() {
    const navigate = useNavigate();

    function handleClick() {
        navigate({
            pathname: "/data"
        })
    }

    return (
        <div>
            <h1>Home</h1>
            <p>Welcome Home</p>
            <button onClick={handleClick}>Go to data page</button>
        </div>
    )
}
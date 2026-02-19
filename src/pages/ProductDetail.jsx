import { useParams } from "react-router-dom"

export default function ProductDetail() {
    const params = useParams();

    return (
        <div>
            <h1>Product Detail {params.id}</h1>
            <p>Welcome ProductDetail</p>
        </div>
    )
}
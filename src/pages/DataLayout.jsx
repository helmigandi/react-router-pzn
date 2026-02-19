import { NavLink, Outlet, useLocation } from "react-router-dom";

export default function DataLayout() {
    const location = useLocation();

    return(
        <>
            <div>
                <h1>This is Header</h1>
            </div>
            <div>
                <ul>
                    <li><NavLink to="/data/sellers">Seller</NavLink></li>
                    <li><NavLink to="/data/customers">Customer</NavLink></li>
                    <li><NavLink to={{
                        pathname: "/data/products",
                        search: "?category=shoes",
                        hash: "#top"
                    }}>Product</NavLink></li>
                </ul>
            </div>
            <div>
                <Outlet/>
            </div>
            <div>
                <p>This is Footer</p>
                <p>Current location: {location.pathname}{location.search}{location.hash}</p>
            </div>
        </>
    )
}
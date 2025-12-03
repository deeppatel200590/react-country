import { NavLink } from "react-router-dom"

export const Headers = () => {
    return(
        <>
        <div className="container colors">
            <div className="grid navbar-grid">
                <div className="Logo">
                    <NavLink to="/">
                    <h1>WorldAtlas</h1>
                    </NavLink>
                </div>
                <nav>
                    <ul>
                        <li>
                            <NavLink to="/">Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/about">about</NavLink>
                        </li>
                        <li>
                            <NavLink to="/country">Country</NavLink>
                        </li>
                        <li>
                            <NavLink to="/Contact">Contact</NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
        </>
    )
}
import { NavLink, useRouteError } from "react-router-dom"

export const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
    return(
        <>
        <h1>Oops! Something went wrong</h1>
        <p>{error.status} - {error.statusText || error.message}</p>
        {error && <p>{error.data}</p>}
        <NavLink to="/"><button>Go to Home Page</button></NavLink>
        </>
    )
}
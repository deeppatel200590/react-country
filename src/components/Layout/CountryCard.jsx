import { NavLink } from "react-router-dom";

export const CountryCard = ({countries}) => {
    const{flags,name,population,region,capital}=countries;
    return(
        <li className="country-card card-country">
            <div className="container-card bg-white-box">
                <img src={flags.svg}/>

                <div className="countryInfo">
                    <p className="card-title">{name.common.length > 10 ? name.common.slice(0, 10) + "..." : name.common}</p>
                    <p>
                        <span className="card-description">Population:</span>
                        {population.toLocaleString()}
                    </p>
                    <p>
                        <span className="card-description">Region:</span>{region}
                    </p>
                    <p>
                        <span className="card-description">Capital:</span>{capital}
                    </p>
                    
                <NavLink to={`/country/${name.common}`}>
                <button>Read More</button>
                </NavLink>
                </div>
            </div>
        </li>
    )
}
import {NavLink, useParams} from 'react-router-dom';
import { useEffect, useTransition,useState } from "react";
import { getCountryByName } from "../../api/postApi.jsx";
import { CountryCard } from "./CountryCard.jsx";
import {Loader} from "../UI/Loader.jsx"
import '../../index.css'

export const CountryDetails = () => {
    const params = useParams();

     const [isPending, startTransition] = useTransition();
        const [country, setCountry] = useState();
    
        useEffect(()=>{
            startTransition(async ()=>{
                const res= await getCountryByName(params.id);
                console.log(res.data);
                setCountry(res.data[0]);
            });
        },[])
    
        if(isPending){
            return <h1><Loader /></h1>
        }
    
        return(
            <section className='card country-details-card container'>
                <div className='container-card bg-white-box'>


{   country && (

                    <div className='country-image grid grid-two-cols'>
                        <img src={country.flags.svg} className='flag'/>
                        <div className='country-content'>
                            <p className='card-title'>{country.name.common}</p>

                            <div className='infoContainer'>
                                <p>
                                    <span className='card-description'>Native Name:</span>
                                    {Object.keys(country.name.nativeName).map((key) => {
                                        return country.name.nativeName[key].common;
                                    }).join(", ")}
                                </p>
                                <p>
                                    <span className='card-description'>Population:</span>
                                    {country.population.toLocaleString()}
                                </p>
                                <p>
                                    <span className='card-description'>Region:</span>{country.region}
                                </p>
                                <p>
                                    <span className='card-description'>Sub Region:</span>{country.subregion}
                                </p>
                                <p>
                                    <span className='card-description'>Capital:</span>{country.capital}
                                </p>
                                <p>
                                    <span className='card-description'>Top Level Domain:</span>{country.tld}
                                </p>
                                <p>
                                    <span className='card-description'>Currencies:</span>{Object.keys(country.currencies).map((key) => {
                                        return country.currencies[key].name;
                                    }).join(", ")}
                                </p>
                                <p>
                                    <span className='card-description'>Languages:</span>{Object.keys(country.languages).map((key) => {
                                        return country.languages[key];
                                    }).join(", ")}
                                </p>
                            </div>
                        </div>
                    </div>
                    )}
                    <div className='country-card-backBtn'>
                        <NavLink to='/country' className="backBtn">
                            <button>Go Back</button>
                        </NavLink>
                    </div>
                </div>
            </section>
        );
}
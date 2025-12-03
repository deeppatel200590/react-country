import { useEffect, useTransition,useState } from "react";
import { getCountriesData } from "../api/postApi.jsx";
import { CountryCard } from "../components/Layout/CountryCard.jsx";
import {Loader} from "../components/UI/Loader.jsx"
import { SearchFilter } from "../components/UI/SearchFilter.jsx";
import '../index.css'


export const Country = () => {

    const [isPending, startTransition] = useTransition();
    const [countries, setCountries] = useState([]);

    const [search,setSearch]=useState("");
    const [filter,setFilter]=useState("all");

    useEffect(()=>{
        startTransition(async ()=>{
            const res= await getCountriesData();
            console.log(res.data);
            setCountries(res.data);
        });
    },[])

    if(isPending){
        return <h1><Loader /></h1>
    }

    console.log(search);

    //Function to search country by name
    const searchCountry=(country)=>{
       if(search){
        return country.name.common.toLowerCase().includes(search.toLowerCase());
       } return country;
    }

    //here is the main logic
    const filteredCountries=countries.filter((country)=> searchCountry(country,search,filter) && (filter==="all" ? country.region : country.region===filter) );

    return(
        <section className="country-section">

            <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} countries={countries} setCountries={setCountries}/>

            <ul className="grid grid-four-cols margin-countries">
                {
                    filteredCountries.map((country, index)=>{
                        return <CountryCard countries={country} key={index}/>
                    })
                }
            </ul>
        </section>
    );
};
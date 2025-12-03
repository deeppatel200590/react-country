import axios from 'axios';

const api = axios.create({
    baseURL: 'https://restcountries.com/v3.1',
});

export const getCountriesData = ()=> {
    return api.get('/all?fields=name,flags,population,region,capital');
}

// Fetch data for a specific country by name
export const getCountryByName = (name) => {
    return api.get(`/name/${name}?fullText=true&fields=name,flags,population,region,capital,borders,languages,subregion,currencies`);
}
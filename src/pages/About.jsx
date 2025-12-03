import countryfacts from '../api/countryData.json';

export const About = () => {
    return(
        <>
        <section className="section-about container-for-about">
        <h2 className="container-title">Here are some interesting facts about countries</h2>

        <div className="gradient-cards">

{
    countryfacts.map((country)=>{

        // if we dont want to write like country.name or country.capital again and again then we use destructuring
        // const { name, capital, population, interestingFact } = country;
        // now we can directly use name, capital, population, interestingFact instead of country.name etc.About

        return(
            <div className="card" key={country.id}>
                <div className="container-card bg-blue-box">
                    <p className="card-title">{country.name}</p>
                    <p>
                        <span className="card-description">Capital:</span>
                        {country.capital}
                    </p>
                    <p>
                        <span className="card-description">Population:</span>
                        {country.population}
                    </p>
                    <p>
                        <span className="card-description">Interesting Fact:</span>
                        {country.interestingFact}
                    </p>
                </div>
            </div>
        )
    })
}
        </div>
        </section>
        </>
    );
};
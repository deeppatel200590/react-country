export const SearchFilter = ({search,setSearch,filter,setFilter,countries,setCountries}) => {
    
    const sortCountries=(value)=>{
        const sortCountry = [...countries];
        if(value==="asc"){
            sortCountry.sort((a,b)=>{
                if(a.name.common < b.name.common) return -1;
                if(a.name.common > b.name.common) return 1;
                return 0;
            });
            setCountries(sortCountry);
        } else{
            sortCountry.sort((a,b)=>{
                if(a.name.common > b.name.common) return -1;
                if(a.name.common < b.name.common) return 1;
                return 0;
            });
            setCountries(sortCountry);
    }
}
    
    return(
        <>
        <section className="section-searchFilter container">
            <input type="text" placeholder="Search" value={search} onChange={(e)=>setSearch(e.target.value)}></input>
            
            <div>
                <button onClick={()=> sortCountries("asc")}>Asc</button>
            </div>

            <div>
                <button onClick={()=> sortCountries("des")}>Desc</button>
            </div>

            <div className="select-section">
                <select className="select-section" value={filter} onChange={(e)=>setFilter(e.target.value)}>
                    <option value="all">All</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                </select>
            </div>
        </section>
        </>
    )
}
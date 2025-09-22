import React, { useState } from 'react';
import './Country.css';

const Country = ({country, handleVisitedCountries, handleVisitedFlag}) => {

    const [visited, setvisited] = useState(false);

    
   const handlevisited = () => {
        setvisited(!visited);
        handleVisitedCountries(country);
   }

    return (
        <div className={`Country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name:{country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area >30000 ? "Big Country" : 'Small Country' }</p>
            <button onClick={handlevisited}>
                {visited ? 'Visited' : 'Not Visited'}</button>
                <button onClick={() => {handleVisitedFlag(country?.flags?.flags?.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;
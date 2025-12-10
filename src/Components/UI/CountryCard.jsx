import React from "react";
import { NavLink } from "react-router";

const CountryCard = ({ flags, name, population, region, capital }) => {
  return (
    <li className="country-card card">
      <div className="container-card bg-white-box">
        <img src={flags?.svg || flags?.png} alt={flags?.alt || name} />
        <div className="country-info">
          <p className="card-title">{name.common.length > 10 ? name.common.slice(0,10)+ "...": name.common}</p>
          <p>
            <span className="card-description">Population:
              {population.toLocaleString()}
            </span>
          </p>

          <p>
            <span className="card-description">Region:
              {region} 
            </span>
          </p>

             <p>
            <span className="card-description">Capital:
              {capital}
            </span>
          </p>
          <NavLink to={`/Country/${name.common}`}>
               <button>
              Read More
            </button>
          </NavLink>
     
        </div>
      </div>
    </li>
  );
};

export default CountryCard;

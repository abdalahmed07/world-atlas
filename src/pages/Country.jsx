import React, { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../Api/postApi";
import Loader from "../Components/UI/Loader";
import CountryCard from "../Components/UI/CountryCard";
import SearchFilter from "../Components/UI/SearchFilter.jsx";

const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    startTransition(() => {
      getCountryData().then((res) => {
        setCountries(res.data);
      });
    });
  }, []);

  if (isPending) return <Loader />;

  const searchCountry = (country) => {
    if (!search) return true;
    return country.name.common.toLowerCase().includes(search.toLowerCase());
  };

  const filterRegion = (country) => {
    if (filter === "all") return true;
    return country.region === filter;
  };

  const filteredCountries = countries.filter(searchCountry).filter(filterRegion);

  return (
    <section className="country-section">
      <SearchFilter
       search={search}
  setSearch={setSearch}
  filter={filter}
  setFilter={setFilter}
  countries={countries}
  setCountries={setCountries}
      />

      <ul className="grid grid-four-cols">
        {filteredCountries.map((country) => (
          <CountryCard {...country} key={country.name.common} />
        ))}
      </ul>
    </section>
  );
};

export default Country;

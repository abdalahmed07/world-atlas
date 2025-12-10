import axios from "axios"

const api = axios.create({
    baseURL: "https://restcountries.com/v3.1",

});

//Get Method
export const getCountryData = () => {
    return api.get("/all?fields=name,population,region,capital,flags")
}
//Get Method for indivisual name
export const getCountryIndData = (name) => {
    return api.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags
`)
}
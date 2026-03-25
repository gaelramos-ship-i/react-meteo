import { useState } from "react";
import { useMeteo } from "../hooks/useMeteo";
import '../styles/search.scss'

export default function Weather(){
    const [city, setCity] = useState("")
    const [searchCity, setSearchCity] = useState("")
    const { weather, loading, error } = useMeteo(searchCity)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSearchCity(city)
    }

    return (
        <div className="container">
            <h1>Consulter la météo</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Entrez une ville"
                />
                <button type="submit">Rechercher</button>
            </form>

            {loading && <p className="loading">Chargement...</p>}
            {error && <p className="error">Erreur : {error}</p>}
            {weather?.current_weather && (
                <div className="weather-result">
                    <p>Température : {weather.current_weather.temperature}°C</p>
                    <p>Vitesse du vent : {weather.current_weather.windspeed}°C</p>
                </div>
            )}
        </div>
    )
}
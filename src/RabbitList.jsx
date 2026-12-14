import { useEffect, useState } from "react"
import Rabbit from "./Rabbit"
import { Link, Outlet } from "react-router-dom"

// Denna sida är en lista med kaniner, visas om man på startsidan valt att man är ett hem som söker en kanin

// Hämtar in api-nyckeln från env-filen
const apiKey = import.meta.env.VITE_RABBITS_API_KEY

// Funktion som hämtar listan med kaniner från api
function RabbitList() {
  // use-state som håller koll på kaninlistan
  const [rabbits, setRabbits] = useState([])

  useEffect(() => {
    // Här sker själva hämtningen från api
    async function fetchKaniner() {
      // varialbel för anropet
      const url = `https://acke-rabbit-api.netlify.app/api/rabbits?access_key=${apiKey}`

      // hämtar data från api
      const response = await fetch(url)

      // gör om det hämtade datat till läsbart json-format
      const jsonData = await response.json()

      // anropar setRabbits i use-state för att sätta listan till det hämtade
      setRabbits(jsonData.data)
    }

    fetchKaniner()
  }, [])

  return (
    <>
      <div className="link__container">
        <Link className="linkToStartPage" to={"/"}>
          Tillbaka till startsidan
        </Link>
      </div>

      <h2>Kaniner som söker hem</h2>

      <div className="rabbitList__list">
        {rabbits.map((rabbit) => (
          <Rabbit key={rabbit.id} rabbit={rabbit} />
        ))}
      </div>
    </>
  )
}

export default RabbitList

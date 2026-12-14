import { useEffect, useState } from "react"
import Home from "./Home"
import { Link } from "react-router-dom"

const apiKey = import.meta.env.VITE_HOMES_API_KEY

function HomeList() {
  const [homes, setHomes] = useState([])

  useEffect(() => {
    console.log("Hem hem hej hopp")

    async function fetchHomes() {
      const url = `https://acke-homes-api.netlify.app/api/homes?access_key=${apiKey}`

      const response = await fetch(url)
      console.log(response)
      const jsonData = await response.json()

      console.log(jsonData)

      setHomes(jsonData.data)
    }

    fetchHomes()
  }, [])
  return (
    <>
      <div className="link__container">
        <Link className="linkToStartPage" to={"/"}>
          Tillbaka till startsidan
        </Link>
      </div>
      <h2>Hem som söker kanin</h2>

      <div className="homeList__list">
        {homes.map((home) => (
          <Home key={home.id} home={home} />
        ))}
      </div>
    </>
  )
}

export default HomeList

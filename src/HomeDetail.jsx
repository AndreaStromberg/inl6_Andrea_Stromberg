import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

const apiKey = import.meta.env.VITE_HOMES_API_KEY

const HomeDetail = () => {
  // Usestate som håller reda på aktuellt hem, Defaultvärde är ett tomt objekt
  const [home, setHome] = useState(null)

  // params för att kunna veta vilket id hemmet har
  const params = useParams()

  const homeId = params.id

  useEffect(() => {
    // Funktion som hämtar data för ett specifikt hem
    async function fetchHemTillKanin() {
      const url =
        `https://acke-homes-api.netlify.app/api/homes/${homeId}?access_key=${apiKey}`.log(
          url,
        )

      const response = await fetch(url)
      const jsonData = await response.json()

      setHome(jsonData)
    }

    fetchHemTillKanin()
  }, [homeId])

  // Om det inte finns ett hem visas Laddar...
  if (!home) {
    return <p>Laddar...</p>
  }
  return (
    <>
      <div className="link__container">
        <Link to={"/homes"}>Tillbaka till alla hem</Link>
      </div>

      <h2>{home.familyName}</h2>

      <figure>{<img src={home.image} alt="" />}</figure>

      <div className="home__info">
        <div className="home__info-item">
          <h3>Ort</h3>
          <span>{home.address.city}</span>
        </div>
        <div className="home__info-item">
          <h3>Storlek på gräsmatta</h3>
          <span>{home.lawn == "none" ? "Ingen gräsmatta" : home.lawn}</span>
        </div>
        <div className="home__info-item">
          <h3>Antal kaniner i hemmet</h3>
          <span>{home.rabbitCount}</span>
        </div>
        <div className="home__info-item">
          <h3>Antal andra djur i hemmet</h3>
          <span>{home.petCount}</span>
        </div>
        <div className="home__info-item">
          <h3>Antal människor i hemmet</h3>
          <span>{home.memberCount}</span>
        </div>
      </div>
    </>
  )
}

export default HomeDetail

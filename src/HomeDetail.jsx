import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

// Detta är en detaljsida för ett hem. Visas om man klickat på ett hem i homelist.

const apiKey = import.meta.env.VITE_HOMES_API_KEY

const HomeDetail = () => {
  // Usestate som håller reda på aktuellt hem, Defaultvärde är null
  const [home, setHome] = useState(null)

  // params för att kunna veta vilket id hemmet har
  const params = useParams()

  const homeId = params.id

  // useeffekt som körs när homeId är nytt
  useEffect(() => {
    // Funktion som hämtar data för ett specifikt hem
    async function fetchHemTillKanin() {
      const url = `https://acke-homes-api.netlify.app/api/homes/${homeId}?access_key=${apiKey}`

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

      <h2 className="home__name">{home.familyName}</h2>

      <figure>{<img src={home.image} alt="" />}</figure>

      <div className="home__info">
        <div className="home__info-item">
          <h3>Ort</h3>
          <span>{home.address.city}</span>
        </div>
        <div className="home__info-item">
          <h3>Gräsmatta</h3>
          <span>{home.lawn == "none" ? "Ingen gräsmatta" : home.lawn}</span>
        </div>
        <div className="home__info-item">
          <h3>Kaniner</h3>
          <span>{home.rabbitCount} st</span>
        </div>
        <div className="home__info-item">
          <h3>Andra djur</h3>
          <span>{home.petCount} st</span>
        </div>
        <div className="home__info-item">
          <h3>Människor</h3>
          <span>{home.memberCount} st</span>
        </div>
      </div>
    </>
  )
}

export default HomeDetail

import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

// Detta är en detaljsida för en kanin. Visas när man har klickat på en kanin i rabbit-list

// hämtar api-nyckel från env
const apiKey = import.meta.env.VITE_RABBITS_API_KEY

const RabbitDetail = () => {
  // Usestate som håller reda på aktuell kanin. Defaultvärdet är null
  const [rabbit, setRabbit] = useState(null)

  // params används här för att kunna veta vilket id en kanin har
  const params = useParams()

  const rabbitId = params.id

  // useeffekt som körs om rabbitId ändras
  useEffect(() => {
    // Funktion som hämtar data för en specifik kanin
    async function fetchLilleSkutt() {
      const url = `https://acke-rabbit-api.netlify.app/api/rabbits/${rabbitId}?access_key=${apiKey}`

      const response = await fetch(url)
      const jsonData = await response.json()

      setRabbit(jsonData)
    }

    fetchLilleSkutt()
  }, [rabbitId])

  // Om rabbit inte hämtats än visas Laddar...
  if (!rabbit) {
    return <p>Laddar...</p>
  }
  return (
    <>
      <div className="link__container">
        <Link to={"/rabbits"}>Tillbaka till alla kaniner</Link>
      </div>

      <h2 className="rabbit__name">{rabbit.name}</h2>

      <figure>{<img src={rabbit.image} alt="" />}</figure>

      <div className="rabbit__info">
        <div className="rabbit__info-item">
          <h3>Ras</h3>
          <span>{rabbit.species}</span>
        </div>

        <div className="rabbit__info-item">
          <h3>Ålder</h3>
          <span>{rabbit.age} år</span>
        </div>

        <div className="rabbit__info-item">
          <h3>Kön</h3>
          <span>{rabbit.gender == "male" ? "Hane" : "Hona"}</span>
        </div>

        <div className="rabbit__info-item">
          <h3>Vikt</h3>
          <span>{rabbit.weight} kg</span>
        </div>
      </div>
    </>
  )
}

export default RabbitDetail

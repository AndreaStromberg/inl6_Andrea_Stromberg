import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

const apiKey = import.meta.env.VITE_RABBITS_API_KEY

const RabbitDetail = () => {
  // Usestate som håller reda på aktuell kanin. Defaultvärdet är ett tomt objekt, {}
  const [rabbit, setRabbit] = useState({})

  const params = useParams()

  console.log("--> params", params)

  const rabbitId = params.id

  useEffect(() => {
    console.log("RabbitDetailsidan är här")

    // Funktion som hämtar data för en specifik kanin
    async function fetchLilleSkutt() {
      const url = `https://acke-rabbit-api.netlify.app/api/rabbits/${rabbitId}?access_key=${apiKey}`
      console.log(url)

      const response = await fetch(url)
      console.log(response)
      const jsonData = await response.json()
      console.log(jsonData)

      setRabbit(jsonData)
    }

    fetchLilleSkutt()
  }, [])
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

      {/* <h3>Öron</h3>
      <span>Vänster: {rabbit.ears.left == "down" ? "Neråt" : "Uppåt"}</span> */}

      {/* <div>
        "id": 1, "name": "Hoppy", "species": "Holland Lop", "age": 2, "color":
        "brown", "gender": "male", "weight": 1.8, "ears": "left": "down",
        "right": "down" "image":
        "https://acke-rabbit-api.netlify.app/api/rabbits/1/image?v=1795028850621"
      </div> */}
    </>
  )
}

export default RabbitDetail

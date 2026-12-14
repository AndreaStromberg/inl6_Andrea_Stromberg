import { useEffect, useState } from "react"
import Rabbit from "./Rabbit"
import { Link, Outlet } from "react-router-dom"

const apiKey = import.meta.env.VITE_RABBITS_API_KEY

function RabbitList() {
  const [rabbits, setRabbits] = useState([])

  useEffect(() => {
    console.log("hej hopp")

    async function fetchKaniner() {
      const url = `https://acke-rabbit-api.netlify.app/api/rabbits?access_key=${apiKey}`

      const response = await fetch(url)
      console.log(response)
      const jsonData = await response.json()
      console.log(jsonData)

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

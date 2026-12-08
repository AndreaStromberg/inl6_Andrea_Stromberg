import { useEffect, useState } from "react"

import "./App.css"
import RabbitList from "./RabbitList"
import HomeList from "./HomeList"

function App() {
  const [isRabbit, setIsRabbit] = useState(false)

  return (
    <>
      <h1>Välkommen till kaninsidan!</h1>
      <span className="sub-heading">Här matchas kaniner och hem</span>

      {/* Ruta för att välja vad man är för typ av användare */}
      <div className="userType">
        <span className="user-type__question">Vem är du?</span>

        <div className="userType__buttons">
          <button
            className="userType__button"
            onClick={() => setIsRabbit(true)}
          >
            En kanin som söker hem
          </button>
          <button
            className="userType__button"
            onClick={() => setIsRabbit(false)}
          >
            Ett hem som söker kanin
          </button>
        </div>

        {isRabbit === false ? "Jag är ett hem" : "Jag är en kanin"}
        {isRabbit === false ? <RabbitList /> : <HomeList />}
      </div>
    </>
  )
}

export default App

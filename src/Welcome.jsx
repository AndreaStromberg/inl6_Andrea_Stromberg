import { Fragment } from "react"
import { Link } from "react-router-dom"
import welcomeimage from "./assets/start-image.jpg"

const Welcome = () => {
  return (
    <Fragment>
      <h1 className="site-title">Matchning för kaniner och hem</h1>
      {/* <span className="sub-heading">Här matchas kaniner och hem</span> */}

      <figure className="start-image">
        <img src={welcomeimage} alt="" />
      </figure>

      {/* Ruta för att välja vad man är för typ av användare */}
      <div className="userType">
        <span className="userType__question">Vem är du?</span>

        <div className="userType__buttons">
          <Link className="userType__button" to="/homes">
            En kanin som söker hem
          </Link>
          <Link className="userType__button" to="/rabbits">
            Ett hem som söker kanin
          </Link>
        </div>
      </div>
    </Fragment>
  )
}

export default Welcome

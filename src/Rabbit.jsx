import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
// Detta är en komponent för en kanin. Hämtas in till kaninlistan
const Rabbit = ({ rabbit }) => {
  return (
    <>
      <Link className="rabbit__card" to={`/rabbits/${rabbit.id}`}>
        <figure>{<img src={rabbit.image} alt="" />}</figure>
        <span> {`${rabbit.name}, ${rabbit.age} år`}</span>
      </Link>
    </>
  )
}

export default Rabbit

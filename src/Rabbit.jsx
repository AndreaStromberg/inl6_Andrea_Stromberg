import { useEffect, useState } from "react"

const Rabbit = ({ rabbit }) => {
  return (
    <div>
      <figure>{<img src={rabbit.image} alt="" />}</figure>
      <span> {`${rabbit.name}, ${rabbit.age} år`}</span>
    </div>
  )
}

export default Rabbit

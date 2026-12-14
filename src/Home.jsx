import { Link } from "react-router-dom"
// Detta är en komponent som visar ett hem. Hämtas ut till homelist
const Home = ({ home }) => {
  return (
    <Link to={`/homes/${home.id}`}>
      <figure>
        <img src={home.image} alt="" />
      </figure>
      <span> {`${home.familyName}, ${home.address.city}`}</span>
    </Link>
  )
}

export default Home

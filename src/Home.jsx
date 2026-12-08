const Home = ({ home }) => {
  return (
    <div>
      <figure>
        <img src={home.image} alt="" />
      </figure>
      <span> {`${home.familyName}, ${home.address.city}`}</span>
    </div>
  )
}

export default Home

import Header from '../Components/Header'
import imgCars from '../assets/imgCars.jpg'

function Cars() {
  return (
    <div className="cars-content">
      <Header image={imgCars} />

          <h1 className="cars-title">Cars Page</h1>

    </div>
  );
}

export default Cars
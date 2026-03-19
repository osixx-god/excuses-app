import { useState } from "react";

function MyComponent() {
const [cars, setCars] = useState([]);
const [carMake, setCarMake] = useState("");
const [carModel, setCarModel] = useState("");
const [carYear, setCarYear] = useState(new Date().getFullYear());

function handleAddCar(event) {
    const newCar = {year: carYear,
                     make:carMake,
                    model: carModel};
    setCars(c => [...c, newCar]);
    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");



};
function handleRemoveCar(index) {
setCars(c => c.filter((_, i) => i !== index));
};
function handleYearChange(event) {
setCarYear(event.target.value)
};
function handleMakechange(event) {
setCarMake(event.target.value)
};
function handleModelChange(event) {
setCarModel(event.target.value)
};

    return(
        <div>
            <h1>
                List of Car Objects
            </h1>
            <ul>
                {cars.map((car, index) => 
                 <li key={index} onClick={() => handleRemoveCar(index)}>
                {car.year} {car.make} {car.model}
                </li>
                )}
            </ul>
            <input type="number" 
                    value={carYear}
                    onChange={handleYearChange}
            />
            <input type="text" 
                    value={carMake}  
                    placeholder="Enter car make"
                    onChange={handleMakechange}
                    />
            <input type="text" 
                    value={carModel} 
                    placeholder="Enter car model" 
                    onChange={handleModelChange}
                    />
            <button onClick={handleAddCar}>
                Add Car
            </button>
        </div>
    );

}
export default MyComponent;
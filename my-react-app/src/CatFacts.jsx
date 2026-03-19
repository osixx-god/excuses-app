import Axios from "axios";
import { useEffect, useState } from "react";

function CatFacts() {
  const [name, setName] = useState("");
  const [predictedAge, setPredictedAge] = useState(null);
  const fetchData = () => {
    Axios.get(`https://api.agify.io/?name=${name}`).then((res) => {
      setPredictedAge(res.data);
    });
  };

  return (
    <div>
      <input
        id="name"
        placeholder="ex. Chidera"
        type="text"
        onChange={(event) => {
          setName(event.target.value);
        }}
      />
      <button onClick={fetchData}>Predict Age</button>
      <h1>Name: {predictedAge?.name}</h1>
      <h1>Predicted Age: {predictedAge?.age} </h1> 
        <h1>count: {predictedAge?.count}</h1>
    </div>
  );
}
export default CatFacts;

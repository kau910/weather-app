import { useState } from "react";

function App() {
  const[city, setCity] = useState("");
  const[whether, setWhether] = useState(null);
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState("");

  async function whetherApp() {
    if(city === "") {
      setError("please enter the name");
      return;
    }
    try {
      setLoading(true);
      let response = await fetch(`https://api.agify.io/?name=${city}`);
      let data = await response.json();
      setWhether(data);
    }catch {
      setError("failed to fetch users");
    } finally {
      setLoading(false)
    }
  }
  return(
    <div>
       {loading && (
      <h2>Loading...</h2>
    )}
      <input type="text" placeholder="enter city" onChange={(e) => setCity(e.target.value)}></input>
      {whether && (
        <div>
        <h2>Name: {whether.name}</h2>
        <h2>predicted Age: {whether.age}</h2>
        <h2>Count: {whether.count}</h2>
        </div>
      )}
      <button onClick={whetherApp}>click me</button>
      <h2>{error}</h2>
    </div>
  )
}

export default App;
import react,{useState}from "react";
import"./App.css";
function App(){
  const [count,setCount]=useState(0);
return(
  <div className="container">
    <h2>counter Example using useState</h2>
    <p>you clicked{count}times</p>
    <button onClick={()=> setCount(count+1)}></button>
  </div>
);
}
export default App;
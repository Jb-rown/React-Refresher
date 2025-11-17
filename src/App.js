
import Navbar from './Navbar';
import Home from './Home';

function App() {
  const title = "Welcome to React App";
  const visits = 50;
  const link = "https://www.google.com";
  return (
    <div className="App">
      <Navbar />
        <div className="content"></div>
        <Home />
        <h1>{title}</h1>
        <p>Your number of visits is: {visits} times</p>
        <p>{10 / 2}</p>
        <p> {"hello Coder"}</p>
        <p> { [1,2,3,4,5,6]}</p>
        <p> {Math.random() * 100}</p>
        <a href={link} target="_blank" rel="noreferrer">google</a>
    </div>
  );
}

 export default App;

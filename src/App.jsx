import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";

export default function App() {
  return (
    <>
      <Header />
      <Main />
    </>
  );
}

/* 
// useEffect practice
import { useState, useEffect } from 'react';

export default function App() {
  const [starWarsData, setStarWarsData] = useState({});
  const [count, setCount] = useState(1);

  console.log("Rendered!");

  useEffect(() => {
    console.log("Effect function ran");
    fetch(`https://swapi.dev/api/people/${count}`)
      .then(res => res.json())
      .then(data => setStarWarsData(data))
  }, [count]);

  return (
    <div>
      <h2>The count is {count}</h2>
      <button onClick={() => setCount(prevCount => prevCount + 1)}>Get next character</button>
      <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
    </div>
  );
} */

/* import { useState, useEffect } from 'react';

function WindowTracker() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    function watchWindowWidth() {
      console.log("Resized");
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", watchWindowWidth);
    return function() {
      console.log("Cleaning up...");
      window.removeEventListener("resize", watchWindowWidth);
    }
  }, []);

  return (
    <h1>Window width: {windowWidth}</h1>
  );
}

export default function App() {
  const [show, setShow] = useState(true);

  return (
    <main style={{backgroundColor: 'lightblue'}}>
      <button onClick={() => setShow(prevShow => !prevShow)}>
        Toggle WindowTracker
      </button>
      {show && <WindowTracker />}
    </main>
  );
}

 */
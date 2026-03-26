
// import { useState } from "react";
// import JokeItem from "./components/JokeList/JokeItem";
// import ToggleBox from "./components/ToggleBox/ToggleBox";
// import DeleteModal from "./components/deleteModal/DeleteModal";
// import AsyncCounter from "./components/AsyncCounter/AsyncCounter";
// //src/App.jsx (parent) 

// const JOKES = [
//   { id: 1, text: "Joke A" },
//   { id: 2, text: "Joke B" },
// ];

// function App() {
//   const [selectedId, setSelectedId] = useState(null);

//   return (
//     <div>
//       {JOKES.map (j => (
//         <JokeItem
//           key={j.id}
//           joke={j}
//           isSelected={selectedId === j.id}
//           onSelect={setSelectedId}
//         />
//       ))}
//     </div>
//   );
// }

// export default App;

import React from "react"
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
// import JokeItem from "./components/JokeList/JokeItem";
import ToggleBox from "./components/ToggleBox/ToggleBox";
// import DeleteModal from "./components/deleteModal/DeleteModal";
import AsyncCounter from "./components/AsyncCounter/AsyncCounter";
import './App.css'
function App () {
  return (
    <BrowserRouter>
    <nav className="p-5 flex gap-5 bg-gray-800 text-white">
      <Link to="/" >Toggle</Link>
      <Link to="/counter" >Counter</Link>
    </nav>

    <Routes>
      <Route path="/" element={ <ToggleBox/> } />
      <Route path="/counter" element={ <AsyncCounter/>} />
    </Routes >

    </BrowserRouter>
    
  )
}

export default App
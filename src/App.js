// import './App.css';

// function App() {
//   return (
//     <div className="App">
//         <h1>Hello from simple learn!</h1>
//     </div>
//   );
// }

// export default App;


// import './App.css';
// import LoginPage from './Components/LoginPage/LoginPage';

// function App() {
//   return (
//     <div className="App">
//         <LoginPage/>
//     </div>
//   );
// }

// export default App;

// import React from 'react';
// import './App.css';
// import LoginPage from './Components/LoginPage/LoginPage';

// function App() {
//   return (
//     <div className="App">
//         <LoginPage/>
//     </div>
//   );
// }

// export default App;


import React from 'react';
import './App.css';
import LoginPage from './Components/LoginPage/LoginPage';
import Home from './Components/Homepage/Home';
// import NavBar from './Components/NavBar/NavBar';
// import MainContent from './Components/MainContent/MainContent';

function App() {
  return (
    <div className="App">
        {/* <LoginPage/> */}
        <Home/>
        {/* <NavBar/>
        <MainContent/> */}
    </div>
  );
}

export default App;
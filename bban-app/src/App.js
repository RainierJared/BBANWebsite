import logo from './images/logo-bban.png';
import './App.css';

//Main colours
//Green : #A5CD91
//Black : #171719
//Yellow : #F0CF68

function App() {
  return (
    <div className="App">
      <head>
        <title>BBAN</title>
      </head>
      <header className="App-header">
        <img src={logo} id="App-logo" alt="logo" />
        <h1>
          !(Beyblade Australia Network)
        </h1>
        <div className="App-navbar">
          <ul id="navbar">
            <li><a href="_">Home</a></li>
            <li><a href="">About Us</a></li>
            <li><a href="">Media</a></li>
          </ul>
        </div>
      </header>
      
      <div className="App-body">
        <p>This is the body</p>
      </div>

      <div className="App-footer">
        <p>This is the footer</p>
      </div>
    </div>
  );
}

export default App;

// import logo from './logo.svg';
import react,{ useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import About from './components/About';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useRouteMatch,
  useParams,
  Routes
} from "react-router-dom";

function App() {
  const [mode,setMode] = useState('light');
  const [alert,setalert] = useState('null');

  const showalert = (message,type)=>{
      setalert({
        msg:message,
        type:type
      })
  }
  setTimeout(() => {
    setalert(null);
  }, 2000); 
  const toggleMode = ()=>{
    if(mode === 'light'){
      setMode('dark')
      document.body.style.backgroundColor = '#042743'
      showalert("Dark mode has been enabled", "success"); 
    }
    else{
      setMode('light')
      document.body.style.backgroundColor = 'white'
      showalert("Light mode has been enabled", "success");
    }
  }
  return (
    <>
    <Router>
      <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      <div className="container my-3">
        <Routes>
            <Route path="/about" element={<About mode={mode}/>} >
            </Route>
            <Route path="/"
              element= {<TextForm showalert={showalert}  heading = "TextUtils - Word counter, Character Counter  " mode={mode}/>} >
            </Route>
        </Routes>
      </div>
      </Router>
    </>
  );
}

export default App;

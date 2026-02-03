import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home.jsx';
import About from './pages/about.jsx';
import Contact from './pages/contact.jsx'; 
import './index.css'

function App() {
  return (
    <div 
    style={{ padding: '20px', fontFamily: 'Arial' }}>
      
      
            <nav style={{ marginBottom: '20px' }}>
             <Link to="/" style={{ margin: '10px' }}>Home</Link>
            <Link to="/about" style={{ margin: '10px' }}>About</Link>
             <Link to="/contact" style={{ margin: '10px' }}>Contact</Link>
        </nav>
       
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </div>
    
  );
}

export default App
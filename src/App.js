import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import AboutPage from './pages/AboutPage';
import BookPage from './pages/BookPage';
import Footer from './components/Footer/Footer';
import Topbar from './components/Topbar/Topbar';
import AboutUsPage from './pages/AboutUsPage';

// import other pages...

function App() {
  return (
    <Router>
      <Topbar/>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/aboutus" element={<AboutUsPage />} />
        <Route path="/book" element={<BookPage />} />
        {/* other routes */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

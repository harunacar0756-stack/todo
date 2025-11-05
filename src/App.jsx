import './App.css';
import 'react-toastify/dist/ReactToastify.css';
import 'react-loading-skeleton/dist/skeleton.css'
import { ToastContainer } from 'react-toastify';
import Nav from './components/Nav';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import About from './components/About';
import Info from './components/Info';
import Home from './components/Home';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TopicDetail from './components/TopicDetail';
import ScrollToTopButton from './components/ScrollToTopButton';

function AppContent() {
  const location = useLocation();
  const showScrollButton = location.pathname.startsWith('/about') || location.pathname.startsWith('/info');

  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/info" element={<Info />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/info/:topicId" element={<TopicDetail />} />
        </Routes>
      </main>
      <Footer />
      {showScrollButton && <ScrollToTopButton />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        theme="colored"
      />
    </Router>
  );
}

export default App;

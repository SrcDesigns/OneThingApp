import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
// import Home from './pages/Home';
// import Apps from './pages/Apps';
// import AppDetails from './pages/AppDetails';
// import About from './pages/About';
// import Support from './pages/Support';

const Home  = lazy(()=> import('./pages/Home'))
const Apps = lazy(()=> import('./pages/Apps'))
const AppDetails = lazy(()=> import('./pages/AppDetails'))
const About = lazy(()=> import('./pages/About'))
const Support = lazy(()=> import('./pages/Support'))

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Smoothly scroll to top on every route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle('theme-light', theme === 'light');
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <Router>
      <ScrollToTop />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Suspense fallback={<h1 style={style.loading}>Loading---</h1>}><Home/></Suspense>} />
            <Route path="/apps" element={<Suspense fallback={<h1 style={style.loading}>Loading---</h1>}><Apps/></Suspense>} />
            <Route path="/app/:id" element={<Suspense fallback={<h1 style={style.loading}>Loading---</h1>}><AppDetails/></Suspense>} />
            <Route path="/about" element={<Suspense fallback={<h1 style={style.loading}>Loading---</h1>}><About/></Suspense>} />
            <Route path="/support" element={<Suspense fallback={<h1 style={style.loading}>Loading---</h1>}><Support/></Suspense>} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

const style = {
   loading : {
    color:'white', fontSize:'22px', textAlign:'center',height:'100vh',display:'flex', alignItems:'center',justifyContent:'center'
  }
}

export default App;

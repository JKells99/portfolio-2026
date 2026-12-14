import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProject from './components/FeaturedProject';
import MoreProjects from './components/MoreProjects';
import Teaching from './components/Teaching';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container">
      <Hero />
      <FeaturedProject />
      <MoreProjects />
      <Teaching />
      <Footer />
      </div>
    </>
  );
}

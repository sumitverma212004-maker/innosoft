import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";



import WhiteLabelSportsbook from "./pages/WhiteLabelSportsbook";
import SportsbookSoftware from "./pages/SportsbookSoftware";
import SportsPredictionSoftware from "./pages/SportsPredictionSoftware";
import HorseRacingBetting from "./pages/HorseRacingBetting";
import CricketBetting from "./pages/CricketBetting";
import SoccerBetting from "./pages/SoccerBetting";



import CasinoSoftware from "./pages/CasinoSoftware";
import SlotGameDevelopment from "./pages/SlotGameDevelopment";
import PokerGameDevelopment from "./pages/PokerGameDevelopment";
import CryptoCasino from "./pages/CryptoCasino";
import AviatorGameDevelopment from "./pages/AviatorGameDevelopment";


function App() {
  return (
    <>
      <Navbar />

      <Routes>

       

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/portfolio" element={<Portfolio />} />

        <Route path="/blog" element={<Blog />} />


      

        <Route
          path="/white-label-sportsbook"
          element={<WhiteLabelSportsbook />}
        />

        <Route
          path="/sportsbook-software"
          element={<SportsbookSoftware />}
        />

        <Route
          path="/sports-prediction-software"
          element={<SportsPredictionSoftware />}
        />

        <Route
          path="/horse-racing-betting"
          element={<HorseRacingBetting />}
        />

        <Route
          path="/cricket-betting"
          element={<CricketBetting />}
        />

        <Route
          path="/soccer-betting"
          element={<SoccerBetting />}
        />


      

        <Route
          path="/casino-software"
          element={<CasinoSoftware />}
        />

        <Route
          path="/slot-game-development"
          element={<SlotGameDevelopment />}
        />

        <Route
          path="/poker-game-development"
          element={<PokerGameDevelopment />}
        />

        <Route
          path="/crypto-casino"
          element={<CryptoCasino />}
        />

        <Route
          path="/aviator-game-development"
          element={<AviatorGameDevelopment />}
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;
import "@/App.css";
import { NoiseOverlay } from "@/components/NoiseOverlay";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CinematicNav } from "@/components/CinematicNav";
import { Hero } from "@/components/sections/Hero";
import { Showreel } from "@/components/sections/Showreel";
import { FlyThrough } from "@/components/sections/FlyThrough";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Equipment } from "@/components/sections/Equipment";
import { About } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Footer } from "@/components/sections/Footer";

function App() {
  return (
    <div className="App relative">
      <NoiseOverlay />
      <ScrollProgress />
      <CinematicNav />
      <main>
        <Hero />
        <Showreel />
        <FlyThrough />
        <Work />
        <Services />
        <Equipment />
        <About />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;

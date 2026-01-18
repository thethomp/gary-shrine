import ParticleBackground from "./components/ParticleBackground";
import Hero from "./components/Hero";
import NicknameMarquee from "./components/NicknameMarquee";
import GaryStats from "./components/GaryStats";
import PhotoGallery from "./components/PhotoGallery";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

// Derpy Gary
import derpy1 from "./assets/photos/derpy/IMG_5099.png";
import derpy2 from "./assets/photos/derpy/IMG_3882.HEIC.png";

// Majestic Gary
import majestic1 from "./assets/photos/majestic/IMG_3870.png";
import majestic2 from "./assets/photos/majestic/IMG_3911.HEIC.png";
import majestic3 from "./assets/photos/majestic/IMG_3782.png";
import majestic4 from "./assets/photos/majestic/IMG_4384.png";
import majestic5 from "./assets/photos/majestic/IMG_3639.png";
import majestic6 from "./assets/photos/majestic/IMG_9411.png";

// Sleepy Gary
import sleepy1 from "./assets/photos/sleepy/IMG_3734.png";
import sleepy2 from "./assets/photos/sleepy/IMG_4210.png";
import sleepy3 from "./assets/photos/sleepy/IMG_2892.png";
import sleepy4 from "./assets/photos/sleepy/IMG_3802.png";
import sleepy5 from "./assets/photos/sleepy/IMG_3803.png";
import sleepy6 from "./assets/photos/sleepy/IMG_2916.png";
import sleepy7 from "./assets/photos/sleepy/IMG_3488.png";
import sleepy8 from "./assets/photos/sleepy/IMG_4453.png";
import sleepy9 from "./assets/photos/sleepy/IMG_3673.png";

const photos: { src: string; alt: string; category: "majestic" | "derpy" | "sleepy" }[] = [
  // Derpy
  { src: derpy1, alt: "Derpy Gary", category: "derpy" },
  { src: derpy2, alt: "Derpy Gary", category: "derpy" },
  // Majestic
  { src: majestic1, alt: "Majestic Gary", category: "majestic" },
  { src: majestic2, alt: "Majestic Gary", category: "majestic" },
  { src: majestic3, alt: "Majestic Gary", category: "majestic" },
  { src: majestic4, alt: "Majestic Gary", category: "majestic" },
  { src: majestic5, alt: "Majestic Gary", category: "majestic" },
  { src: majestic6, alt: "Majestic Gary", category: "majestic" },
  // Sleepy
  { src: sleepy1, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy2, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy3, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy4, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy5, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy6, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy7, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy8, alt: "Sleepy Gary", category: "sleepy" },
  { src: sleepy9, alt: "Sleepy Gary", category: "sleepy" },
];

// Use one of the majestic photos as the hero
const heroImage = majestic1;

function App() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white font-[Nunito]">
      <ParticleBackground />
      <Hero heroImage={heroImage} />
      <NicknameMarquee />
      <GaryStats />
      <PhotoGallery photos={photos} />
      <Testimonials />
      <NicknameMarquee />
      <Footer />
    </div>
  );
}

export default App;

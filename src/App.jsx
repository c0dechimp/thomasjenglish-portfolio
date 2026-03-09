import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './sections/SelectedWork';
import { Essays } from './sections/Essays';
import { VideoSection } from './sections/VideoSection';
import { Impact } from './sections/Impact';
import { About } from './sections/About';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <Essays />
        <VideoSection />
        <Impact />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;

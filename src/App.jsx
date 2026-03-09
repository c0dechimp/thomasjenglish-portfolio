import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Hero } from './components/Hero';
import { SectionDivider } from './components/SectionDivider';
import { SelectedWork } from './sections/SelectedWork';
import { Essays } from './sections/Essays';
import { VideoSection } from './sections/VideoSection';
import { Impact } from './sections/Impact';
import { About } from './sections/About';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <SelectedWork />
        <SectionDivider />
        <Essays />
        <SectionDivider />
        <VideoSection />
        <SectionDivider />
        <Impact />
        <SectionDivider />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;

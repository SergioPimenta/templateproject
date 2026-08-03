import { About } from '../components/home/About';
import { Amenities } from '../components/home/Amenities';
import { Hero } from '../components/home/Hero';
import { HomeContact } from '../components/home/HomeContact';
import { HomeCta } from '../components/home/HomeCta';
import { HowItWorks } from '../components/home/HowItWorks';
import { Marquee } from '../components/home/Marquee';
import { Plans } from '../components/home/Plans';
import { Spaces } from '../components/home/Spaces';
import { Stats } from '../components/home/Stats';
import { Testimonials } from '../components/home/Testimonials';
import { PublicLayout } from '../components/layout/PublicLayout';

const Home = () => (
  <PublicLayout>
    <main className="bg-sand text-ink">
      <Hero />
      <Marquee />
      <Stats />
      <Spaces />
      <HowItWorks />
      <Plans />
      <Amenities />
      <Testimonials />
      <About />
      <HomeCta />
      <HomeContact />
    </main>
  </PublicLayout>
);

export default Home;

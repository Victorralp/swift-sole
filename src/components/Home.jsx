import Hero from './sections/Hero';
import Features from './sections/Features';
import UpcomingReleases from './sections/UpcomingReleases';
import LatestNews from './sections/LatestNews';
import RestocksFeed from './sections/RestocksFeed';
import NewsletterSignup from './sections/NewsletterSignup';

const Home = () => {
  return (
    <main>
      <Hero />
      <Features />
      <UpcomingReleases />
      <LatestNews />
      <RestocksFeed />
      <NewsletterSignup />
    </main>
  );
};

export default Home;

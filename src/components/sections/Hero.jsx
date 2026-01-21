import { copy, cta, typography } from '../../utils/constants';
import Button from '../common/Button';

const Hero = () => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-tertiary via-primary to-secondary opacity-50"></div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="container-custom relative">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className={`${typography.h1} text-text-primary mb-6 animate-float`}
          >
            {copy.hero.headline}
          </h1>
          <p
            className={`${typography.body} text-text-secondary text-lg md:text-xl mb-8 max-w-2xl mx-auto`}
          >
            {copy.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="primary">
              {cta.hero}
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

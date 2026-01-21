import { copy, featuresData, typography } from '../../utils/constants';
import Button from '../common/Button';
import Card from '../common/Card';

const Features = () => {
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className={`${typography.h2} text-text-primary mb-4`}>
            {copy.features.headline}
          </h2>
          <p
            className={`${typography.body} text-text-secondary max-w-2xl mx-auto`}
          >
            {copy.features.subheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuresData.map(feature => (
            <Card key={feature.id} className="p-8">
              <div className="mb-6">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <h3 className={`${typography.h3} text-text-primary mb-3`}>
                {feature.title}
              </h3>
              <p className="text-text-secondary mb-6">{feature.description}</p>
              <ul className="space-y-2 mb-6">
                {feature.features.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center text-text-secondary"
                  >
                    <svg
                      className="w-5 h-5 text-accent mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full">
                {cta.features}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

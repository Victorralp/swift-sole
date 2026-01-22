import { copy, upcomingReleases, typography } from '../../utils/constants';
import Card from '../common/Card';

const UpcomingReleases = () => {
  return (
    <section id="releases" className="py-16 md:py-24 bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className={`${typography.h2} text-text-primary mb-4`}>
            {copy.upcoming.headline}
          </h2>
          <p
            className={`${typography.body} text-text-secondary max-w-2xl mx-auto`}
          >
            {copy.upcoming.subheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingReleases.map(release => (
            <Card key={release.id} hover>
              <div className="h-48 overflow-hidden">
                <img
                  src={release.image}
                  alt={release.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <span className="text-accent text-sm font-medium">
                  {release.brand}
                </span>
                <h3
                  className={`${typography.h3} text-text-primary mt-1 mb-2 text-lg`}
                >
                  {release.name}
                </h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-text-secondary text-sm">
                    {release.releaseDate}
                  </span>
                  <span className="text-text-primary font-semibold">
                    {release.price}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingReleases;

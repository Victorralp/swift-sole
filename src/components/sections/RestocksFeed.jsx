import { copy, restockData, typography } from '../../utils/constants';
import Card from '../common/Card';
import SizeChip from '../common/SizeChip';

const RestocksFeed = () => {
  return (
    <section id="restocks" className="py-16 md:py-24 bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className={`${typography.h2} text-text-primary mb-4`}>
            {copy.restocks.headline}
          </h2>
          <p
            className={`${typography.body} text-text-secondary max-w-2xl mx-auto`}
          >
            {copy.restocks.subheadline}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {restockData.map(restock => (
            <Card key={restock.id} className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-32 h-32 flex-shrink-0">
                  <img
                    src={restock.image}
                    alt={restock.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-accent text-sm font-medium">
                        {restock.brand}
                      </span>
                      <h3
                        className={`${typography.h3} text-text-primary text-lg`}
                      >
                        {restock.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-accent text-sm font-medium">
                        {restock.restockDate}
                      </span>
                      <p className="text-text-primary font-semibold">
                        {restock.price}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {restock.sizes.slice(0, 8).map((size, index) => (
                      <SizeChip
                        key={index}
                        size={size}
                        available={restock.available}
                      />
                    ))}
                    {restock.sizes.length > 8 && (
                      <span className="text-muted text-sm py-1 px-2">
                        +{restock.sizes.length - 8} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RestocksFeed;

import { copy, newsData, typography } from '../../utils/constants';
import NewsCard from '../common/NewsCard';

const LatestNews = () => {
  return (
    <section id="news" className="py-16 md:py-24">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className={`${typography.h2} text-text-primary mb-4`}>
            {copy.news.headline}
          </h2>
          <p
            className={`${typography.body} text-text-secondary max-w-2xl mx-auto`}
          >
            {copy.news.subheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map(news => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;

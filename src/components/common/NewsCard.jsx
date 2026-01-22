import Card from './Card';

const NewsCard = ({ news }) => {
  return (
    <Card hover>
      <div className="h-48 overflow-hidden">
        <img
          src={news.image}
          alt={news.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-accent text-sm font-medium">
            {news.category}
          </span>
          <span className="text-muted text-sm">{news.date}</span>
        </div>
        <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-2">
          {news.title}
        </h3>
        <p className="text-text-secondary text-sm line-clamp-2">
          {news.excerpt}
        </p>
      </div>
    </Card>
  );
};

export default NewsCard;

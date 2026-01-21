const Card = ({ children, className = '', hover = true }) => {
  const baseStyles =
    'bg-secondary rounded-lg border border-border overflow-hidden';
  const hoverStyles = hover
    ? 'hover:border-accent transition-all duration-200 hover:shadow-lg'
    : '';

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
};

export default Card;

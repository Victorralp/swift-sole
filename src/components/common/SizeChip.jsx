const SizeChip = ({ size, available = true, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={!available}
      className={`
        px-3 py-1 text-sm font-medium rounded-md transition-all duration-200
        ${
          available
            ? 'bg-tertiary border border-border text-text-secondary hover:border-accent hover:text-accent'
            : 'bg-muted/20 text-muted border border-border cursor-not-allowed'
        }
      `}
    >
      {size}
    </button>
  );
};

export default SizeChip;

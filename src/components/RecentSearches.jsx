function RecentSearches({ cities, onSelect }) {
  if (cities.length === 0) return null;

  return (
    <div className="recent">
      <span>Recent:</span>
      {cities.map((city) => (
        <button key={city} onClick={() => onSelect(city)}>
          {city}
        </button>
      ))}
    </div>
  );
}

export default RecentSearches;

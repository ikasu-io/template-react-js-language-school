import site from '../data/site';
import './Seats.css';

// A class as a row of seats: taken ones filled, free ones open. The text
// beside it says the same for screen readers.
function Seats({ places, label }) {
  const taken = Math.max(0, site.classSize - places);

  return (
    <span className={`Seats${places === 0 ? ' is-full' : ''}`}>
      <span className="Seats-dots" aria-hidden="true">
        {Array.from({ length: site.classSize }, (_, i) => (
          <span key={i} className={i < taken ? 'is-taken' : undefined} />
        ))}
      </span>
      <span className="Seats-label">{label}</span>
    </span>
  );
}

export default Seats;


export default function Card({ title, date, location, description, link }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="date">📅 {date}</p>
      <p className="location">📍 {location}</p>
      {description && <p>{description}</p>}
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer">
          Learn More
        </a>
      )}
    </div>
  );
}
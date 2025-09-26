import './App.css'
import Header from './Header.jsx'
import Card from './Card.jsx'

function App() {
  // Community Events Data (10+ events as required)
  const events = [
    {
      title: "Soccer Tournament",
      date: "Saturday, Oct 5, 2024",
      location: "Community Sports Field",
      description: "Join us for an exciting day of soccer matches for all ages!",
      link: "#soccer"
    },
    {
      title: "Book Club Meeting",
      date: "Sunday, Oct 6, 2024", 
      location: "Central Library",
      description: "This month we're discussing 'The Seven Husbands of Evelyn Hugo'",
      link: "#bookclub"
    },
    {
      title: "Coding Workshop",
      date: "Monday, Oct 7, 2024",
      location: "Tech Hub Downtown",
      description: "Learn React basics in this beginner-friendly workshop",
      link: "#coding"
    },
    {
      title: "Farmers Market",
      date: "Tuesday, Oct 8, 2024",
      location: "Main Square",
      description: "Fresh produce, local vendors, and artisan goods",
      link: "#market"
    },
    {
      title: "Yoga in the Park",
      date: "Wednesday, Oct 9, 2024",
      location: "Central Park Pavilion",
      description: "Free outdoor yoga session for all skill levels",
      link: "#yoga"
    },
    {
      title: "Art Gallery Opening",
      date: "Thursday, Oct 10, 2024",
      location: "Downtown Art Gallery",
      description: "Featuring local artists and their latest works",
      link: "#art"
    },
    {
      title: "Community Movie Night",
      date: "Friday, Oct 11, 2024",
      location: "Community Center",
      description: "Family-friendly movie under the stars with free popcorn!",
      link: "#movie"
    },
    {
      title: "Board Game Tournament",
      date: "Saturday, Oct 12, 2024",
      location: "Youth Center",
      description: "Compete in various board games and win prizes",
      link: "#games"
    },
    {
      title: "Food Drive",
      date: "Sunday, Oct 13, 2024",
      location: "Community Hall",
      description: "Help our neighbors by donating non-perishable food items",
      link: "#fooddrive"
    },
    {
      title: "Tech Meetup",
      date: "Monday, Oct 14, 2024",
      location: "Innovation Hub",
      description: "Network with local developers and discuss latest trends",
      link: "#tech"
    },
    {
      title: "Charity Run",
      date: "Tuesday, Oct 15, 2024",
      location: "Riverside Trail",
      description: "5K run to support local charities, all fitness levels welcome",
      link: "#run"
    },
    {
      title: "Cooking Class",
      date: "Wednesday, Oct 16, 2024",
      location: "Culinary Institute",
      description: "Learn to make authentic Italian pasta from scratch",
      link: "#cooking"
    }
  ];

  return (
    <div className="App">
      <Header />
      <div className="card-grid">
        {events.map((event, index) => (
          <Card
            key={index}
            title={event.title}
            date={event.date}
            location={event.location}
            description={event.description}
            link={event.link}
          />
        ))}
      </div>
    </div>
  )
}

export default App
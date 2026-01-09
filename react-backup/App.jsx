import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    description: ''
  });
  const [searchTerm, setSearchTerm] = useState('');

  // Load events from localStorage on component mount
  useEffect(() => {
    const savedEvents = localStorage.getItem('eventHorizonEvents');
    const defaultEvents = [
      {
        id: 1,
        name: "Tech Conference 2024",
        date: "2024-11-15",
        description: "Annual technology conference featuring the latest innovations in AI, blockchain, and cloud computing."
      },
      {
        id: 2,
        name: "Music Festival",
        date: "2024-09-22",
        description: "Outdoor music festival with popular bands and artists from around the world."
      },
      {
        id: 3,
        name: "Startup Pitch Competition",
        date: "2024-08-05",
        description: "Entrepreneurs pitch their business ideas to a panel of investors for funding opportunities."
      },
      {
        id: 4,
        name: "Charity Gala Dinner",
        date: "2024-10-30",
        description: "Elegant dinner event to raise funds for children's education in underprivileged communities."
      },
      {
        id: 5,
        name: "Workshop: Web Development Basics",
        date: "2024-07-10",
        description: "Beginner-friendly workshop covering HTML, CSS, and JavaScript fundamentals."
      }
    ];
    
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    } else {
      setEvents(defaultEvents);
    }
  }, []);

  // Save events to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('eventHorizonEvents', JSON.stringify(events));
  }, [events]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name.trim() || !formData.date || !formData.description.trim()) {
      alert('Please fill in all fields!');
      return;
    }
    
    // Create new event
    const newEvent = {
      id: Date.now(),
      name: formData.name.trim(),
      date: formData.date,
      description: formData.description.trim()
    };
    
    // Add to events and sort by date
    const updatedEvents = [...events, newEvent].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
    
    setEvents(updatedEvents);
    
    // Reset form
    setFormData({
      name: '',
      date: '',
      description: ''
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(event => event.id !== id));
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const isPastEvent = (dateString) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(dateString) < today;
  };

  const filteredEvents = searchTerm.trim() === '' 
    ? events 
    : events.filter(event => 
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.date.includes(searchTerm)
      );

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="app">
      <header>
        <div className="container">
          <div className="logo">
            <i className="fas fa-calendar-alt"></i>
            <h1>Event Horizon</h1>
          </div>
          <p className="tagline">Manage Your Events with Ease</p>
        </div>
      </header>

      <main className="container">
        <section className="form-section">
          <h2><i className="fas fa-plus-circle"></i> Add New Event</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label><i className="fas fa-heading"></i> Event Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter event name"
                required
              />
            </div>
            
            <div className="form-group">
              <label><i className="fas fa-calendar-day"></i> Event Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div className="form-group">
              <label><i className="fas fa-align-left"></i> Event Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your event"
                rows="4"
                required
              />
            </div>
            
            <button type="submit" className="btn">
              <i className="fas fa-calendar-plus"></i> Add Event
            </button>
          </form>
        </section>

        <section className="search-section">
          <h2><i className="fas fa-search"></i> Search Events</h2>
          <div className="search-container">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by event name or date (YYYY-MM-DD)"
            />
            <button 
              type="button" 
              className="btn-secondary"
              onClick={clearSearch}
            >
              <i className="fas fa-times"></i> Clear
            </button>
          </div>
        </section>

        <section className="events-section">
          <div className="section-header">
            <h2><i className="fas fa-list-ul"></i> {searchTerm ? 'Search Results' : 'Upcoming Events'}</h2>
            <div className="events-count">
              <span>{filteredEvents.length}</span> events
            </div>
          </div>
          
          {filteredEvents.length === 0 ? (
            <div className="no-events">
              <i className="fas fa-calendar-times"></i>
              <h3>No events found</h3>
              <p>{searchTerm ? 'Try a different search term' : 'Add your first event using the form above!'}</p>
            </div>
          ) : (
            <div className="events-grid">
              {filteredEvents.map(event => (
                <div 
                  key={event.id} 
                  className={`event-card ${isPastEvent(event.date) ? 'past' : 'upcoming'}`}
                >
                  <div className="event-content">
                    <div className="event-header">
                      <h3 className="event-name">{event.name}</h3>
                      <span className="event-date">{formatDate(event.date)}</span>
                    </div>
                    <p className="event-description">{event.description}</p>
                    <div className="event-actions">
                      <button 
                        className="delete-btn"
                        onClick={() => handleDelete(event.id)}
                      >
                        <i className="fas fa-trash"></i> Delete Event
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-info">
              <p>Event Management Web App &copy; {new Date().getFullYear()}</p>
              <p>Developed by <span className="developer">Your Name</span></p>
            </div>
            <div className="footer-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub Repository">
                <i className="fab fa-github"></i>
              </a>
              <a href="#" title="Documentation">
                <i className="fas fa-book"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
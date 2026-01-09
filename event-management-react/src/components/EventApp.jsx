import { useState, useEffect } from 'react';

const initialEvents = [
  {
    id: 1,
    name: "Tech Conference 2024",
    date: "2024-06-15",
    description: "Annual technology conference featuring AI, Web Dev, Cybersecurity"
  },
  // ... other events
];

export default function EventApp() {
  const [events, setEvents] = useState(initialEvents);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const addEvent = (e) => {
    e.preventDefault();
    if (!name || !date || !description) return;

    const newEvent = {
      id: Date.now(),
      name,
      date,
      description,
    };
    setEvents([...events, newEvent]);
    setName('');
    setDate('');
    setDescription('');
  };

  const deleteEvent = (id) => setEvents(events.filter(ev => ev.id !== id));

  return (
    <div>
      <form onSubmit={addEvent}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Event Name" />
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description"></textarea>
        <button type="submit">Add Event</button>
      </form>

      <div>
        {events.map(ev => (
          <div key={ev.id}>
            <h3>{ev.name}</h3>
            <p>{ev.date}</p>
            <p>{ev.description}</p>
            <button onClick={() => deleteEvent(ev.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

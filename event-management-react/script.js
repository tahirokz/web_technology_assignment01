// DOM Elements
const eventForm = document.getElementById('eventForm');
const eventName = document.getElementById('eventName');
const eventDate = document.getElementById('eventDate');
const eventDescription = document.getElementById('eventDescription');
const eventsContainer = document.getElementById('eventsContainer');
const noEvents = document.getElementById('noEvents');
const eventCount = document.getElementById('eventCount');
const message = document.getElementById('message');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');

// Initialize
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Events array
let events = [
    {
        id: 1,
        name: "Tech Conference 2024",
        date: "2024-06-15",
        description: "Annual technology conference featuring AI, blockchain, and cloud computing innovations."
    },
    {
        id: 2,
        name: "Music Festival",
        date: "2024-07-20",
        description: "Three-day outdoor festival with international artists and local bands."
    },
    {
        id: 3,
        name: "Startup Investment Pitch",
        date: "2024-05-10",
        description: "Entrepreneurs present their business ideas to potential investors."
    }
];

// Initialize app
function init() {
    // Set today as minimum date
    const today = new Date().toISOString().split('T')[0];
    eventDate.min = today;
    
    // Load from localStorage
    const savedEvents = localStorage.getItem('events');
    if (savedEvents) {
        try {
            events = JSON.parse(savedEvents);
        } catch (e) {
            console.error('Error loading events:', e);
        }
    }
    
    // Display events
    displayEvents();
    
    // Event listeners
    eventForm.addEventListener('submit', handleFormSubmit);
    searchInput.addEventListener('input', handleSearch);
    clearSearch.addEventListener('click', handleClearSearch);
}

// Handle form submit
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        showMessage('Please fill in all required fields!', 'error');
        return;
    }
    
    // Create new event
    const newEvent = {
        id: Date.now(),
        name: eventName.value.trim(),
        date: eventDate.value,
        description: eventDescription.value.trim()
    };
    
    // Add to array
    events.push(newEvent);
    
    // Sort by date
    sortEvents();
    
    // Save to localStorage
    saveEvents();
    
    // Display events
    displayEvents();
    
    // Show success message
    showMessage('Event added successfully!', 'success');
    
    // Reset form
    eventForm.reset();
    
    // Reset min date
    const today = new Date().toISOString().split('T')[0];
    eventDate.min = today;
}

// Validate form
function validateForm() {
    let isValid = true;
    
    // Clear previous errors
    clearErrors();
    
    // Check each field
    if (!eventName.value.trim()) {
        highlightError(eventName, 'Event name is required');
        isValid = false;
    }
    
    if (!eventDate.value) {
        highlightError(eventDate, 'Event date is required');
        isValid = false;
    }
    
    if (!eventDescription.value.trim()) {
        highlightError(eventDescription, 'Event description is required');
        isValid = false;
    }
    
    return isValid;
}

// Highlight error field
function highlightError(element, messageText) {
    element.style.borderColor = '#e74c3c';
    element.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
}

// Clear errors
function clearErrors() {
    const fields = [eventName, eventDate, eventDescription];
    fields.forEach(field => {
        field.style.borderColor = '#ddd';
        field.style.boxShadow = 'none';
    });
}

// Sort events by date
function sortEvents() {
    events.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Save events to localStorage
function saveEvents() {
    localStorage.setItem('events', JSON.stringify(events));
}

// Display events
function displayEvents(filteredEvents = null) {
    const eventsToShow = filteredEvents || events;
    
    // Clear container
    eventsContainer.innerHTML = '';
    
    // Update count
    eventCount.textContent = eventsToShow.length;
    
    // Show/hide no events message
    if (eventsToShow.length === 0) {
        noEvents.style.display = 'block';
        return;
    } else {
        noEvents.style.display = 'none';
    }
    
    // Create event cards
    eventsToShow.forEach(event => {
        const card = createEventCard(event);
        eventsContainer.appendChild(card);
    });
}

// Create event card
function createEventCard(event) {
    const card = document.createElement('div');
    const isPast = isPastEvent(event.date);
    
    card.className = `event-card ${isPast ? 'past' : ''}`;
    card.innerHTML = `
        <div class="event-header">
            <h3 class="event-title">${event.name}</h3>
            <span class="event-date">${formatDate(event.date)}</span>
        </div>
        <p class="event-description">${event.description}</p>
        <button class="delete-btn" data-id="${event.id}">
            <i class="fas fa-trash"></i> Delete Event
        </button>
    `;
    
    // Add delete event listener
    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => deleteEvent(event.id));
    
    return card;
}

// Check if event is past
function isPastEvent(dateString) {
    const eventDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return eventDate < today;
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Delete event
function deleteEvent(id) {
    if (!confirm('Are you sure you want to delete this event?')) {
        return;
    }
    
    // Remove from array
    events = events.filter(event => event.id !== id);
    
    // Save to localStorage
    saveEvents();
    
    // Display updated events
    displayEvents();
    
    // Show message
    showMessage('Event deleted successfully!', 'success');
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (!searchTerm) {
        displayEvents();
        return;
    }
    
    const filteredEvents = events.filter(event => 
        event.name.toLowerCase().includes(searchTerm) ||
        event.date.includes(searchTerm)
    );
    
    displayEvents(filteredEvents);
}

// Clear search
function handleClearSearch() {
    searchInput.value = '';
    displayEvents();
    searchInput.focus();
}

// Show message
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
    
    setTimeout(() => {
        message.textContent = '';
        message.className = 'message';
    }, 3000);
}

// Initialize app
document.addEventListener('DOMContentLoaded', init);

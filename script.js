function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function generateReservationId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'RES-';
  for (let i = 0; i < 6; i += 1) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

function renderRestaurantDetails(restaurant) {
  const details = document.getElementById('restaurant-details');
  details.innerHTML = `
    <div class="card">
      <h1>${restaurant.name}</h1>
      <p>${restaurant.description}</p>
    </div>
  `;
}

function populateForm(restaurant) {
  const partySize = document.getElementById('party-size');
  const timeSlot = document.getElementById('time-slot');

  for (let i = 1; i <= 8; i += 1) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = `${i} ${i === 1 ? 'person' : 'people'}`;
    partySize.appendChild(option);
  }

  restaurant.times.forEach((time) => {
    const option = document.createElement('option');
    option.value = time;
    option.textContent = time;
    timeSlot.appendChild(option);
  });
}

function saveReservation(reservation) {
  localStorage.setItem('currentReservation', JSON.stringify(reservation));
}

function getSavedReservation() {
  const data = localStorage.getItem('currentReservation');
  return data ? JSON.parse(data) : null;
}

function clearSavedReservation() {
  localStorage.removeItem('currentReservation');
}

function showConfirmation(restaurant, partySize, timeSlot, bidAmount) {
  const reservationId = generateReservationId();
  const reservation = {
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    partySize,
    timeSlot,
    bidAmount: Number(bidAmount).toFixed(2),
    reservationId,
    savedAt: new Date().toISOString()
  };
  saveReservation(reservation);

  const confirmation = document.getElementById('confirmation');
  confirmation.classList.remove('hidden');
  confirmation.innerHTML = `
    <h2>Reservation Confirmed</h2>
    <p>Your reservation at <strong>${restaurant.name}</strong> is confirmed.</p>
    <p><strong>Party size:</strong> ${partySize}</p>
    <p><strong>Time:</strong> ${timeSlot}</p>
    <p><strong>Bid amount:</strong> $${reservation.bidAmount}</p>
    <p><strong>Reservation ID:</strong> ${reservationId}</p>
    <p><a href="my-reservations.html" class="button">View My Reservations</a></p>
  `;
}

function initReservationPage() {
  const restaurantId = getQueryParam('id');
  const restaurant = restaurants.find((item) => item.id === restaurantId);
  if (!restaurant) {
    document.body.innerHTML = '<main><h1>Restaurant not found</h1><p>Please go back and select a valid restaurant.</p><a href="index.html">Back to restaurants</a></main>';
    return;
  }

  renderRestaurantDetails(restaurant);
  populateForm(restaurant);

  const form = document.getElementById('reservation-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const partySize = document.getElementById('party-size').value;
    const timeSlot = document.getElementById('time-slot').value;
    const bidAmount = document.getElementById('bid-amount').value;

    if (!partySize || !timeSlot || !bidAmount) {
      return;
    }

    showConfirmation(restaurant, partySize, timeSlot, bidAmount);
    form.reset();
  });
}

function renderSavedReservation(reservation) {
  const content = document.getElementById('reservation-content');
  content.innerHTML = `
    <div class="card">
      <h2>${reservation.restaurantName}</h2>
      <p><strong>Reservation ID:</strong> ${reservation.reservationId}</p>
      <p><strong>Party size:</strong> ${reservation.partySize}</p>
      <p><strong>Time:</strong> ${reservation.timeSlot}</p>
      <p><strong>Bid amount:</strong> $${reservation.bidAmount}</p>
      <p><strong>Saved:</strong> ${new Date(reservation.savedAt).toLocaleString()}</p>
      <button id="relist-button" class="button">Relist reservation</button>
    </div>
  `;

  document.getElementById('relist-button').addEventListener('click', () => {
    clearSavedReservation();
    content.innerHTML = `
      <div class="card">
        <h2>Reservation Relisted</h2>
        <p>Your reservation has been removed from the current list.</p>
        <p><a href="index.html" class="button">Browse restaurants</a></p>
      </div>
    `;
  });
}

function initMyReservationsPage() {
  const reservation = getSavedReservation();
  const content = document.getElementById('reservation-content');
  if (!reservation) {
    content.innerHTML = `
      <div class="card">
        <h2>No current reservation</h2>
        <p>You do not have a saved reservation right now.</p>
        <p><a href="index.html" class="button">Browse restaurants</a></p>
      </div>
    `;
    return;
  }

  renderSavedReservation(reservation);
}

function getReservationsForRestaurant(restaurantId) {
  const saved = getSavedReservation();
  const reservations = sampleReservations.filter((item) => item.restaurantId === restaurantId);
  if (saved && saved.restaurantId === restaurantId) {
    reservations.unshift({
      id: saved.reservationId,
      restaurantId: saved.restaurantId,
      timeSlot: saved.timeSlot,
      partySize: Number(saved.partySize),
      bidAmount: Number(saved.bidAmount),
      isCurrent: true
    });
  }
  return reservations;
}

function renderOwnerView(restaurant) {
  const content = document.getElementById('owner-content');
  const reservations = getReservationsForRestaurant(restaurant.id);
  const reservedTimes = new Set(reservations.map((item) => item.timeSlot));
  const openSlots = restaurant.times.filter((time) => !reservedTimes.has(time));

  content.innerHTML = `
    <div class="card">
      <h2>${restaurant.name}</h2>
      <p><strong>Minimum deposit:</strong> $${restaurant.deposit.toFixed(2)}</p>
      <p><strong>Open spots:</strong></p>
      <ul class="info-list">
        ${openSlots.length > 0 ? openSlots.map((time) => `<li>${time}</li>`).join('') : '<li>No open spots available</li>'}
      </ul>
    </div>
  `;

  const reservationsHtml = reservations.length > 0
    ? reservations.map((reservation) => `
        <article class="card">
          <h3>${reservation.timeSlot}</h3>
          <p><strong>Party:</strong> ${reservation.partySize}</p>
          <p><strong>Bid:</strong> $${reservation.bidAmount.toFixed(2)}</p>
          <p><strong>ID:</strong> ${reservation.id}</p>
          ${reservation.isCurrent ? '<p><em>Current saved reservation</em></p>' : ''}
        </article>
      `).join('')
    : '<div class="card"><p>No existing reservations yet.</p></div>';

  content.innerHTML += `
    <div class="card">
      <h2>Existing reservations</h2>
      ${reservationsHtml}
    </div>
  `;
}

function initOwnerPage() {
  const restaurantId = getQueryParam('id');
  const restaurant = restaurants.find((item) => item.id === restaurantId);
  const content = document.getElementById('owner-content');
  if (!restaurant || !content) {
    document.body.innerHTML = '<main><h1>Restaurant not found</h1><p>Please go back and select a valid restaurant.</p><a href="index.html">Back to restaurants</a></main>';
    return;
  }

  renderOwnerView(restaurant);
}

if (document.getElementById('restaurant-details')) {
  initReservationPage();
} else if (document.getElementById('reservation-content')) {
  initMyReservationsPage();
} else if (document.getElementById('owner-content')) {
  initOwnerPage();
}

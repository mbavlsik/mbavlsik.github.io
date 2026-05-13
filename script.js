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

function showConfirmation(restaurant, partySize, timeSlot, bidAmount) {
  const confirmation = document.getElementById('confirmation');
  confirmation.classList.remove('hidden');
  confirmation.innerHTML = `
    <h2>Reservation Confirmed</h2>
    <p>Your reservation at <strong>${restaurant.name}</strong> is confirmed.</p>
    <p><strong>Party size:</strong> ${partySize}</p>
    <p><strong>Time:</strong> ${timeSlot}</p>
    <p><strong>Bid amount:</strong> $${Number(bidAmount).toFixed(2)}</p>
    <p><strong>Reservation ID:</strong> ${generateReservationId()}</p>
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

initReservationPage();

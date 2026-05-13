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
      ${restaurantImageHtml(restaurant)}
      <h1>${restaurant.name}</h1>
      <p>${restaurant.description}</p>
      <p><strong>Minimum deposit:</strong> $${restaurant.deposit.toFixed(2)}</p>
    </div>
  `;
}

function formatSlotLabel(slot) {
  return `${slot.date} at ${slot.time}`;
}

function restaurantImageHtml(restaurant) {
  return restaurant && restaurant.image
    ? `<div class="card-image"><img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-image"></div>`
    : '';
}

function serializeSlot(slot) {
  return `${slot.date}|${slot.time}`;
}

function parseSlotValue(value) {
  const [date, time] = value.split('|');
  return { date, time };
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

  restaurant.slots.forEach((slot) => {
    const option = document.createElement('option');
    option.value = serializeSlot(slot);
    option.textContent = formatSlotLabel(slot);
    timeSlot.appendChild(option);
  });
}

function updateTotalDeposit() {
  const partySize = Number(document.getElementById('party-size').value) || 0;
  const depositAmount = Number(document.getElementById('deposit-amount').value) || 0;
  const total = partySize * depositAmount;
  const totalDisplay = document.getElementById('total-deposit');
  if (totalDisplay) {
    totalDisplay.textContent = `$${total.toFixed(2)}`;
  }
  return total;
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

function loadRestaurantConfig(restaurantId) {
  const data = localStorage.getItem(`restaurant-config-${restaurantId}`);
  return data ? JSON.parse(data) : null;
}

function saveRestaurantConfig(restaurantId, config) {
  localStorage.setItem(`restaurant-config-${restaurantId}`, JSON.stringify(config));
}

function getRestaurantDeposit(restaurant) {
  const config = loadRestaurantConfig(restaurant.id || restaurant);
  const depositFromConfig = config && config.deposit !== undefined ? Number(config.deposit) : NaN;
  const depositFromRestaurant = restaurant.deposit !== undefined ? Number(restaurant.deposit) : NaN;
  return Number.isFinite(depositFromConfig) ? depositFromConfig : (Number.isFinite(depositFromRestaurant) ? depositFromRestaurant : 0);
}

function showError(message) {
  const confirmation = document.getElementById('confirmation');
  confirmation.classList.remove('hidden');
  confirmation.innerHTML = `
    <div class="card error-card">
      <h2>Submission error</h2>
      <p>${message}</p>
    </div>
  `;
}

function showConfirmation(restaurant, partySize, slotValue, depositAmount, totalDeposit) {
  const slot = parseSlotValue(slotValue);
  const reservationId = generateReservationId();
  const reservation = {
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    restaurantImage: restaurant.image,
    partySize,
    date: slot.date,
    time: slot.time,
    depositAmount: Number(depositAmount).toFixed(2),
    totalDeposit: Number(totalDeposit).toFixed(2),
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
    <p><strong>Date:</strong> ${reservation.date}</p>
    <p><strong>Time:</strong> ${reservation.time}</p>
    <p><strong>Per-person deposit:</strong> $${reservation.depositAmount}</p>
    <p><strong>Total deposit:</strong> $${reservation.totalDeposit}</p>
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

  restaurant.deposit = getRestaurantDeposit(restaurant);
  renderRestaurantDetails(restaurant);
  const minDepositDisplay = document.getElementById('min-deposit');
  if (minDepositDisplay) {
    minDepositDisplay.textContent = restaurant.deposit.toFixed(2);
  }
  populateForm(restaurant);

  const partySizeSelect = document.getElementById('party-size');
  const depositInput = document.getElementById('deposit-amount');
  if (partySizeSelect) {
    partySizeSelect.addEventListener('change', updateTotalDeposit);
  }
  if (depositInput) {
    depositInput.addEventListener('input', updateTotalDeposit);
  }
  updateTotalDeposit();

  const form = document.getElementById('reservation-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const partySize = Number(document.getElementById('party-size').value);
    const timeSlot = document.getElementById('time-slot').value;
    const depositAmount = Number(document.getElementById('deposit-amount').value);

    if (!partySize || !timeSlot || !depositAmount) {
      return;
    }

    if (depositAmount < restaurant.deposit) {
      showError(`Deposit amount must be at least $${restaurant.deposit.toFixed(2)} per person.`);
      return;
    }

    const totalDeposit = partySize * depositAmount;
    showConfirmation(restaurant, partySize, timeSlot, depositAmount, totalDeposit);
    form.reset();
    updateTotalDeposit();
  });
}

function renderSavedReservation(reservation) {
  const content = document.getElementById('reservation-content');
  content.innerHTML = `
    <div class="card">
      ${reservation.restaurantImage ? `<div class="card-image"><img src="${reservation.restaurantImage}" alt="${reservation.restaurantName}" class="restaurant-image"></div>` : ''}
      <h2>${reservation.restaurantName}</h2>
      <p><strong>Reservation ID:</strong> ${reservation.reservationId}</p>
      <p><strong>Party size:</strong> ${reservation.partySize}</p>
      <p><strong>Date:</strong> ${reservation.date}</p>
      <p><strong>Time:</strong> ${reservation.time}</p>
      <p><strong>Per-person deposit:</strong> $${Number(reservation.depositAmount || reservation.depositAmount).toFixed(2)}</p>
      <p><strong>Total deposit:</strong> $${Number(reservation.totalDeposit || (reservation.depositAmount && reservation.partySize ? reservation.depositAmount * reservation.partySize : 0)).toFixed(2)}</p>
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
      date: saved.date,
      time: saved.time,
      partySize: Number(saved.partySize),
      depositAmount: Number(saved.depositAmount),
      isCurrent: true
    });
  }
  return reservations;
}

function renderOwnerView(restaurant) {
  const content = document.getElementById('owner-content');
  const currentDeposit = getRestaurantDeposit(restaurant.id);
  restaurant.deposit = currentDeposit;
  const reservations = getReservationsForRestaurant(restaurant.id);
  const reservedSlots = new Set(reservations.map((item) => serializeSlot({ date: item.date, time: item.time })));
  const openSlots = restaurant.slots.filter((slot) => !reservedSlots.has(serializeSlot(slot)));

  content.innerHTML = `
    <div class="card">
      ${restaurantImageHtml(restaurant)}
      <h2>${restaurant.name}</h2>
      <label for="deposit-input">Minimum deposit amount</label>
      <input id="deposit-input" type="number" min="${currentDeposit.toFixed(2)}" step="0.5" value="${currentDeposit.toFixed(2)}">
      <button id="save-deposit" class="button">Save minimum</button>
      <p class="muted">This value is enforced on the guest reservation page. We recommend setting this to 105% of a given date's average spend per person.</p>
    </div>

    <div class="owner-sections">
      <div class="card">
        <h2>Open spots</h2>
        <div class="card-list">
          ${openSlots.length > 0 ? openSlots.map((slot) => `
            <article class="card slot-card">
              <h3>${formatSlotLabel(slot)}</h3>
              <p>Available</p>
            </article>
          `).join('') : '<div class="card"><p>No open spots available</p></div>'}
        </div>
      </div>

      <div class="card">
        <h2>Existing reservations</h2>
        ${reservations.length > 0
          ? reservations.map((reservation) => `
              <article class="card">
                <h3>${formatSlotLabel({ date: reservation.date, time: reservation.time })}</h3>
                <p><strong>Party:</strong> ${reservation.partySize}</p>
                <p><strong>Per-person deposit:</strong> $${(reservation.bidAmount || reservation.depositAmount).toFixed(2)}</p>
                <p><strong>Total deposit:</strong> $${((reservation.bidAmount || reservation.depositAmount) * reservation.partySize).toFixed(2)}</p>
                <p><strong>ID:</strong> ${reservation.id}</p>
                ${reservation.isCurrent ? '<p><em>Current saved reservation</em></p>' : ''}
              </article>
            `).join('')
          : '<div class="card"><p>No existing reservations yet.</p></div>'}
      </div>
    </div>
  `;

  document.getElementById('save-deposit').addEventListener('click', () => {
    const newDeposit = Number(document.getElementById('deposit-input').value);
    if (Number.isNaN(newDeposit) || newDeposit < 0) {
      return;
    }
    saveRestaurantConfig(restaurant.id, { deposit: newDeposit });
    renderOwnerView(restaurant);
  });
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

document.addEventListener('DOMContentLoaded', () => {
  // Sample calendar items
  const calendarGrid = document.getElementById('calendarGrid');
  const sample = [
    { time: '08:30', title: 'Intro Lesson — Steve (2 pax)' },
    { time: '10:30', title: 'Guided Tour — Hudson Cove (6 pax)' },
    { time: '13:00', title: 'Rental Pickup — Johnson (1 kayak)' },
    { time: '15:30', title: 'Couples Sunset Tour (2 pax)' }
  ];

  sample.forEach(s => {
    const card = document.createElement('div');
    card.className = 'calendar-item';
    card.innerHTML = `<strong>${s.time}</strong><div>${s.title}</div>`;
    calendarGrid.appendChild(card);
  });

  // Dashboard stats (could be dynamic later)
  document.getElementById('statBookings').textContent = 12;
  document.getElementById('statAvailable').textContent = 4;
  document.getElementById('todayCount').textContent = 12;

  // Reservation form
  const form = document.getElementById('reservationForm');
  const msg = document.getElementById('formMessage');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;

    if (!name || !date || !time) {
      msg.textContent = 'Please complete required fields.';
      msg.style.color = '#d9534f';
      return;
    }

    // Simulate save
    msg.textContent = 'Reservation saved (prototype).';
    msg.style.color = '#137a56';
    form.reset();

    setTimeout(() => {
      msg.textContent = '';
    }, 2500);
  });

  // Quick handlers
  document.getElementById('newReservationBtn').addEventListener('click', () => {
    document.getElementById('custName').focus();
    window.scrollTo({ top: 500, behavior: 'smooth' });
  });

  document.getElementById('clearForm').addEventListener('click', () => {
    form.reset();
    msg.textContent = '';
  });

  // Sidebar nav toggles (simple)
  document.querySelectorAll('.side-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.side-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

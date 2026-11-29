const modal = document.getElementById('bookingModal');
const bookingForm = document.getElementById('bookingForm');
const serviceSelect = document.getElementById('serviceSelect');
const dateInput = document.getElementById('appointmentDate');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 3200);
}
function openBooking(service = '', doctor = '') {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (service) serviceSelect.value = service;
  if (doctor) {
    const notes = bookingForm.elements.notes;
    notes.value = `Preferred doctor: ${doctor}`;
  }
  setTimeout(() => bookingForm.elements.patient.focus(), 100);
}
function closeBooking() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-booking]').forEach(button => button.addEventListener('click', () => openBooking()));
document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', closeBooking));
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeBooking(); closeServiceDetails(); } });
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
  const service = button.dataset.service;
  openBooking(service);
}));

const serviceModal = document.getElementById('serviceModal');
const serviceDetails = {
  'General Medicine': {
    description: 'Your first stop for everyday health concerns, routine checkups, preventive care, and guidance when you are not feeling your best.',
    treatments: ['Routine health checkups', 'Fever, flu and infections', 'Blood pressure monitoring', 'Diabetes health guidance', 'Preventive health advice'],
    doctor: 'Dr. Sarah Ahmed',
    specialty: 'General Physician'
  },
  'Cardiology': {
    description: 'Specialist care focused on the heart and circulation, including risk assessment, monitoring, and support for heart-related concerns.',
    treatments: ['Heart health assessment', 'Blood pressure review', 'Cholesterol risk guidance', 'ECG referral and review', 'Lifestyle and prevention advice'],
    doctor: 'Dr. Ali Hassan',
    specialty: 'Cardiologist'
  },
  'Neurology': {
    description: 'Evaluation and care for conditions involving the brain, spinal cord, and nervous system, with attention to symptoms and ongoing support.',
    treatments: ['Headache and migraine review', 'Nerve-related symptoms', 'Dizziness assessment', 'Memory concern evaluation', 'Neurological follow-up'],
    doctor: 'Dr. Omar Malik',
    specialty: 'Neurologist'
  },
  'Pediatrics': {
    description: 'Friendly healthcare for infants, children, and teenagers, supporting healthy growth and helping families manage common childhood illnesses.',
    treatments: ['Child wellness checkups', 'Growth and development review', 'Vaccination guidance', 'Common childhood illnesses', 'Nutrition and parenting advice'],
    doctor: 'Dr. Ayesha Khan',
    specialty: 'Pediatrician'
  },
  'Dermatology': {
    description: 'Care for skin, hair, and nail concerns, with assessment and treatment guidance tailored to each patient.',
    treatments: ['Acne and blemish assessment', 'Eczema and rashes', 'Hair and scalp concerns', 'Skin allergy evaluation', 'Skin health guidance'],
    doctor: 'Dr. Hira Siddiqui',
    specialty: 'Dermatologist'
  },
  'Diagnostics': {
    description: 'Diagnostic testing and screening information to help patients and clinicians understand health concerns and plan appropriate next steps.',
    treatments: ['Routine lab test information', 'Blood test screening', 'Health screening packages', 'Test preparation guidance', 'Report collection guidance'],
    doctor: 'Dr. Usman Raza',
    specialty: 'Diagnostics Consultant'
  }
};

function openServiceDetails(serviceName) {
  const info = serviceDetails[serviceName];
  if (!info) return;
  document.getElementById('serviceModalTitle').innerHTML = `${serviceName} <em>department.</em>`;
  document.getElementById('serviceDescription').textContent = info.description;
  document.getElementById('serviceTreatments').innerHTML = info.treatments.map(item => `<li>${item}</li>`).join('');
  document.getElementById('relatedDoctor').innerHTML = `<span class="doctor-avatar">✚</span><div><strong>${info.doctor}</strong><small>${info.specialty}</small></div>`;
  serviceModal.classList.add('open');
  serviceModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeServiceDetails() {
  serviceModal.classList.remove('open');
  serviceModal.setAttribute('aria-hidden', 'true');
  if (!modal.classList.contains('open')) document.body.style.overflow = '';
}
document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => openServiceDetails(button.dataset.service));
});
document.querySelectorAll('[data-close-service]').forEach(button => button.addEventListener('click', closeServiceDetails));

document.querySelectorAll('[data-doctor]').forEach(button => button.addEventListener('click', () => {
  openBooking('', button.dataset.doctor);
}));
dateInput.min = new Date().toISOString().split('T')[0];

bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const data = Object.fromEntries(new FormData(bookingForm).entries());
  const reference = 'MC' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('bookingFeedback').textContent = `Request received! Your demo reference is ${reference}.`;
  showToast(`Appointment request submitted — ${reference}`);
  bookingForm.reset();
  dateInput.min = new Date().toISOString().split('T')[0];
  setTimeout(closeBooking, 2400);
});

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  document.getElementById('contactFeedback').textContent = 'Thank you! Your demo message has been received.';
  event.currentTarget.reset();
  showToast('Your message was submitted successfully!');
});

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => mainNav.classList.toggle('show'));
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mainNav.classList.remove('show')));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));


// Lab Test Information: search and expandable details
const labSearch = document.getElementById('labTestSearch');
const labCards = [...document.querySelectorAll('.lab-test-card')];
const labNoResults = document.getElementById('labNoResults');

if (labSearch) {
  labSearch.addEventListener('input', () => {
    const query = labSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    labCards.forEach(card => {
      const searchableText = `${card.dataset.testSearch || ''} ${card.textContent}`.toLowerCase();
      const matches = searchableText.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount++;
    });
    if (labNoResults) labNoResults.hidden = visibleCount !== 0;
  });
}

document.querySelectorAll('.lab-detail-btn').forEach(button => {
  button.addEventListener('click', () => {
    const details = button.nextElementSibling;
    const isOpening = details.hidden;
    details.hidden = !isOpening;
    button.setAttribute('aria-expanded', String(isOpening));
    button.innerHTML = isOpening ? 'Hide details <span>↑</span>' : 'View details <span>↗</span>';
  });
});

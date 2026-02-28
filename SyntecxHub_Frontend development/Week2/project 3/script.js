// Requirement: Handle open/close logic via JavaScript
const openBtn = document.getElementById('openModal');
const closeX = document.getElementById('closeModal');
const doneBtn = document.getElementById('doneBtn');
const modalOverlay = document.getElementById('modalOverlay');

// Open function
openBtn.addEventListener('click', () => {
    modalOverlay.style.display = 'flex';
});

// Close function
const closeModal = () => {
    modalOverlay.style.display = 'none';
};

// Requirement: Close options (X button and footer button)
closeX.addEventListener('click', closeModal);
doneBtn.addEventListener('click', closeModal);

// Requirement: Close option (Clicking the overlay background)
window.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});
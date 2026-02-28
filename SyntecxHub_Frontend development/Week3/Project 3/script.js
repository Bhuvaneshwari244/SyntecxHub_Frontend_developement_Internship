const tabBtns = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        // Show the targeted content section
        const target = document.querySelector(btn.dataset.target);
        target.classList.add('active');
    });
});
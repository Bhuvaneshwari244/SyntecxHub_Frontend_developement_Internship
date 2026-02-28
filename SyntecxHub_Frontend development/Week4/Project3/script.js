const toggleSwitch = document.querySelector('#checkbox');
const currentTheme = localStorage.getItem('theme'); // Requirement: Save mode in localStorage [cite: 266]

// Check for existing preference on load
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark'); // [cite: 266]
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light'); // [cite: 266]
    }    
}

toggleSwitch.addEventListener('change', switchTheme, false);
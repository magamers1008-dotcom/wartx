// Windows 7 Clone JavaScript

// Boot screen animation
function startBootSequence() {
    const progressFill = document.querySelector('.progress-fill');
    const bootScreen = document.getElementById('boot-screen');
    const desktop = document.getElementById('desktop');

    let progress = 0;
    const bootInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;

        progressFill.style.width = progress + '%';

        if (progress >= 100) {
            clearInterval(bootInterval);
            setTimeout(() => {
                bootScreen.style.display = 'none';
                desktop.style.display = 'block';
                initializeDesktop();
            }, 500);
        }
    }, 100);
}

// Desktop initialization
function initializeDesktop() {
    setupClock();
    setupDesktopIcons();
    setupWindowControls();
}

// Clock functionality
function setupClock() {
    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('date');

    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
        const dateString = now.toLocaleDateString('en-US', {
            month: 'numeric',
            day: 'numeric',
            year: 'numeric'
        });

        clockElement.textContent = timeString;
        dateElement.textContent = dateString;
    }

    updateClock();
    setInterval(updateClock, 1000);
}

// Desktop icons functionality
function setupDesktopIcons() {
    const icons = document.querySelectorAll('.desktop-icon');

    icons.forEach(icon => {
        icon.addEventListener('click', () => {
            const windowId = icon.getAttribute('data-window');
            openWindow(windowId);
        });

        // Double-click support
        let clickCount = 0;
        icon.addEventListener('click', () => {
            clickCount++;
            setTimeout(() => {
                if (clickCount === 1) {
                    // Single click - could add selection logic here
                }
                clickCount = 0;
            }, 300);
        });
    });
}

// Window management
function openWindow(windowId) {
    const windowElement = document.getElementById(windowId + '-window');
    if (windowElement) {
        windowElement.style.display = 'block';
        bringToFront(windowElement);

        // Load content for special windows
        if (windowId === 'calculator') {
            loadCalculator(windowElement);
        } else if (windowId === 'tictactoe') {
            loadTicTacToe(windowElement);
        }
    }
}

function closeWindow(windowElement) {
    windowElement.style.display = 'none';
}

function minimizeWindow(windowElement) {
    windowElement.style.display = 'none';
    // In a real implementation, this would add to taskbar
}

function bringToFront(windowElement) {
    const windows = document.querySelectorAll('.window');
    let maxZ = 100;

    windows.forEach(win => {
        const currentZ = parseInt(win.style.zIndex) || 100;
        if (currentZ >= maxZ) maxZ = currentZ + 1;
    });

    windowElement.style.zIndex = maxZ;
}

// Window controls
function setupWindowControls() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('window-close')) {
            const windowElement = e.target.closest('.window');
            closeWindow(windowElement);
        } else if (e.target.classList.contains('window-minimize')) {
            const windowElement = e.target.closest('.window');
            minimizeWindow(windowElement);
        } else if (e.target.classList.contains('window-maximize')) {
            const windowElement = e.target.closest('.window');
            toggleMaximize(windowElement);
        }
    });

    // Window dragging
    let isDragging = false;
    let dragOffset = { x: 0, y: 0 };
    let draggedWindow = null;

    document.addEventListener('mousedown', (e) => {
        if (e.target.closest('.window-titlebar')) {
            draggedWindow = e.target.closest('.window');
            isDragging = true;

            const rect = draggedWindow.getBoundingClientRect();
            dragOffset.x = e.clientX - rect.left;
            dragOffset.y = e.clientY - rect.top;

            bringToFront(draggedWindow);
        }
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging && draggedWindow) {
            const newX = e.clientX - dragOffset.x;
            const newY = e.clientY - dragOffset.y;

            draggedWindow.style.left = newX + 'px';
            draggedWindow.style.top = newY + 'px';
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        draggedWindow = null;
    });
}

function toggleMaximize(windowElement) {
    if (windowElement.classList.contains('maximized')) {
        windowElement.classList.remove('maximized');
        windowElement.style.width = '600px';
        windowElement.style.height = '400px';
        windowElement.style.left = '200px';
        windowElement.style.top = '100px';
    } else {
        windowElement.classList.add('maximized');
        windowElement.style.width = '100vw';
        windowElement.style.height = 'calc(100vh - 40px)';
        windowElement.style.left = '0';
        windowElement.style.top = '0';
    }
}

// Load calculator into window
function loadCalculator(windowElement) {
    const content = windowElement.querySelector('.window-content');
    if (!content.querySelector('.calculator')) {
        fetch('calculator.html')
            .then(response => response.text())
            .then(html => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');
                const calculator = doc.querySelector('.calculator');
                content.innerHTML = '';
                content.appendChild(calculator);
            });
    }
}

// Load tic-tac-toe into window
function loadTicTacToe(windowElement) {
    const content = windowElement.querySelector('.window-content');
    if (!content.querySelector('.game')) {
        fetch('tictactoe.html')
            .then(response => response.text())
            .then(html => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');
                const game = doc.querySelector('.game');
                content.innerHTML = '';
                content.appendChild(game);
            });
    }
}

// Start the application
document.addEventListener('DOMContentLoaded', () => {
    startBootSequence();
});
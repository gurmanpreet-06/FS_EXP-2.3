// --------------------
// DOM references
// --------------------
const svg = document.getElementById("svgCanvas");
const countEl = document.getElementById("count");
const undoBtn = document.getElementById("undoBtn");
const clearBtn = document.getElementById("clearBtn");
const colorButtons = document.querySelectorAll(".color-btn");

// --------------------
// State
// --------------------
let circles = [];
let currentColor = "#000000"; // default blue

// --------------------
// Color palette logic
// --------------------
colorButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        colorButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentColor = btn.dataset.color;
    });
});

// ----------------------------------
// Helper: mouse position relative SVG
// ----------------------------------
function getMousePosition(event) {
    const rect = svg.getBoundingClientRect();
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

// --------------------
// Draw circle on click
// --------------------
svg.addEventListener("click", (event) => {
    const { x, y } = getMousePosition(event);

    const circle = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle"
    );

    circle.setAttribute("cx", x);
    circle.setAttribute("cy", y);
    circle.setAttribute("r", 10);
    circle.setAttribute("fill", currentColor);

    svg.appendChild(circle);
    circles.push(circle);

    updateUI();
});

// --------------------
// Undo last circle
// --------------------
undoBtn.addEventListener("click", () => {
    if (!circles.length) return;

    svg.removeChild(circles.pop());
    updateUI();
});

// --------------------
// Clear all circles
// --------------------
clearBtn.addEventListener("click", () => {
    if (!circles.length) return;

    // Remove all circles from SVG
    circles.forEach(circle => svg.removeChild(circle));

    // Reset state
    circles = [];

    updateUI();
});

// --------------------
// UI updates
// --------------------
function updateUI() {
    countEl.textContent = circles.length;
    undoBtn.disabled = circles.length === 0;
    clearBtn.disabled = circles.length === 0;
}

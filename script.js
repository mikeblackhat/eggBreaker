let health = 1000000;
const healthDisplay = document.getElementById('health-display');
const egg = document.getElementById('egg');
const eggImg = document.getElementById('egg-img');
const cheatBtn = document.getElementById('cheat-btn');
const tools = document.querySelectorAll('.tool-btn');
let currentDamage = 1;
let currentToolConfig = { name: 'hand', icon: '👋' };
let isBroken = false;

// Tool selection
tools.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove selected class from all
        tools.forEach(b => b.classList.remove('selected'));
        // Add to clicked
        btn.classList.add('selected');

        // Update current damage
        currentDamage = parseInt(btn.dataset.damage);
        currentToolConfig = {
            name: btn.dataset.tool,
            icon: btn.querySelector('.icon').textContent
        };
    });
});

// Select first tool by default
if (tools.length > 0) {
    tools[0].click();
}

// Egg click handler
egg.addEventListener('click', (e) => {
    if (health <= 0 || isBroken) return;

    takeDamage(currentDamage, e.clientX, e.clientY);
    animateEgg();
    createFloatingText(currentDamage, e.clientX, e.clientY);
});

// Cheat button handler
cheatBtn.addEventListener('click', (e) => {
    if (health <= 0 || isBroken) return;

    // Insta-kill
    takeDamage(health, e.clientX, e.clientY);
    createFloatingText("CRITICAL!", e.clientX, e.clientY);
});

function takeDamage(amount, x, y) {
    health = Math.max(0, health - amount);
    updateHealthDisplay();

    // Check for win
    if (health === 0 && !isBroken) {
        crackEgg();
    }
}

function updateHealthDisplay() {
    healthDisplay.textContent = health.toLocaleString();
}

function animateEgg() {
    // Remove class to reset animation
    egg.classList.remove('shake');
    // Trigger reflow
    void egg.offsetWidth;
    // Add class back
    egg.classList.add('shake');
}

function createFloatingText(content, x, y) {
    const el = document.createElement('div');
    el.classList.add('floating-text');
    el.textContent = typeof content === 'number' ? `-${content}` : content;

    // Add randomness to position
    const randomX = (Math.random() - 0.5) * 40;

    el.style.left = `${x + randomX}px`;
    el.style.top = `${y - 40}px`;

    document.body.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, 800);
}

function crackEgg() {
    isBroken = true;
    eggImg.src = "broken_brown_egg.png";
    egg.style.cursor = "default";
    egg.classList.remove('shake');

    // Victory effects
    healthDisplay.textContent = "DONE! 🎉";
    healthDisplay.style.color = "#4fd1c5";

    // Confetti simple effect (optional, or just text)
}

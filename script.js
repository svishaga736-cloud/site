let isLogin = true;
let selectedSlotId = null;

// 1. Live Availability (Home Page)
const ticker = document.getElementById('liveCounter');
if (ticker) {
    setInterval(() => {
        const count = Math.floor(Math.random() * 12) + 6;
        ticker.innerText = `● ${count} Spots Available`;
    }, 5000);
}

// 2. Interactive Auth Toggle
function toggleAuth() {
    isLogin = !isLogin;
    document.getElementById('authTitle').innerText = isLogin ? "Welcome Back" : "Join ParkX";
    document.getElementById('nameBox').style.display = isLogin ? "none" : "block";
    document.getElementById('submitBtn').innerText = isLogin ? "Sign In" : "Register";
    document.getElementById('toggleText').innerText = isLogin ? "New to ParkX?" : "Already have an account?";
}

const authForm = document.getElementById('authForm');
if (authForm) {
    authForm.onsubmit = (e) => {
        e.preventDefault();
        const user = document.getElementById('email').value;
        const name = !isLogin ? document.getElementById('regName').value : user.split('@')[0];
        localStorage.setItem('user', JSON.stringify({ name, email: user }));
        localStorage.setItem('loggedIn', 'true');
        location.href = 'index.html';
    };
}

// 3. Interactive Slot Map
const grid = document.getElementById('parkingGrid');
if (grid) {
    const occupied = [3, 7, 12, 15, 18]; // Simulated booked spots
    for (let i = 1; i <= 24; i++) {
        const slot = document.createElement('div');
        const isOccupied = occupied.includes(i);
        slot.className = `slot ${isOccupied ? 'occupied' : 'available'}`;
        slot.innerHTML = `P-${i < 10 ? '0' + i : i}`;

        if (!isOccupied) {
            slot.onclick = () => {
                document.querySelectorAll('.slot').forEach(s => s.classList.remove('selected'));
                slot.classList.add('selected');
                selectedSlotId = i;
                document.getElementById('selSlot').innerText = `Slot P-${i}`;
                document.getElementById('bookBtn').disabled = false;
                updateTotal();
            };
        }
        grid.appendChild(slot);
    }
}

function updateTotal() {
    const hours = document.getElementById('duration').value;
    document.getElementById('totalCost').innerText = `$${hours}`;
}

function handleBooking() {
    const plate = document.getElementById('plate').value;
    if (!plate) return alert("Please enter your vehicle plate number!");
    
    document.getElementById('bookBtn').innerText = "Processing...";
    setTimeout(() => {
        alert(`Success! Spot P-${selectedSlotId} is now reserved for vehicle ${plate}.`);
        location.href = 'index.html';
    }, 1500);
}

// 4. Global Session Logic
document.addEventListener('DOMContentLoaded', () => {
    const loggedIn = localStorage.getItem('loggedIn');
    const userData = JSON.parse(localStorage.getItem('user'));
    const navRight = document.getElementById('navAuth');

    if (loggedIn === 'true' && userData && navRight) {
        navRight.innerHTML = `
            <div style="display:flex; align-items:center; gap:15px;">
                <strong style="color:var(--dark)">Hi, ${userData.name}</strong>
                <button onclick="handleLogout()" class="btn-nav" style="background:#fee2e2; color:#ef4444; border:none; padding:8px 15px; border-radius:8px; cursor:pointer;">Logout</button>
            </div>
        `;
    }
});

function handleLogout() {
    localStorage.clear();
    location.reload();
}

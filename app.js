// Countdown Timer
function startCountdown() {
    let time = 1 * 60 * 60 + 45 * 60 + 22; // 1 hour, 45 minutes, 22 seconds
    
    function updateTimer() {
        const hours = Math.floor(time / 3600);
        const minutes = Math.floor((time % 3600) / 60);
        const seconds = time % 60;
        
        const timerString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        document.getElementById('main-timer').textContent = timerString;
        document.getElementById('emergency-timer').textContent = timerString;
        
        if (time > 0) {
            time--;
            setTimeout(updateTimer, 1000);
        } else {
            // Reset timer when it ends
            time = 1 * 60 * 60 + 45 * 60 + 22;
        }
    }
    updateTimer();
}

// Live User Counter
function updateLiveUsers() {
    let users = 2458;
    setInterval(() => {
        users += Math.floor(Math.random() * 5);
        document.getElementById('liveUsers').textContent = users.toLocaleString();
    }, 4000);
}

// Investment Ticker
function createInvestmentTicker() {
    const investments = [
        "🔥 Raj from Delhi invested ₹5,000",
        "⭐ Priya from Mumbai invested ₹2,000",
        "🚀 Amit from Bangalore invested ₹10,000",
        "💎 Sneha from Chennai invested ₹1,000",
        "🎯 Rohit from Kolkata invested ₹5,000",
        "🌟 Anjali from Hyderabad invested ₹500",
        "⚡ Karan from Pune invested ₹20,000",
        "💫 Neha from Ahmedabad invested ₹2,500"
    ];
    
    const container = document.getElementById('ticker');
    
    // Duplicate investments for seamless loop
    const allInvestments = [...investments, ...investments];
    
    allInvestments.forEach(inv => {
        const span = document.createElement('span');
        span.style.marginRight = '50px';
        span.style.whiteSpace = 'nowrap';
        span.textContent = inv;
        container.appendChild(span);
    });
}

// FAQ Toggle
function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('i');
    
    if (answer.style.display === 'block') {
        answer.style.display = 'none';
        icon.style.transform = 'rotate(0deg)';
    } else {
        answer.style.display = 'block';
        icon.style.transform = 'rotate(180deg)';
    }
}

// Scroll to Plans
function scrollToPlans() {
    document.getElementById('plans').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// WhatsApp Function
function openWhatsApp() {
    const phone = "919876543210"; // Replace with your number
    const message = "Hello! I'm interested in Bharat Mining investment plans. Please provide more details.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Modal Functions
function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
}

function showSignup() {
    document.getElementById('signupModal').style.display = 'block';
}

function closeModals() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('signupModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
}

// Form submission
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('🎉 Account created successfully! ₹50 bonus has been credited to your account. Check your email for verification.');
    closeModals();
    // Redirect to dashboard after successful signup
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 2000);
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Login successful! Redirecting to your dashboard...');
    closeModals();
    window.location.href = 'dashboard.html';
});

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    startCountdown();
    updateLiveUsers();
    createInvestmentTicker();
    
    // Add some interactive effects
    const planCards = document.querySelectorAll('.plan-card');
    planCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('popular')) {
                this.style.transform = 'translateY(0) scale(1)';
            } else {
                this.style.transform = 'scale(1.05)';
            }
        });
    });
});

// Add some visual effects
function addParticleEffect() {
    const particlesContainer = document.createElement('div');
    particlesContainer.style.position = 'fixed';
    particlesContainer.style.top = '0';
    particlesContainer.style.left = '0';
    particlesContainer.style.width = '100%';
    particlesContainer.style.height = '100%';
    particlesContainer.style.pointerEvents = 'none';
    particlesContainer.style.zIndex = '1';
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(34, 197, 94, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `floatParticle ${5 + Math.random() * 10}s infinite`;
        particlesContainer.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% { transform: translateY(0) translateX(0); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(-100vh) translateX(20px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Uncomment the line below if you want particle effects (might be heavy on mobile)
// addParticleEffect();
const statusDisplay = document.getElementById('status');
const subscriptionForm = document.getElementById('subscription-form');
const emailInput = document.getElementById('email');

// Function to fetch the current status
async function fetchStatus() {
    try {
        const response = await fetch('/api/status');
        const data = await response.json();
        statusDisplay.textContent = data.hasfucked ? 'Si' : 'No';
    } catch (error) {
        console.error('Error fetching status:', error);
    }
}

// Function to handle subscription form submission
async function handleSubscription(event) {
    event.preventDefault();
    const email = emailInput.value;

    try {
        const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email }),
        });

        if (response.ok) {
            alert('Te haz suscrito, te aviso si cambia la cosa.');
            emailInput.value = '';
        } else {
            alert('no te pudistes subscribir pipipi.');
        }
    } catch (error) {
        console.error('Error subscribing:', error);
    }
}

// Event listeners
subscriptionForm.addEventListener('submit', handleSubscription);
document.addEventListener('DOMContentLoaded', fetchStatus);
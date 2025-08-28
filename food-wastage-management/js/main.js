let foodListings = [];

function showDonateForm() {
    const form = document.getElementById('donateForm');
    if (!form) return;
    form.classList.toggle('active');
}

function formatDateTime(dateTimeStr) {
    const date = new Date(dateTimeStr);
    return isNaN(date) ? "Invalid Date" : date.toLocaleString();
}

function renderFoodListings() {
    const listingsContainer = document.getElementById('foodListings');
    listingsContainer.innerHTML = foodListings.map(food => `
        <div class="food-card">
            <h3>${food.foodName}</h3>
            <div class="food-info">
                <p><strong>Quantity:</strong> ${food.quantity} servings</p>
                <p><strong>Location:</strong> ${food.location}</p>
                <p><strong>Description:</strong> ${food.description}</p>
                <p><strong>Contact:</strong> ${food.contactName} (${food.contactPhone})</p>
                <p><strong>Email:</strong> <a href="mailto:${food.contactEmail}">${food.contactEmail}</a></p>
            </div>
            <p class="expiry"><strong>Available until:</strong> ${formatDateTime(food.expiryTime)}</p>
            <span class="status ${food.status}">${food.status}</span>
            <button onclick="requestFood(${food.id})" class="request-btn" ${food.status !== 'available' ? 'disabled' : ''}>
                Request Food
            </button>
        </div>
    `).join('');
}

function requestFood(id) {
    fetch(`http://localhost:8080/api/food/${id}/status`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'pending' })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to update food status');
        }
        return response.json();
    })
    .then(updatedItem => {
        const index = foodListings.findIndex(item => item.id === updatedItem.id);
        if (index !== -1) {
           
            foodListings[index] = updatedItem;
        }
        renderFoodListings(); 
        alert('Request sent! The donor will contact you soon.');
    })
    
}


function loadFoodListings() {
    fetch('http://localhost:8080/api/food')
        .then(response => response.json())
        .then(data => {
            foodListings = data;
            renderFoodListings();
        })
        .catch(error => {
            console.error('Error loading food listings:', error);
        });
}

document.addEventListener('DOMContentLoaded', function () {
    loadFoodListings();

    const form = document.getElementById('foodDonationForm');
    if (!form) {
        console.error('Form not found!');
        return;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const newFood = {
            foodName: document.getElementById('foodName').value, 
            quantity: parseInt(document.getElementById('quantity').value),
            location: document.getElementById('location').value,
            expiryTime: document.getElementById('expiryTime').value,
           
            status: 'available',
            contactName: document.getElementById('contactName').value,
            contactPhone: document.getElementById('contactPhone').value,
            contactEmail: document.getElementById('contactEmail').value,
            description: document.getElementById('description').value,
        };
        

       
        console.log('Submitting food:', newFood);

        fetch('http://localhost:8080/api/food', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newFood)
        })
        .then(response => response.json())
        .then(data => {
            foodListings.unshift(data);
            renderFoodListings();
            form.reset();
            document.getElementById('donateForm').classList.remove('active');
            alert('Thank you for your donation!');
        })
        .catch(error => {
            console.error('Error donating food:', error);
            alert('There was a problem with your donation. Please try again.');
        });
    });
});

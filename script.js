const citiesData = {
    "Paris": {
        "lat": 48.8566,
        "lng": 2.3522,
        "activities": [
            {
                "name": "Eiffel Tower",
                "lat": 48.8584,
                "lng": 2.2945,
                "infoLink": "https://www.toureiffel.paris/en",
                "bookingLink": "https://www.toureiffel.paris/en/rates-and-times"
            },
            {
                "name": "Louvre Museum",
                "lat": 48.8606,
                "lng": 2.3376,
                "infoLink": "https://www.louvre.fr/en/",
                "bookingLink": "https://www.ticketlouvre.fr/louvre/b2c/index.cfm/home"
            },
            {
                "name": "Disneyland Paris",
                "lat": 48.8722,
                "lng": 2.7758,
                "infoLink": "https://www.disneylandparis.com/en-us/",
                "bookingLink": "https://www.disneylandparis.com/en-us/book-tickets/"
            },
            {
                "name": "Jardin d'Acclimatation",
                "lat": 48.8775,
                "lng": 2.2611,
                "infoLink": "https://www.jardindacclimatation.fr/en",
                "bookingLink": "https://www.jardindacclimatation.fr/en/prepare-your-visit/tickets-and-prices"
            }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const citiesList = document.getElementById('cities');
    const activityCity = document.getElementById('activity-city');
    const activitiesList = document.getElementById('activities');

    let map = L.map('map');
    let markerGroup = L.layerGroup().addTo(map);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
    }).addTo(map);

    // Populate city list
    for (const city in citiesData) {
        const li = document.createElement('li');
        li.textContent = city;
        li.addEventListener('click', () => showActivities(city));
        citiesList.appendChild(li);
    }

    function showActivities(cityName) {
        const city = citiesData[cityName];
        activityCity.textContent = `Activities in ${cityName}`;
        activitiesList.innerHTML = '';
        map.setView([city.lat, city.lng], 13);
        markerGroup.clearLayers();

        city.activities.forEach(activity => {
            const marker = L.marker([activity.lat, activity.lng]).addTo(markerGroup);
            marker.bindPopup(`
                <strong>${activity.name}</strong><br>
                <a href="${activity.infoLink}" target="_blank">More Info</a> |
                <a href="${activity.bookingLink}" target="_blank">Book Tickets</a>
            `);
            const li = document.createElement('li');
            li.innerHTML = `
                <strong>${activity.name}</strong><br>
                <a href="${activity.infoLink}" target="_blank">More Info</a> |
                <a href="${activity.bookingLink}" target="_blank">Book Tickets</a>
            `;
            activitiesList.appendChild(li);
        });
    }

    // Show Paris by default
    showActivities('Paris');
});

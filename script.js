alert("JavaScript works!");

const map = L.map('map').setView([45.62, 20.04], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);
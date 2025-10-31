// Initialize the map
const map = L.map("map").setView([-6.874438150239706, 107.57574271096526], 13);

// Add tile layer (OpenStreetMap)
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// Add a marker
const marker = L.marker([-6.874438150239706, 107.57574271096526])
    .addTo(map)
    .bindPopup("<b>ULBI!</b>")
    .openPopup();

// Add a circle
L.circle([-6.874438150239706, 107.57574271096526], {
    color: "red",
    fillColor: "#f03",
    fillOpacity: 0.2,
    radius: 500,
})
    .addTo(map)

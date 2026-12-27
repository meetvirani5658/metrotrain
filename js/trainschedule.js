document.addEventListener('DOMContentLoaded', () => {
    const scheduleData = [
        {
            trainNumber: "SM-101",
            departure: "06:00 AM",
            arrival: "06:35 AM",
            station: "Sarthana Nature Park",
            status: "On Time"
        },
        {
            trainNumber: "SM-208",
            departure: "09:45 AM",
            arrival: "10:28 AM",
            station: "Surat Railway Station",
            status: "On Time"
        },
        {
            trainNumber: "SM-315",
            departure: "01:30 PM",
            arrival: "02:14 PM",
            station: "Majura Gate",
            status: "On Time"
        },
        {
            trainNumber: "SM-422",
            departure: "05:00 PM",
            arrival: "05:42 PM",
            station: "Adajan Gam",
            status: "On Time"
        }
        // Add more train schedules as needed
    ];

    const scheduleTableBody = document.querySelector('#schedule tbody');

    if (!scheduleTableBody) return;

    scheduleTableBody.replaceChildren();
    scheduleData.forEach(train => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${train.trainNumber}</td>
            <td>${train.departure}</td>
            <td>${train.arrival}</td>
            <td>${train.station}</td>
            <td>${train.status}</td>
        `;

        scheduleTableBody.appendChild(row);
    });
});

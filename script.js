// Data Arrays
const doctors = [
    {name:"Dr. Rajesh Kumar", speciality:"Cardiologist", image:"images/doctor1.jpg", experience:"15 years"},
    {name:"Dr. Anjali Mehta", speciality:"Neurologist", image:"images/doctor2.jpg", experience:"12 years"}
];

const hospitals = [
    {name:"Karna Central Hospital", address:"123 Main Street, City Center", image:"images/hospital1.jpg"},
    {name:"Karna East Wing", address:"45 East Avenue, Downtown", image:"images/hospital2.jpg"}
];

// Load Doctors
function loadDoctors(){
    const container = document.getElementById('doctorContainer');
    if(container){
        container.innerHTML = doctors.map(doc => `
            <div class="card">
                <img src="${doc.image}" alt="${doc.name}">
                <h3>${doc.name}</h3>
                <p>${doc.speciality} | ${doc.experience}</p>
            </div>
        `).join('');
    }
}

// Load Hospitals
function loadHospitals(){
    const container = document.getElementById('hospitalContainer');
    if(container){
        container.innerHTML = hospitals.map(hos => `
            <div class="card">
                <img src="${hos.image}" alt="${hos.name}">
                <h3>${hos.name}</h3>
                <p>${hos.address}</p>
            </div>
        `).join('');
    }
}

// Appointment Handling
function handleAppointmentForm(){
    const form = document.getElementById('appointmentForm');
    if(form){
        form.addEventListener('submit', e=>{
            e.preventDefault();
            const name = form.name.value;
            const email = form.email.value;
            const date = form.date.value;
            const department = form.department.value;

            const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
            appointments.push({name,email,date,department});
            localStorage.setItem('appointments', JSON.stringify(appointments));

            alert("Appointment booked successfully!");
            form.reset();
            displayAppointments();
        });
    }
}

// Display Appointments
function displayAppointments(){
    const container = document.getElementById('appointmentList');
    if(container){
        const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        container.innerHTML = appointments.map(a=>`
            <div class="appointment-card">
                <p><strong>${a.name}</strong> - ${a.department} - ${a.date}</p>
            </div>
        `).join('');
    }
}

// Doctor Search
function handleDoctorSearch(){
    const searchInput = document.getElementById('doctorSearch');
    if(searchInput){
        searchInput.addEventListener('input', ()=>{
            const query = searchInput.value.toLowerCase();
            document.querySelectorAll('#doctorContainer .card').forEach(card=>{
                // Get only the speciality part before the '|' character
                const specialityText = card.querySelector('p').textContent.split('|')[0].toLowerCase();
                card.style.display = specialityText.includes(query) ? 'block' : 'none';
            });
        });
    }
}

// Init
document.addEventListener('DOMContentLoaded', ()=>{
    loadDoctors();
    loadHospitals();
    handleAppointmentForm();
    displayAppointments();
    handleDoctorSearch();
});

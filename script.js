const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const AUTH = 'Basic ' + btoa('coalition:skills-test');
const patientListEl = document.getElementById('patientList');
const patientNameEl = document.getElementById('patientName');
const patientStatusEl = document.getElementById('patientStatus');
const patientPhotoEl = document.getElementById('patientPhoto');
const profilePhotoEl = document.getElementById('profilePhoto');
const patientTitleEl = document.getElementById('patientTitle');
const patientAgeEl = document.getElementById('patientAge');
const patientGenderEl = document.getElementById('patientGender');
const patientDobEl = document.getElementById('patientDob');
const patientPhoneEl = document.getElementById('patientPhone');
const patientEmergencyEl = document.getElementById('patientEmergency');
const patientInsuranceEl = document.getElementById('patientInsurance');
const profileNameEl = document.getElementById('profileName');
const profileDobEl = document.getElementById('profileDob');
const profileGenderEl = document.getElementById('profileGender');
const profilePhoneEl = document.getElementById('profilePhone');
const profileEmergencyEl = document.getElementById('profileEmergency');
const profileInsuranceEl = document.getElementById('profileInsurance');
const diagnosticListEl = document.getElementById('diagnosticList');
const labResultsEl = document.getElementById('labResults');
const bpChartCanvas = document.getElementById('bpChart');

let chart;
let patients = [];
let selectedPatient = null;

const monthOrder = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function sortHistory(history = []) {
  return [...history].sort((a, b) => {
    const aYear = a.year ?? 0;
    const bYear = b.year ?? 0;
    const yearDiff = aYear - bYear;
    if (yearDiff !== 0) return yearDiff;
    return (monthOrder[a.month] ?? 0) - (monthOrder[b.month] ?? 0);
  });
}

function renderPatientList(list) {
  patientListEl.innerHTML = '';
  list.forEach((patient) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `patient-item${selectedPatient?.name === patient.name ? ' active' : ''}`;
    item.innerHTML = `
      <div>
        <strong>${patient.name}</strong>
        <span>${patient.gender}, ${patient.age}</span>
      </div>
      <div class="badge">${patient.insurance_type ? 'Active' : 'Patient'}</div>
    `;
    item.addEventListener('click', () => {
      selectedPatient = patient;
      renderPatientList(patients);
      renderPatientDetails(patient);
    });
    patientListEl.appendChild(item);
  });
}

function renderDiagnostics(items = []) {
  diagnosticListEl.innerHTML = '';
  const preferred = items.length ? items : [
    { name: 'Hypertension', description: 'No API diagnosis list provided', status: 'Under Observation' },
  ];

  preferred.slice(0, 8).forEach((item) => {
    const el = document.createElement('div');
    const statusClass = /observation/i.test(item.status || '')
      ? 'observation'
      : /cured/i.test(item.status || '')
        ? 'cured'
        : 'inactive';
    el.className = 'diagnostic-item';
    el.innerHTML = `
      <strong>${item.name || 'Diagnosis'}</strong>
      <span>${item.description || '—'}</span>
      <div class="status ${statusClass}">${item.status || 'Unknown'}</div>
    `;
    diagnosticListEl.appendChild(el);
  });
}

function renderLabs(results = []) {
  labResultsEl.innerHTML = '';
  const labs = results.length ? results : ['Blood Tests', 'CT Scans', 'X-Rays'];
  labs.slice(0, 6).forEach((result) => {
    const el = document.createElement('div');
    el.className = 'lab-item';
    el.innerHTML = `<strong>${result}</strong><button type="button">Download</button>`;
    labResultsEl.appendChild(el);
  });
}

function renderChart(history = []) {
  const sorted = sortHistory(history);
  const labels = sorted.map((entry) => `${entry.month.slice(0, 3)} ${entry.year}`);
  const systolic = sorted.map((entry) => entry.blood_pressure?.systolic?.value ?? null);
  const diastolic = sorted.map((entry) => entry.blood_pressure?.diastolic?.value ?? null);

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(bpChartCanvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Systolic',
          data: systolic,
          borderColor: '#e0587a',
          backgroundColor: '#e0587a',
          borderWidth: 3,
          pointRadius: 4,
          tension: 0.38,
        },
        {
          label: 'Diastolic',
          data: diastolic,
          borderColor: '#5c86e5',
          backgroundColor: '#5c86e5',
          borderWidth: 3,
          pointRadius: 4,
          tension: 0.38,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#132238',
          padding: 12,
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(219, 228, 238, 0.7)' },
          ticks: { color: '#6b7a90' },
        },
        y: {
          beginAtZero: false,
          grid: { color: 'rgba(219, 228, 238, 0.7)' },
          ticks: { color: '#6b7a90' },
        },
      },
    },
  });
}

function renderPatientDetails(patient) {
  if (!patient) return;
  const photo = patient.profile_picture || 'https://via.placeholder.com/320x320?text=Patient';
  const dob = formatDate(patient.date_of_birth);

  patientNameEl.textContent = patient.name || 'Patient Overview';
  patientStatusEl.textContent = `${patient.gender || 'Unknown'} • ${patient.age ?? '—'} years`;
  patientPhotoEl.src = photo;
  profilePhotoEl.src = photo;
  patientTitleEl.textContent = patient.name || 'Jessica Taylor';
  patientAgeEl.textContent = patient.age != null ? `${patient.age} years old` : 'Age unknown';
  patientGenderEl.textContent = patient.gender || 'Gender unknown';
  patientDobEl.textContent = dob;
  patientPhoneEl.textContent = patient.phone_number || '—';
  patientEmergencyEl.textContent = patient.emergency_contact || '—';
  patientInsuranceEl.textContent = patient.insurance_type || '—';
  profileNameEl.textContent = patient.name || 'Jessica Taylor';
  profileDobEl.textContent = dob;
  profileGenderEl.textContent = patient.gender || '—';
  profilePhoneEl.textContent = patient.phone_number || '—';
  profileEmergencyEl.textContent = patient.emergency_contact || '—';
  profileInsuranceEl.textContent = patient.insurance_type || '—';

  renderDiagnostics(patient.diagnostic_list || []);
  renderLabs(patient.lab_results || []);
  renderChart(patient.diagnosis_history || []);
}

async function loadPatients() {
  patientListEl.innerHTML = '<div class="loading">Loading patient data...</div>';

  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: AUTH,
      },
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    patients = Array.isArray(data) ? data : [data];
    selectedPatient = patients.find((patient) => patient.name === 'Jessica Taylor') || patients[0];

    renderPatientList(patients);
    renderPatientDetails(selectedPatient);
  } catch (error) {
    console.error(error);
    patientListEl.innerHTML = `
      <div class="error">
        Unable to load patient data from the API.
        <br />
        Please check the network request and auth header.
      </div>
    `;
    patientNameEl.textContent = 'Jessica Taylor';
    patientStatusEl.textContent = 'API unavailable';
  }
}

loadPatients();

const token = localStorage.getItem('token');
const role = localStorage.getItem('role');

if (!token || role !== 'student') {
    window.location.href = 'login.html';
}

document.getElementById('userName').textContent = localStorage.getItem('name');

const authHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
};

function formatDate(dateString) {
    const d = new Date(dateString);
    return d.toISOString().split('T')[0];
}

function getStatusBadge(status) {
    const cls = status.toLowerCase();
    return `<span class="badge ${cls}">${status}</span>`;
}

// Fetch and display leaves
async function fetchLeaves() {
    try {
        const res = await fetch('/api/student/my-leaves', { headers: authHeaders });
        const leaves = await res.json();
        
        const tbody = document.getElementById('leavesTableBody');
        tbody.innerHTML = '';
        
        leaves.forEach(leave => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${formatDate(leave.from_date)}</td>
                <td>${formatDate(leave.to_date)}</td>
                <td>${leave.reason}</td>
                <td>${getStatusBadge(leave.status)}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching leaves:', err);
    }
}

// Fetch and display complaints
async function fetchComplaints() {
    try {
        const res = await fetch('/api/student/my-complaints', { headers: authHeaders });
        const complaints = await res.json();
        
        const tbody = document.getElementById('complaintsTableBody');
        tbody.innerHTML = '';
        
        complaints.forEach(comp => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${comp.title}</td>
                <td>${comp.description}</td>
                <td>${getStatusBadge(comp.status)}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching complaints:', err);
    }
}

// Apply Leave
document.getElementById('leaveForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const from_date = document.getElementById('fromDate').value;
    const to_date = document.getElementById('toDate').value;
    const reason = document.getElementById('reason').value;
    
    const alertEl = document.getElementById('leaveAlert');
    
    try {
        const res = await fetch('/api/student/apply-leave', {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({ from_date, to_date, reason })
        });
        
        const data = await res.json();
        if (res.ok) {
            alertEl.textContent = 'Leave submitted successfully';
            alertEl.className = 'alert success';
            document.getElementById('leaveForm').reset();
            fetchLeaves();
        } else {
            alertEl.textContent = data.message;
            alertEl.className = 'alert error';
        }
    } catch (err) {
        alertEl.textContent = 'Network error';
        alertEl.className = 'alert error';
    }
});

// Submit Complaint
document.getElementById('complaintForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    
    const alertEl = document.getElementById('complaintAlert');
    
    try {
        const res = await fetch('/api/student/complaint', {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({ title, description })
        });
        
        const data = await res.json();
        if (res.ok) {
            alertEl.textContent = 'Complaint submitted successfully';
            alertEl.className = 'alert success';
            document.getElementById('complaintForm').reset();
            fetchComplaints();
        } else {
            alertEl.textContent = data.message;
            alertEl.className = 'alert error';
        }
    } catch (err) {
        alertEl.textContent = 'Network error';
        alertEl.className = 'alert error';
    }
});

// Init
async function init() {
    await fetchProfile();
    fetchLeaves();
    fetchComplaints();
    fetchNotices();
}

async function fetchNotices() {
    try {
        const res = await fetch('/api/notices', { headers: authHeaders });
        const notices = await res.json();
        
        const container = document.getElementById('noticesList');
        container.innerHTML = '';
        
        if (notices.length === 0) {
            container.innerHTML = '<p class="text-muted">No notices available.</p>';
            return;
        }

        notices.forEach(notice => {
            const dateStr = new Date(notice.created_at).toLocaleString();
            const div = document.createElement('div');
            div.className = 'notice-item';
            div.innerHTML = `
                <h4 style="margin-bottom: 0.25rem; font-weight: 600;">${notice.title}</h4>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.5rem;">${dateStr}</div>
                <p style="font-size: 0.95rem; line-height: 1.5;">${notice.content}</p>
            `;
            container.appendChild(div);
        });
    } catch (err) {
        console.error('Error fetching notices:', err);
    }
}

async function fetchProfile() {
    try {
        const res = await fetch('/api/student/profile', { headers: authHeaders });
        if (res.ok) {
            const profile = await res.json();
            const profileContainer = document.getElementById('profileDetails');
            profileContainer.innerHTML = `
                <p><strong>Name:</strong> ${localStorage.getItem('name')}</p>
                <p><strong>Email:</strong> ${profile.email || 'N/A'}</p>
                <p><strong>Branch:</strong> ${profile.branch}</p>
                <p><strong>Year of Study:</strong> ${profile.year_of_study}</p>
                <p><strong>Contact:</strong> ${profile.contact_number}</p>
                <p><strong>Address:</strong> ${profile.address}</p>
            `;
        }
    } catch (err) {
        console.error('Error fetching profile:', err);
    }
}

init();

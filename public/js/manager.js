const token = localStorage.getItem('token');
const role = localStorage.getItem('role');

if (!token || role !== 'manager') {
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

// Fetch all leaves
async function fetchAllLeaves() {
    try {
        const res = await fetch('/api/manager/all-leaves', { headers: authHeaders });
        const leaves = await res.json();
        
        const tbody = document.getElementById('allLeavesBody');
        tbody.innerHTML = '';
        
        leaves.forEach(leave => {
            const tr = document.createElement('tr');
            
            let actions = '';
            if (leave.status === 'Pending') {
                actions = `
                    <button class="action-btn btn-approve" onclick="updateLeave(${leave.id}, 'Approved')">Approve</button>
                    <button class="action-btn btn-reject" onclick="updateLeave(${leave.id}, 'Rejected')">Reject</button>
                `;
            } else {
                actions = `<span class="text-muted">No actions</span>`;
            }

            tr.innerHTML = `
                <td>${leave.student_name}</td>
                <td>${formatDate(leave.from_date)}</td>
                <td>${formatDate(leave.to_date)}</td>
                <td>${leave.reason}</td>
                <td>${getStatusBadge(leave.status)}</td>
                <td>${actions}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching leaves:', err);
    }
}

// Fetch all complaints
async function fetchAllComplaints() {
    try {
        const res = await fetch('/api/manager/all-complaints', { headers: authHeaders });
        const complaints = await res.json();
        
        const tbody = document.getElementById('allComplaintsBody');
        tbody.innerHTML = '';
        
        complaints.forEach(comp => {
            const tr = document.createElement('tr');
            
            let actions = '';
            if (comp.status === 'Pending') {
                actions = `
                    <button class="action-btn btn-resolve" onclick="updateComplaint(${comp.id}, 'Resolved')">Resolve</button>
                `;
            } else {
                actions = `<span class="text-muted">No actions</span>`;
            }

            tr.innerHTML = `
                <td>${comp.student_name}</td>
                <td>${comp.title}</td>
                <td>${comp.description}</td>
                <td>${getStatusBadge(comp.status)}</td>
                <td>${actions}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching complaints:', err);
    }
}

// Update Leave Status
window.updateLeave = async (id, status) => {
    if(!confirm(`Are you sure you want to mark this leave as ${status}?`)) return;

    try {
        const res = await fetch(`/api/manager/leave/${id}`, {
            method: 'PUT',
            headers: authHeaders,
            body: JSON.stringify({ status })
        });
        
        if (res.ok) {
            fetchAllLeaves();
        } else {
            alert('Failed to update leave');
        }
    } catch (err) {
        console.error('Error updating leave:', err);
    }
};

// Update Complaint Status
window.updateComplaint = async (id, status) => {
    if(!confirm(`Are you sure you want to mark this complaint as ${status}?`)) return;

    try {
        const res = await fetch(`/api/manager/complaint/${id}`, {
            method: 'PUT',
            headers: authHeaders,
            body: JSON.stringify({ status })
        });
        
        if (res.ok) {
            fetchAllComplaints();
        } else {
            alert('Failed to update complaint');
        }
    } catch (err) {
        console.error('Error updating complaint:', err);
    }
};

// Notice System
async function fetchNotices() {
    try {
        const res = await fetch('/api/notices', { headers: authHeaders });
        const notices = await res.json();
        
        const tbody = document.getElementById('noticesBody');
        tbody.innerHTML = '';
        
        notices.forEach(notice => {
            const tr = document.createElement('tr');
            const dateStr = new Date(notice.created_at).toLocaleString();
            tr.innerHTML = `
                <td>${dateStr}</td>
                <td>${notice.title}</td>
                <td>${notice.content}</td>
                <td>
                    <button class="action-btn btn-reject" onclick="deleteNotice(${notice.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching notices:', err);
    }
}

document.getElementById('noticeForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('noticeTitle').value;
    const content = document.getElementById('noticeContent').value;
    const alertEl = document.getElementById('noticeAlert');
    
    try {
        const res = await fetch('/api/notices', {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({ title, content })
        });
        
        if (res.ok) {
            alertEl.textContent = 'Notice posted successfully';
            alertEl.className = 'alert success';
            document.getElementById('noticeForm').reset();
            fetchNotices();
        } else {
            const data = await res.json();
            alertEl.textContent = data.message || 'Failed to post notice';
            alertEl.className = 'alert error';
        }
    } catch (err) {
        alertEl.textContent = 'Network error';
        alertEl.className = 'alert error';
    }
});

window.deleteNotice = async (id) => {
    if(!confirm('Are you sure you want to delete this notice?')) return;
    try {
        const res = await fetch(`/api/notices/${id}`, {
            method: 'DELETE',
            headers: authHeaders
        });
        if (res.ok) {
            fetchNotices();
        } else {
            alert('Failed to delete notice');
        }
    } catch (err) {
        console.error('Error deleting notice:', err);
    }
};

// Init
fetchAllLeaves();
fetchAllComplaints();
fetchNotices();


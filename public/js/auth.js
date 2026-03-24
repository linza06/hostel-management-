// Helper to display alerts
const showAlert = (message, isError = true) => {
    const alertEl = document.getElementById('alertMessage');
    if (alertEl) {
        alertEl.textContent = message;
        alertEl.className = `alert ${isError ? 'error' : 'success'}`;
    }
};

// Handle Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const data = await res.json();
            
            if (res.ok) {
                // Save token and user info
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', data.role);
                localStorage.setItem('name', data.name);
                
                // Redirect based on role
                if (data.role === 'student') {
                    window.location.href = 'student-dashboard.html';
                } else if (data.role === 'manager') {
                    window.location.href = 'manager-dashboard.html';
                }
            } else {
                showAlert(data.message || 'Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
            showAlert('A network error occurred');
        }
    });
}

// Handle Signup
const signupForm = document.getElementById('signupForm');
const roleSelect = document.getElementById('role');
const studentDetails = document.getElementById('studentDetails');

if (roleSelect && studentDetails) {
    roleSelect.addEventListener('change', (e) => {
        if (e.target.value === 'student') {
            studentDetails.style.display = 'block';
        } else {
            studentDetails.style.display = 'none';
        }
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const role = document.getElementById('role').value;
        
        let payload = { name, email, password, role };

        if (role === 'student') {
            payload.address = document.getElementById('address').value;
            payload.contact_number = document.getElementById('contact_number').value;
            payload.branch = document.getElementById('branch').value;
            payload.year_of_study = document.getElementById('year_of_study').value;
        }
        
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            const data = await res.json();
            
            if (res.ok) {
                showAlert('Account created successfully! Redirecting...', false);
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                showAlert(data.message || 'Signup failed');
            }
        } catch (error) {
            console.error('Signup error:', error);
            showAlert('A network error occurred');
        }
    });
}

// Global Logout function
const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
    window.location.href = 'login.html';
};

// Check if already logged in and on an auth page, redirect away
const currentPath = window.location.pathname;
if (currentPath.endsWith('login.html') || currentPath.endsWith('signup.html') || currentPath === '/') {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token) {
        if (role === 'student') window.location.href = 'student-dashboard.html';
        if (role === 'manager') window.location.href = 'manager-dashboard.html';
    }
}

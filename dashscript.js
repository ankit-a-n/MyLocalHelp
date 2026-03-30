document.addEventListener('DOMContentLoaded', function() {
    const userData = localStorage.getItem('userData');
    const userRole = localStorage.getItem('userRole');
    
    if (!userData || !userRole) {
        window.location.href = 'index.html';
        return;
    }
    
    const user = JSON.parse(userData);
    
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
        userNameElement.textContent = user.fullName || 'User';
    }
    
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            const pageId = this.getAttribute('data-page');
            
            pages.forEach(page => page.classList.remove('active'));
            
            const targetPage = document.getElementById(`${pageId}-page`);
            if (targetPage) {
                targetPage.classList.add('active');
            }
        });
    });
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            localStorage.removeItem('userData');
            localStorage.removeItem('userRole');
            
            window.location.href = 'index.html';
        });
    }
    
    const quickPostBtn = document.getElementById('quickPostBtn');
    if (quickPostBtn) {
        quickPostBtn.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="post-work"]').classList.add('active');
            
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById('post-work-page').classList.add('active');
        });
    }
    
    const cancelPost = document.getElementById('cancelPost');
    if (cancelPost) {
        cancelPost.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="dashboard"]').classList.add('active');
            
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById('dashboard-page').classList.add('active');
        });
    }
    
    const postWorkForm = document.getElementById('postWorkForm');
    if (postWorkForm) {
        postWorkForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const workData = {
                title: document.getElementById('workTitle').value,
                category: document.getElementById('workCategory').value,
                urgency: document.getElementById('workUrgency').value,
                description: document.getElementById('workDescription').value,
                location: document.getElementById('workLocation').value,
                budget: document.getElementById('workBudget').value,
                preferredDate: document.getElementById('preferredDate').value,
                status: 'pending',
                postedDate: new Date().toISOString()
            };
            
            let jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
            jobs.push(workData);
            localStorage.setItem('jobs', JSON.stringify(jobs));
            
            alert('Work request posted successfully!');
            
            postWorkForm.reset();
            
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="dashboard"]').classList.add('active');
            
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById('dashboard-page').classList.add('active');
        });
    }
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    const availabilityToggle = document.getElementById('availabilityToggle');
    if (availabilityToggle) {
        availabilityToggle.addEventListener('change', function() {
            const status = this.checked ? 'available' : 'unavailable';
            localStorage.setItem('workerAvailability', status);
            console.log('Worker status:', status);
        });
    }
    
    const acceptJobBtns = document.querySelectorAll('.job-card .btn-primary, .job-item .btn-primary');
    acceptJobBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('Are you sure you want to accept this job?')) {
                alert('Job accepted successfully!');
                this.textContent = 'Accepted';
                this.disabled = true;
            }
        });
    });
    
    const assignJobBtns = document.querySelectorAll('.jobs-table .btn-small, .worker-card .btn-small');
    assignJobBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="assign-job"]').classList.add('active');
            
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById('assign-job-page').classList.add('active');
        });
    });
    
    const workerRadios = document.querySelectorAll('input[name="worker"]');
    const assignBtn = document.querySelector('.worker-selection-section .btn-primary');
    
    if (workerRadios.length > 0 && assignBtn) {
        assignBtn.addEventListener('click', function() {
            let selected = false;
            workerRadios.forEach(radio => {
                if (radio.checked) {
                    selected = true;
                }
            });
            
            if (!selected) {
                alert('Please select a worker');
                return;
            }
            
            alert('Job assigned successfully!');
            
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-page="dashboard"]').classList.add('active');
            
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById('dashboard-page').classList.add('active');
        });
    }
    
    const searchInput = document.querySelector('.header-search input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            console.log('Searching:', this.value.toLowerCase());
        });
    }
    
    const notificationBadge = document.querySelector('.notification-badge');
    if (notificationBadge) {
        notificationBadge.addEventListener('click', function() {
            alert('No new notifications');
        });
    }
    
    if (userRole === 'worker') {
        const availability = localStorage.getItem('workerAvailability');
        if (availabilityToggle) {
            availabilityToggle.checked = availability !== 'unavailable';
        }
    }
});
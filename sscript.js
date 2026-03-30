document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    const loginPopup = document.getElementById('loginPopup');
    const closePopup = document.getElementById('closePopup');
    const loginRoleStep = document.getElementById('loginRoleStep');
    const loginFormStep = document.getElementById('loginFormStep');
    const loginRoleTitle = document.getElementById('loginRoleTitle');
    const backToRoleBtn = document.getElementById('backToRoleBtn');
    const showPasswordBtn = document.getElementById('showPasswordBtn');
    const loginForm = document.getElementById('loginForm');
    const loginRoleOptions = document.querySelectorAll('.login-role-option');
    
    const joinCustomerBtn = document.querySelector('.join-customer-btn');
    const joinWorkerBtn = document.querySelector('.join-worker-btn');
    const joinAgentBtn = document.querySelector('.join-agent-btn');
    
    let selectedLoginRole = 'customer';
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            openLoginPopup();
        });
    }
    
    if (closePopup) {
        closePopup.addEventListener('click', function() {
            closeLoginPopup();
        });
    }
    
    if (loginPopup) {
        loginPopup.addEventListener('click', function(e) {
            if (e.target === loginPopup) {
                closeLoginPopup();
            }
        });
    }
    
    loginRoleOptions.forEach(option => {
        option.addEventListener('click', function() {
            selectedLoginRole = this.getAttribute('data-role');
            const roleNames = {
                'customer': 'Customer',
                'worker': 'Worker',
                'agent': 'Agent'
            };
            
            loginRoleTitle.textContent = `Login as ${roleNames[selectedLoginRole]}`;
            loginRoleStep.style.display = 'none';
            loginFormStep.style.display = 'block';
        });
    });
    
    if (backToRoleBtn) {
        backToRoleBtn.addEventListener('click', function() {
            loginFormStep.style.display = 'none';
            loginRoleStep.style.display = 'block';
        });
    }
    
    if (showPasswordBtn) {
        showPasswordBtn.addEventListener('click', function() {
            const passwordInput = document.getElementById('loginPassword');
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    if (joinCustomerBtn) {
        joinCustomerBtn.addEventListener('click', function() {
            openSignupPopup('customer');
        });
    }
    
    if (joinWorkerBtn) {
        joinWorkerBtn.addEventListener('click', function() {
            openSignupPopup('worker');
        });
    }
    
    if (joinAgentBtn) {
        joinAgentBtn.addEventListener('click', function() {
            openSignupPopup('agent');
        });
    }
    
    function openLoginPopup() {
        loginPopup.classList.add('active');
        document.body.style.overflow = 'hidden';
        loginRoleStep.style.display = 'block';
        loginFormStep.style.display = 'none';
        if (loginForm) loginForm.reset();
    }
    
    function closeLoginPopup() {
        loginPopup.classList.remove('active');
        document.body.style.overflow = 'auto';
        loginRoleStep.style.display = 'block';
        loginFormStep.style.display = 'none';
        if (loginForm) loginForm.reset();
    }
    
    function handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        const userData = {
            email: email,
            role: selectedLoginRole,
            fullName: email.split('@')[0]
        };
        
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('userRole', selectedLoginRole);
        
        const dashboardMap = {
            'customer': 'cust.html',
            'worker': 'work.html',
            'agent': 'agent.html'
        };
        
        closeLoginPopup();
        window.location.href = dashboardMap[selectedLoginRole];
    }
    
    function openSignupPopup(role) {
        const signupHTML = generateSignupForm(role);
        const signupPopup = document.getElementById('signupPopup');
        signupPopup.innerHTML = signupHTML;
        signupPopup.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        if (typeof initializeSignupScript === 'function') {
            initializeSignupScript(role);
        }
    }
    
    function generateSignupForm(role) {
        const roleNames = {
            'customer': 'Customer',
            'worker': 'Worker',
            'agent': 'Agent'
        };
        
        return `
            <div class="signup-content">
                <div class="signup-header">
                    <div class="logo-small">
                        <i class="fas fa-hands-helping"></i>
                        <h2>MyLocalHelp</h2>
                    </div>
                    <button class="close-btn" id="closeSignupPopup">&times;</button>
                </div>
                
                <div class="signup-body">
                    <div class="role-badge">
                        <i class="fas fa-${role === 'customer' ? 'user-tie' : role === 'worker' ? 'tools' : 'user-shield'}"></i>
                        <span>Join as ${roleNames[role]}</span>
                    </div>
                    
                    <div class="signup-progress">
                        <div class="progress-step">
                            <div class="step-circle active" id="step1Circle">1</div>
                            <div class="step-text active">Contact</div>
                        </div>
                        <div class="progress-step">
                            <div class="step-circle" id="step2Circle">2</div>
                            <div class="step-text">OTP</div>
                        </div>
                        <div class="progress-step">
                            <div class="step-circle" id="step3Circle">3</div>
                            <div class="step-text">Details</div>
                        </div>
                    </div>
                    
                    <div class="form-step active" id="step1">
                        <h3 class="step-title">Contact Information</h3>
                        <p class="step-subtitle">Enter your email or mobile number</p>
                        
                        <form id="contactForm">
                            <div class="form-group">
                                <label for="contactInput">
                                    <i class="fas fa-mobile-alt"></i> Email or Mobile Number
                                </label>
                                <input type="text" id="contactInput" placeholder="Enter email or phone" required>
                            </div>
                            
                            <button type="submit" class="submit-btn" id="getOtpBtn">
                                <i class="fas fa-paper-plane"></i> Send OTP
                            </button>
                        </form>
                    </div>
                    
                    <div class="form-step" id="step2">
                        <h3 class="step-title">OTP Verification</h3>
                        <p class="step-subtitle">Enter the 6-digit OTP</p>
                        
                        <div class="otp-container" id="otpContainer"></div>
                        
                        <div class="otp-timer" id="otpTimer">
                            Resend OTP in <span id="countdown">60</span> seconds
                        </div>
                        
                        <div class="resend-otp">
                            <button class="resend-btn" id="resendOtpBtn" disabled>
                                Resend OTP
                            </button>
                        </div>
                        
                        <button class="submit-btn" id="verifyOtpBtn">
                            <i class="fas fa-check-circle"></i> Verify OTP
                        </button>
                    </div>
                    
                    <div class="form-step" id="step3">
                        <h3 class="step-title">Personal Details</h3>
                        <p class="step-subtitle">Complete your profile</p>
                        
                        <form id="detailsForm">
                            <div class="form-group">
                                <label for="fullName">
                                    <i class="fas fa-user"></i> Full Name
                                </label>
                                <input type="text" id="fullName" placeholder="Enter your full name" required>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="email">
                                        <i class="fas fa-envelope"></i> Email
                                    </label>
                                    <input type="email" id="email" placeholder="Enter your email" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="phone">
                                        <i class="fas fa-phone"></i> Phone
                                    </label>
                                    <input type="tel" id="phone" placeholder="Enter phone number" required>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label for="address">
                                    <i class="fas fa-home"></i> ${role === 'worker' ? 'Shop Address' : 'Address'}
                                </label>
                                <textarea id="address" placeholder="Enter complete address" required></textarea>
                            </div>
                            
                            ${role === 'worker' ? `
                            <div class="form-group">
                                <label for="jobRoles">
                                    <i class="fas fa-briefcase"></i> Job Roles/Skills
                                </label>
                                <div class="job-roles-container">
                                    ${generateJobRoles()}
                                </div>
                            </div>
                            ` : ''}
                            
                            <div class="form-group">
                                <label for="password">
                                    <i class="fas fa-lock"></i> Password
                                </label>
                                <div class="password-input">
                                    <input type="password" id="password" placeholder="Create a password" required>
                                    <button type="button" class="show-password" id="showSignupPassword">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label for="confirmPassword">
                                    <i class="fas fa-lock"></i> Confirm Password
                                </label>
                                <input type="password" id="confirmPassword" placeholder="Confirm password" required>
                            </div>
                            
                            <div class="form-group">
                                <label class="checkbox">
                                    <input type="checkbox" id="terms" required>
                                    <span>I agree to the <a href="#">Terms of Service</a></span>
                                </label>
                            </div>
                            
                            <div class="form-navigation">
                                <button type="button" class="prev-btn" id="prevBtn">
                                    <i class="fas fa-arrow-left"></i> Previous
                                </button>
                                <button type="submit" class="next-btn" id="submitDetailsBtn">
                                    Create Account <i class="fas fa-user-plus"></i>
                                </button>
                            </div>
                        </form>
                    </div>
                    
                    <div class="form-step" id="step4">
                        <div class="success-message">
                            <div class="success-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <h3>Account Created Successfully!</h3>
                            <p>Your ${roleNames[role]} account has been created.</p>
                            <a href="#" class="login-redirect-btn" id="loginRedirectBtn">
                                <i class="fas fa-sign-in-alt"></i> Go to Login
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    function generateJobRoles() {
        const jobRoles = [
            'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mechanic',
            'AC Repair', 'Appliance Repair', 'Cleaning Service', 'Driver',
            'Cook', 'Gardener', 'Security Guard', 'Delivery Service',
            'Tutor', 'Beautician', 'Tailor', 'Mason', 'Welder'
        ];
        
        return jobRoles.map(role => `
            <div class="job-role-option">
                <input type="checkbox" name="jobRoles" value="${role.toLowerCase()}">
                <span>${role}</span>
            </div>
        `).join('');
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    const roleBoxes = document.querySelectorAll('.role-box');
    const featureItems = document.querySelectorAll('.feature-item');
    
    roleBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    const logoIcon = document.querySelector('.logo i');
    if (logoIcon) {
        setInterval(() => {
            logoIcon.style.transform = 'rotate(5deg)';
            setTimeout(() => {
                logoIcon.style.transform = 'rotate(0)';
            }, 300);
        }, 5000);
    }
});
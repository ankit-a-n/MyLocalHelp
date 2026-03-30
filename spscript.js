let currentRole = '';
let currentStep = 1;
let otpTimer = null;
let countdown = 60;

function initializeSignupScript(role) {
    currentRole = role;
    currentStep = 1;
    
    setupSignupEventListeners();
    initializeOtpInputs();
}

function setupSignupEventListeners() {
    const closeSignupBtn = document.getElementById('closeSignupPopup');
    if (closeSignupBtn) {
        closeSignupBtn.addEventListener('click', closeSignupPopup);
    }
    
    const signupPopup = document.getElementById('signupPopup');
    if (signupPopup) {
        signupPopup.addEventListener('click', function(e) {
            if (e.target === signupPopup) {
                closeSignupPopup();
            }
        });
    }
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');
    if (verifyOtpBtn) {
        verifyOtpBtn.addEventListener('click', verifyOtp);
    }
    
    const resendOtpBtn = document.getElementById('resendOtpBtn');
    if (resendOtpBtn) {
        resendOtpBtn.addEventListener('click', resendOtp);
    }
    
    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) {
        prevBtn.addEventListener('click', goToPreviousStep);
    }
    
    const detailsForm = document.getElementById('detailsForm');
    if (detailsForm) {
        detailsForm.addEventListener('submit', handleDetailsSubmit);
    }
    
    const loginRedirectBtn = document.getElementById('loginRedirectBtn');
    if (loginRedirectBtn) {
        loginRedirectBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeSignupPopup();
            document.getElementById('loginBtn').click();
        });
    }
    
    const showPasswordBtn = document.getElementById('showSignupPassword');
    if (showPasswordBtn) {
        showPasswordBtn.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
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
}

function closeSignupPopup() {
    const signupPopup = document.getElementById('signupPopup');
    signupPopup.classList.remove('active');
    document.body.style.overflow = 'auto';
    clearInterval(otpTimer);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const contactInput = document.getElementById('contactInput').value;
    
    if (!contactInput) {
        alert('Please enter your email or mobile number');
        return;
    }
    
    alert(`OTP sent to your contact`);
    
    goToNextStep();
    startOtpTimer();
}

function goToNextStep() {
    if (currentStep >= 4) return;
    
    const currentStepEl = document.getElementById(`step${currentStep}`);
    currentStepEl.classList.remove('active');
    
    const currentCircle = document.getElementById(`step${currentStep}Circle`);
    currentCircle.classList.remove('active');
    currentCircle.classList.add('completed');
    
    currentStep++;
    
    const nextStepEl = document.getElementById(`step${currentStep}`);
    nextStepEl.classList.add('active');
    
    const nextCircle = document.getElementById(`step${currentStep}Circle`);
    if (nextCircle) {
        nextCircle.classList.add('active');
    }
    
    const stepTexts = document.querySelectorAll('.step-text');
    stepTexts.forEach((text, index) => {
        if (index + 1 === currentStep) {
            text.classList.add('active');
        } else {
            text.classList.remove('active');
        }
    });
}

function goToPreviousStep() {
    if (currentStep <= 1) return;
    
    const currentStepEl = document.getElementById(`step${currentStep}`);
    currentStepEl.classList.remove('active');
    
    const currentCircle = document.getElementById(`step${currentStep}Circle`);
    currentCircle.classList.remove('active');
    
    currentStep--;
    
    const prevStepEl = document.getElementById(`step${currentStep}`);
    prevStepEl.classList.add('active');
    
    const prevCircle = document.getElementById(`step${currentStep}Circle`);
    prevCircle.classList.add('active');
    prevCircle.classList.remove('completed');
    
    const stepTexts = document.querySelectorAll('.step-text');
    stepTexts.forEach((text, index) => {
        if (index + 1 === currentStep) {
            text.classList.add('active');
        } else {
            text.classList.remove('active');
        }
    });
}

function initializeOtpInputs() {
    const otpContainer = document.getElementById('otpContainer');
    if (!otpContainer) return;
    
    otpContainer.innerHTML = '';
    
    for (let i = 0; i < 6; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 1;
        input.className = 'otp-input';
        input.dataset.index = i;
        
        input.addEventListener('input', function(e) {
            if (this.value.length === 1) {
                const nextInput = this.nextElementSibling;
                if (nextInput) {
                    nextInput.focus();
                }
            }
        });
        
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value === '') {
                const prevInput = this.previousElementSibling;
                if (prevInput) {
                    prevInput.focus();
                }
            }
        });
        
        otpContainer.appendChild(input);
    }
    
    const firstInput = otpContainer.querySelector('.otp-input');
    if (firstInput) {
        firstInput.focus();
    }
}

function startOtpTimer() {
    clearInterval(otpTimer);
    countdown = 60;
    
    const countdownEl = document.getElementById('countdown');
    const resendBtn = document.getElementById('resendOtpBtn');
    
    if (countdownEl) countdownEl.textContent = countdown;
    if (resendBtn) resendBtn.disabled = true;
    
    otpTimer = setInterval(() => {
        countdown--;
        
        if (countdownEl) countdownEl.textContent = countdown;
        
        if (countdown <= 0) {
            clearInterval(otpTimer);
            if (resendBtn) {
                resendBtn.disabled = false;
            }
            if (countdownEl) {
                countdownEl.parentElement.style.display = 'none';
            }
        }
    }, 1000);
}

function verifyOtp() {
    const otpInputs = document.querySelectorAll('.otp-input');
    let otp = '';
    
    otpInputs.forEach(input => {
        otp += input.value;
    });
    
    if (otp.length !== 6) {
        alert('Please enter the complete 6-digit OTP');
        return;
    }
    
    alert('OTP verified successfully!');
    goToNextStep();
}

function resendOtp() {
    alert('New OTP sent to your contact');
    startOtpTimer();
    
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        countdownEl.parentElement.style.display = 'block';
    }
    
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach(input => {
        input.value = '';
    });
    
    if (otpInputs[0]) {
        otpInputs[0].focus();
    }
}

function handleDetailsSubmit(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    
    if (!fullName || !email || !phone || !address || !password || !confirmPassword) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (!terms) {
        alert('Please agree to the terms and conditions');
        return;
    }
    
    let additionalData = {};
    if (currentRole === 'worker') {
        const selectedRoles = [];
        const jobRoleCheckboxes = document.querySelectorAll('input[name="jobRoles"]:checked');
        jobRoleCheckboxes.forEach(checkbox => {
            selectedRoles.push(checkbox.value);
        });
        
        if (selectedRoles.length === 0) {
            alert('Please select at least one job role');
            return;
        }
        
        additionalData = {
            jobRoles: selectedRoles
        };
    }
    
    const userData = {
        role: currentRole,
        fullName,
        email,
        phone,
        address,
        ...additionalData,
        createdAt: new Date().toISOString()
    };
    
    alert('Creating your account...');
    
    setTimeout(() => {
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('userRole', currentRole);
        
        goToNextStep();
    }, 1500);
}
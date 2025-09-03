
        // In-memory storage for demo purposes (replaces localStorage)
        let currentUser = null;
        let registeredUsers = [
            { email: 'admin@bakery.com', password: 'admin123', fullName: 'Admin User', role: 'ROLE_ADMIN' },
            { email: 'staff@bakery.com', password: 'staff123', fullName: 'Staff User', role: 'ROLE_STAFF' },
            { email: 'customer@bakery.com', password: 'customer123', fullName: 'Customer User', role: 'ROLE_CUSTOMER' }
        ];

        // Form switching functionality
        const container = document.getElementById('container');
        const loginContainer = document.getElementById('loginContainer');
        const signupContainer = document.getElementById('signupContainer');
        const signUpBtn = document.getElementById('signUpBtn');
        const signInBtn = document.getElementById('signInBtn');
        const mobileSignInBtn = document.getElementById('mobileSignInBtn');
        const mobileSignUpBtn = document.getElementById('mobileSignUpBtn');

        // Desktop buttons
        if (signUpBtn) {
            signUpBtn.addEventListener('click', () => {
                loginContainer.style.transform = 'translateX(-100%)';
                signupContainer.style.transform = 'translateX(0%)';
                updateMobileButtons(false);
            });
        }

        if (signInBtn) {
            signInBtn.addEventListener('click', () => {
                loginContainer.style.transform = 'translateX(0%)';
                signupContainer.style.transform = 'translateX(100%)';
                updateMobileButtons(true);
            });
        }

        // Mobile buttons
        mobileSignInBtn.addEventListener('click', () => {
            loginContainer.style.transform = 'translateX(0%)';
            signupContainer.style.transform = 'translateX(100%)';
            updateMobileButtons(true);
        });

        mobileSignUpBtn.addEventListener('click', () => {
            loginContainer.style.transform = 'translateX(-100%)';
            signupContainer.style.transform = 'translateX(0%)';
            updateMobileButtons(false);
        });

        function updateMobileButtons(isSignIn) {
            if (isSignIn) {
                mobileSignInBtn.classList.add('opacity-50');
                mobileSignUpBtn.classList.remove('opacity-50');
            } else {
                mobileSignInBtn.classList.remove('opacity-50');
                mobileSignUpBtn.classList.add('opacity-50');
            }
        }

        // Toast notification function
        function showToast(message, type = 'info') {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            
            toastMessage.textContent = message;
            
            // Add color based on type
            toast.className = 'toast bg-white border rounded-lg shadow-lg p-4 max-w-sm';
            if (type === 'success') {
                toast.classList.add('border-green-500');
                toastMessage.className = 'text-green-800';
            } else if (type === 'error') {
                toast.classList.add('border-red-500');
                toastMessage.className = 'text-red-800';
            } else {
                toast.classList.add('border-blue-500');
                toastMessage.className = 'text-blue-800';
            }
            
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Demo login function (replaces API call)
        function demoLogin(email, password) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    const user = registeredUsers.find(u => u.email === email && u.password === password);
                    if (user) {
                        resolve({ success: true, ...user });
                    } else {
                        resolve({ success: false, message: 'Invalid credentials' });
                    }
                }, 500); // Simulate network delay
            });
        }

        // Demo signup function (replaces API call)
        function demoSignup(userData) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    const existingUser = registeredUsers.find(u => u.email === userData.email);
                    if (existingUser) {
                        resolve({ success: false, message: 'Email already exists' });
                    } else {
                        registeredUsers.push(userData);
                        resolve({ success: true, message: 'Account created successfully' });
                    }
                }, 500); // Simulate network delay
            });
        }

        // LOGIN LOGIC
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            if (email && password) {
                try {
                    const result = await demoLogin(email, password);
                    if (result.success) {
                        currentUser = result;
                        showToast('Login successful! Welcome, ' + result.fullName, 'success');
                        setTimeout(() => {
                            document.getElementById('successSection').style.display = 'flex';
                        }, 1000);
                    } else {
                        showToast('Login failed: ' + result.message, 'error');
                    }
                } catch (error) {
                    showToast('Error: ' + error.message, 'error');
                }
            } else {
                showToast('Please fill in all fields', 'error');
            }
        });

        // SIGNUP LOGIC
        document.getElementById('signupForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const mobileNo = document.getElementById('signupMobileNo').value;
            const email = document.getElementById('signupEmail').value;
            const fullName = document.getElementById('signupFullName').value;
            const gender = document.getElementById('signupGender').value;
            const password = document.getElementById('signupPassword').value;
            const role = document.getElementById('signupRole').value;
            
            if (mobileNo && email && fullName && gender && password && role) {
                try {
                    const result = await demoSignup({ mobileNo, email, fullName, gender, password, role });
                    if (result.success) {
                        showToast('Account created successfully! Please sign in.', 'success');
                        setTimeout(() => {
                            loginContainer.style.transform = 'translateX(0%)';
                            signupContainer.style.transform = 'translateX(100%)';
                            updateMobileButtons(true);
                            // Clear form
                            document.getElementById('signupForm').reset();
                        }, 1200);
                    } else {
                        showToast('Signup failed: ' + result.message, 'error');
                    }
                } catch (error) {
                    showToast('Error: ' + error.message, 'error');
                }
            } else {
                showToast('Please fill in all fields', 'error');
            }
        });

        // Close success modal
        function closeSuccessModal() {
            document.getElementById('successSection').style.display = 'none';
            // Reset forms
            document.getElementById('loginForm').reset();
            currentUser = null;
        }

        // Initialize mobile buttons
        updateMobileButtons(true);

        // Add some demo info on page load
        setTimeout(() => {
            showToast('Demo credentials: admin@bakery.com / admin123', 'info');
        }, 1000);
    
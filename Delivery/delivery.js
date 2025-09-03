
        // Sample data
        let currentUser = null;
        let orders = [
            {
                id: 'ORD001',
                customerName: 'John Doe',
                address: '123 Main St, Mumbai',
                items: 'Pizza, Burger, Coke',
                estimatedTime: '12:30 PM',
                status: 'pending',
                earnings: 120,
                date: new Date().toISOString().split('T')[0]
            },
            {
                id: 'ORD002',
                customerName: 'Jane Smith',
                address: '456 Park Ave, Mumbai',
                items: 'Biryani, Raita',
                estimatedTime: '1:15 PM',
                status: 'accepted',
                earnings: 200,
                date: new Date().toISOString().split('T')[0]
            },
            {
                id: 'ORD003',
                customerName: 'Mike Johnson',
                address: '789 Oak Rd, Mumbai',
                items: 'Chinese Combo',
                estimatedTime: '2:00 PM',
                status: 'started',
                earnings: 150,
                date: new Date().toISOString().split('T')[0]
            }
        ];

        let pastOrders = [
            {
                id: 'ORD100',
                customerName: 'Sarah Wilson',
                address: '321 Pine St, Mumbai',
                deliveryDate: '2024-06-17',
                earnings: 180,
                status: 'completed'
            },
            {
                id: 'ORD101',
                customerName: 'Tom Brown',
                address: '654 Elm St, Mumbai',
                deliveryDate: '2024-06-17',
                earnings: 95,
                status: 'completed'
            }
        ];

        // Login functionality
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple validation (in real app, this would be server-side)
            if (username === 'delivery' && password === 'password') {
                currentUser = { username: username, name: 'Delivery Boy' };
                showDashboard();
            } else {
                showLoginError('Invalid username or password');
            }
        });

        function showLoginError(message) {
            const errorDiv = document.getElementById('loginError');
            errorDiv.textContent = message;
            errorDiv.classList.remove('hidden');
            
            setTimeout(() => {
                errorDiv.classList.add('hidden');
            }, 3000);
        }

        function showDashboard() {
            document.getElementById('loginScreen').classList.add('hidden');
            document.getElementById('dashboardScreen').classList.remove('hidden');
            
            document.getElementById('welcomeMessage').textContent = `Welcome, ${currentUser.name}`;
            updateDateTime();
            updateDashboardStats();
            renderTodayOrders();
            renderPastOrders();
            renderEarningsReport();
            
            // Update time every minute
            setInterval(updateDateTime, 60000);
        }

        function updateDateTime() {
            const now = new Date();
            document.getElementById('currentDate').textContent = now.toLocaleDateString();
            document.getElementById('currentTime').textContent = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        }

        // Tab functionality
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                switchTab(tabName);
            });
        });

        document.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                if (tabName) {
                    switchTab(tabName);
                }
            });
        });

        function switchTab(tabName) {
            // Update nav buttons
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active', 'border-blue-600', 'text-blue-600');
                btn.classList.add('text-gray-600');
            });
            
            document.querySelector(`[data-tab="${tabName}"]`).classList.add('active', 'border-blue-600', 'text-blue-600');
            document.querySelector(`[data-tab="${tabName}"]`).classList.remove('text-gray-600');
            
            // Show/hide tab content
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.add('hidden');
            });
            
            document.getElementById(`${tabName}Tab`).classList.remove('hidden');
        }

        function updateDashboardStats() {
            const todayOrders = orders.filter(order => order.date === new Date().toISOString().split('T')[0]);
            const completedOrders = todayOrders.filter(order => order.status === 'delivered');
            const todayEarnings = completedOrders.reduce((sum, order) => sum + order.earnings, 0);
            
            document.getElementById('todayOrdersCount').textContent = todayOrders.length;
            document.getElementById('completedOrdersCount').textContent = completedOrders.length;
            document.getElementById('todayEarnings').textContent = `₹${todayEarnings}`;
            document.getElementById('todayEarningsDetail').textContent = `₹${todayEarnings}`;
            document.getElementById('todayDeliveryCount').textContent = completedOrders.length;
            
            // Calculate weekly earnings (mock data)
            const weeklyEarnings = todayEarnings + pastOrders.reduce((sum, order) => sum + order.earnings, 0);
            document.getElementById('weeklyEarnings').textContent = `₹${weeklyEarnings}`;
        }

        function renderTodayOrders() {
            const container = document.getElementById('todayOrdersList');
            const todayOrders = orders.filter(order => order.date === new Date().toISOString().split('T')[0]);
            
            if (todayOrders.length === 0) {
                container.innerHTML = '<div class="p-4 text-center text-gray-500">No orders for today</div>';
                return;
            }
            
            container.innerHTML = todayOrders.map(order => `
                <div class="p-4 hover:bg-gray-50">
                    <div class="flex justify-between items-start mb-2">
                        <div>
                            <h4 class="font-medium">${order.id}</h4>
                            <p class="text-sm text-gray-600">${order.customerName}</p>
                        </div>
                        <span class="status-badge px-2 py-1 rounded-full text-xs ${getStatusBadgeClass(order.status)}">
                            ${order.status.toUpperCase()}
                        </span>
                    </div>
                    <div class="text-sm text-gray-600 mb-2">
                        <p><i class="fas fa-map-marker-alt mr-1"></i> ${order.address}</p>
                        <p><i class="fas fa-shopping-bag mr-1"></i> ${order.items}</p>
                        <p><i class="fas fa-clock mr-1"></i> ${order.estimatedTime}</p>
                        <p><i class="fas fa-rupee-sign mr-1"></i> ₹${order.earnings}</p>
                    </div>
                    <div class="flex space-x-2">
                        ${getOrderActionButtons(order)}
                    </div>
                </div>
            `).join('');
        }

        function getStatusBadgeClass(status) {
            const classes = {
                'pending': 'bg-yellow-100 text-yellow-800',
                'accepted': 'bg-blue-100 text-blue-800',
                'started': 'bg-orange-100 text-orange-800',
                'delivered': 'bg-green-100 text-green-800',
                'declined': 'bg-red-100 text-red-800'
            };
            return classes[status] || 'bg-gray-100 text-gray-800';
        }

        function getOrderActionButtons(order) {
            switch(order.status) {
                case 'pending':
                    return `
                        <button onclick="updateOrderStatus('${order.id}', 'accepted')" class="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                            Accept
                        </button>
                        <button onclick="updateOrderStatus('${order.id}', 'declined')" class="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                            Decline
                        </button>
                    `;
                case 'accepted':
                    return `
                        <button onclick="updateOrderStatus('${order.id}', 'started')" class="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                            Start Delivery
                        </button>
                    `;
                case 'started':
                    return `
                        <button onclick="updateOrderStatus('${order.id}', 'delivered')" class="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                            Mark Delivered
                        </button>
                    `;
                default:
                    return '';
            }
        }

        function updateOrderStatus(orderId, newStatus) {
            const orderIndex = orders.findIndex(order => order.id === orderId);
            if (orderIndex !== -1) {
                orders[orderIndex].status = newStatus;
                
                if (newStatus === 'delivered') {
                    orders[orderIndex].deliveryTime = new Date().toLocaleTimeString();
                }
                
                renderTodayOrders();
                updateDashboardStats();
                renderEarningsReport();
                
                showNotification(`Order ${orderId} ${newStatus}!`, 'success');
            }
        }

        function renderPastOrders() {
            const container = document.getElementById('pastOrdersList');
            
            if (pastOrders.length === 0) {
                container.innerHTML = '<div class="p-4 text-center text-gray-500">No past orders</div>';
                return;
            }
            
            container.innerHTML = pastOrders.map(order => `
                <div class="p-4 hover:bg-gray-50">
                    <div class="flex justify-between items-start mb-2">
                        <div>
                            <h4 class="font-medium">${order.id}</h4>
                            <p class="text-sm text-gray-600">${order.customerName}</p>
                        </div>
                        <span class="px-2 py-1 rounded-full text-xs ${getStatusBadgeClass(order.status)}">
                            ${order.status.toUpperCase()}
                        </span>
                    </div>
                    <div class="text-sm text-gray-600">
                        <p><i class="fas fa-calendar mr-1"></i> ${new Date(order.deliveryDate).toLocaleDateString()}</p>
                        <p><i class="fas fa-rupee-sign mr-1"></i> ₹${order.earnings}</p>
                    </div>
                </div>
            `).join('');
        }

        function renderEarningsReport() {
            const container = document.getElementById('earningsReport');
            const completedOrders = orders.filter(order => order.status === 'delivered');
            
            if (completedOrders.length === 0) {
                container.innerHTML = '<p class="text-gray-500">No completed deliveries today</p>';
                return;
            }
            
            container.innerHTML = completedOrders.map(order => `
                <div class="flex justify-between items-center py-2 border-b border-gray-100">
                    <div>
                        <p class="font-medium">${order.id}</p>
                        <p class="text-sm text-gray-600">${order.customerName}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-medium">₹${order.earnings}</p>
                        <p class="text-xs text-gray-500">${order.deliveryTime || 'Today'}</p>
                    </div>
                </div>
            `).join('');
        }

        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification bg-white border-l-4 ${type === 'success' ? 'border-green-500' : 'border-blue-500'} p-4 shadow-lg rounded mb-2`;
            notification.innerHTML = `
                <div class="flex justify-between items-center">
                    <div class="flex items-center">
                        <i class="fas ${type === 'success' ? 'fa-check-circle text-green-500' : 'fa-info-circle text-blue-500'} mr-2"></i>
                        <span>${message}</span>
                    </div>
                    <button onclick="this.parentElement.parentElement.remove()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            document.getElementById('notifications').appendChild(notification);
            
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 5000);
        }

        function simulateNewOrder() {
            const newOrder = {
                id: 'ORD' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
                customerName: 'New Customer',
                address: 'Sample Address, Mumbai',
                items: 'Special Order',
                estimatedTime: new Date(Date.now() + 60*60*1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
                status: 'pending',
                earnings: Math.floor(Math.random() * 200) + 100,
                date: new Date().toISOString().split('T')[0]
            };
            
            orders.push(newOrder);
            renderTodayOrders();
            updateDashboardStats();
            showNotification(`New order ${newOrder.id} received!`, 'info');
        }

        // Logout functionality
        document.getElementById('logoutBtn').addEventListener('click', function() {
            currentUser = null;
            document.getElementById('dashboardScreen').classList.add('hidden');
            document.getElementById('loginScreen').classList.remove('hidden');
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
        });

        // Modal functionality
        document.getElementById('closeModal').addEventListener('click', function() {
            document.getElementById('orderModal').classList.add('hidden');
        });

        // Close modal when clicking outside
        document.getElementById('orderModal').addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.add('hidden');
            }
        });

        // Initialize
        updateDateTime();
   

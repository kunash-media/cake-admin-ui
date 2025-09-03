
        // Sample data
        let currentUser = null;
        let supportTickets = [
            {
                id: 'TKT001',
                customerName: 'John Doe',
                customerEmail: 'john.doe@email.com',
                customerPhone: '+91-9876543210',
                issueSummary: 'Order not delivered',
                issueDescription: 'I placed an order yesterday but it has not been delivered yet. The delivery status shows delivered but I never received it.',
                priority: 'high',
                status: 'open',
                createdDate: new Date('2024-06-18T09:30:00'),
                relatedOrderId: 'ORD001',
                assignedAgent: 'support',
                history: [
                    { date: new Date('2024-06-18T09:30:00'), action: 'Ticket created', agent: 'System' }
                ]
            },
            {
                id: 'TKT002',
                customerName: 'Jane Smith',
                customerEmail: 'jane.smith@email.com',
                customerPhone: '+91-9876543211',
                issueSummary: 'Wrong item delivered',
                issueDescription: 'I ordered a pizza but received a burger instead. Please help me get the correct order.',
                priority: 'medium',
                status: 'in-progress',
                createdDate: new Date('2024-06-18T10:15:00'),
                relatedOrderId: 'ORD002',
                assignedAgent: 'support',
                history: [
                    { date: new Date('2024-06-18T10:15:00'), action: 'Ticket created', agent: 'System' },
                    { date: new Date('2024-06-18T10:30:00'), action: 'Ticket assigned to agent', agent: 'System' }
                ]
            },
            {
                id: 'TKT003',
                customerName: 'Mike Johnson',
                customerEmail: 'mike.johnson@email.com',
                customerPhone: '+91-9876543212',
                issueSummary: 'Refund request',
                issueDescription: 'Food quality was poor. Requesting full refund for order ORD003.',
                priority: 'low',
                status: 'open',
                createdDate: new Date('2024-06-18T11:00:00'),
                relatedOrderId: 'ORD003',
                assignedAgent: 'support',
                history: [
                    { date: new Date('2024-06-18T11:00:00'), action: 'Ticket created', agent: 'System' }
                ]
            }
        ];

        let orders = [
            {
                id: 'ORD001',
                customerName: 'John Doe',
                address: '123 Main St, Mumbai',
                items: 'Pizza Margherita, Coke',
                status: 'delivered',
                orderDate: new Date('2024-06-17T19:30:00'),
                deliveryDate: new Date('2024-06-17T20:15:00'),
                totalAmount: 450,
                specialInstructions: 'Ring the bell twice'
            },
            {
                id: 'ORD002',
                customerName: 'Jane Smith',
                address: '456 Park Ave, Mumbai',
                items: 'Chicken Burger, Fries',
                status: 'delivered',
                orderDate: new Date('2024-06-18T12:00:00'),
                deliveryDate: new Date('2024-06-18T12:45:00'),
                totalAmount: 350,
                specialInstructions: 'No onions'
            },
            {
                id: 'ORD003',
                customerName: 'Mike Johnson',
                address: '789 Oak Rd, Mumbai',
                items: 'Biryani, Raita',
                status: 'delivered',
                orderDate: new Date('2024-06-18T13:30:00'),
                deliveryDate: new Date('2024-06-18T14:15:00'),
                totalAmount: 280,
                specialInstructions: 'Medium spicy'
            }
        ];

        let resolvedTickets = [
            {
                id: 'TKT100',
                customerName: 'Sarah Wilson',
                issueSummary: 'Payment issue resolved',
                priority: 'medium',
                status: 'resolved',
                createdDate: new Date('2024-06-17T14:30:00'),
                resolvedDate: new Date('2024-06-17T16:00:00'),
                resolution: 'Payment processed successfully after technical issue was fixed.'
            }
        ];

        // Login functionality
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username === 'support' && password === 'password') {
                currentUser = { username: username, name: 'Support Agent' };
                showDashboard();
            } else {
                showLoginError('Invalid username or password');
            }
        });

        // Logout functionality
        document.getElementById('logoutBtn').addEventListener('click', function() {
            currentUser = null;
            document.getElementById('dashboardScreen').classList.add('hidden');
            document.getElementById('loginScreen').classList.remove('hidden');
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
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
            renderRecentTickets();
            renderTickets();
            renderOrders('today');
            renderResolvedTickets();
            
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
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active', 'border-blue-600', 'text-blue-600');
                btn.classList.add('text-gray-600');
            });
            
            document.querySelector(`[data-tab="${tabName}"]`).classList.add('active', 'border-blue-600', 'text-blue-600');
            document.querySelector(`[data-tab="${tabName}"]`).classList.remove('text-gray-600');
            
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.add('hidden');
            });
            
            document.getElementById(`${tabName}Tab`).classList.remove('hidden');
        }

        function updateDashboardStats() {
            const openTickets = supportTickets.filter(ticket => ticket.status === 'open');
            const inProgressTickets = supportTickets.filter(ticket => ticket.status === 'in-progress');
            const resolvedToday = resolvedTickets.filter(ticket => 
                ticket.resolvedDate && ticket.resolvedDate.toDateString() === new Date().toDateString()
            );
            const todayOrders = orders.filter(order => 
                order.orderDate.toDateString() === new Date().toDateString()
            );

            document.getElementById('openTicketsCount').textContent = openTickets.length;
            document.getElementById('inProgressCount').textContent = inProgressTickets.length;
            document.getElementById('resolvedTodayCount').textContent = resolvedToday.length;
            document.getElementById('todayOrdersCount').textContent = todayOrders.length;
        }

        function renderRecentTickets() {
            const recentTicketsList = document.getElementById('recentTicketsList');
            recentTicketsList.innerHTML = '';
            
            // Sort tickets by date (newest first) and take the first 3
            const recentTickets = [...supportTickets]
                .sort((a, b) => b.createdDate - a.createdDate)
                .slice(0, 3);
            
            recentTickets.forEach(ticket => {
                const priorityClass = getPriorityClass(ticket.priority);
                const statusClass = getStatusClass(ticket.status);
                
                const ticketElement = document.createElement('div');
                ticketElement.className = 'p-3 border rounded-lg hover:bg-gray-50 cursor-pointer';
                ticketElement.innerHTML = `
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="font-medium">${ticket.issueSummary}</p>
                            <p class="text-sm text-gray-600">${ticket.customerName} • ${ticket.createdDate.toLocaleString()}</p>
                        </div>
                        <div class="flex space-x-2">
                            <span class="${priorityClass} text-xs px-2 py-1 rounded-full">${ticket.priority}</span>
                            <span class="${statusClass} text-xs px-2 py-1 rounded-full">${ticket.status}</span>
                        </div>
                    </div>
                `;
                ticketElement.addEventListener('click', () => openTicketModal(ticket.id));
                recentTicketsList.appendChild(ticketElement);
            });
        }

        function renderTickets(searchTerm = '', priorityFilter = '', statusFilter = '') {
            const ticketsList = document.getElementById('ticketsList');
            ticketsList.innerHTML = '';
            
            let filteredTickets = [...supportTickets];
            
            if (searchTerm) {
                const searchLower = searchTerm.toLowerCase();
                filteredTickets = filteredTickets.filter(ticket => 
                    ticket.customerName.toLowerCase().includes(searchLower) || 
                    ticket.issueSummary.toLowerCase().includes(searchLower) ||
                    ticket.id.toLowerCase().includes(searchLower)
                );
            }
            
            if (priorityFilter) {
                filteredTickets = filteredTickets.filter(ticket => ticket.priority === priorityFilter);
            }
            
            if (statusFilter) {
                filteredTickets = filteredTickets.filter(ticket => ticket.status === statusFilter);
            }
            
            if (filteredTickets.length === 0) {
                ticketsList.innerHTML = '<div class="p-4 text-center text-gray-500">No tickets found</div>';
                return;
            }
            
            filteredTickets.forEach(ticket => {
                const priorityClass = getPriorityClass(ticket.priority);
                const statusClass = getStatusClass(ticket.status);
                
                const ticketElement = document.createElement('div');
                ticketElement.className = `p-4 hover:bg-gray-50 cursor-pointer flex justify-between items-center priority-${ticket.priority}`;
                ticketElement.innerHTML = `
                    <div class="flex-1">
                        <div class="flex items-center space-x-3">
                            <span class="font-medium text-blue-600">${ticket.id}</span>
                            <p class="font-medium">${ticket.issueSummary}</p>
                        </div>
                        <p class="text-sm text-gray-600 mt-1">${ticket.customerName} • ${ticket.createdDate.toLocaleString()}</p>
                    </div>
                    <div class="flex space-x-2">
                        <span class="${priorityClass} text-xs px-2 py-1 rounded-full">${ticket.priority}</span>
                        <span class="${statusClass} text-xs px-2 py-1 rounded-full">${ticket.status}</span>
                        <button class="view-ticket-btn px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm" data-id="${ticket.id}">
                            View
                        </button>
                    </div>
                `;
                ticketsList.appendChild(ticketElement);
            });
            
            // Add event listeners to view buttons
            document.querySelectorAll('.view-ticket-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const ticketId = btn.getAttribute('data-id');
                    openTicketModal(ticketId);
                });
            });
        }

        function renderOrders(filter) {
            const ordersList = document.getElementById('ordersList');
            ordersList.innerHTML = '';
            
            let filteredOrders = [...orders];
            
            if (filter === 'today') {
                filteredOrders = filteredOrders.filter(order => 
                    order.orderDate.toDateString() === new Date().toDateString()
                );
            } else if (filter === 'past') {
                filteredOrders = filteredOrders.filter(order => 
                    order.orderDate.toDateString() !== new Date().toDateString()
                );
            }
            
            if (filteredOrders.length === 0) {
                ordersList.innerHTML = '<div class="p-4 text-center text-gray-500">No orders found</div>';
                return;
            }
            
            filteredOrders.forEach(order => {
                const statusClass = getOrderStatusClass(order.status);
                
                const orderElement = document.createElement('div');
                orderElement.className = 'p-4 hover:bg-gray-50 cursor-pointer';
                orderElement.innerHTML = `
                    <div class="flex justify-between items-center">
                        <div>
                            <div class="flex items-center space-x-3">
                                <span class="font-medium text-blue-600">${order.id}</span>
                                <p class="font-medium">${order.customerName}</p>
                            </div>
                            <p class="text-sm text-gray-600 mt-1">${order.address}</p>
                            <p class="text-sm mt-1">${order.items}</p>
                        </div>
                        <div class="flex items-center space-x-4">
                            <span class="${statusClass} text-xs px-2 py-1 rounded-full">${order.status}</span>
                            <span class="font-medium">₹${order.totalAmount}</span>
                            <button class="view-order-btn px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm" data-id="${order.id}">
                                View
                            </button>
                        </div>
                    </div>
                `;
                ordersList.appendChild(orderElement);
            });
            
            // Add event listeners to view buttons
            document.querySelectorAll('.view-order-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const orderId = btn.getAttribute('data-id');
                    openOrderModal(orderId);
                });
            });
        }

        function renderResolvedTickets() {
            const resolvedTicketsList = document.getElementById('resolvedTicketsList');
            resolvedTicketsList.innerHTML = '';
            
            if (resolvedTickets.length === 0) {
                resolvedTicketsList.innerHTML = '<div class="p-4 text-center text-gray-500">No resolved tickets found</div>';
                return;
            }
            
            resolvedTickets.forEach(ticket => {
                const priorityClass = getPriorityClass(ticket.priority);
                
                const ticketElement = document.createElement('div');
                ticketElement.className = 'p-4 hover:bg-gray-50 cursor-pointer';
                ticketElement.innerHTML = `
                    <div class="flex justify-between items-center">
                        <div>
                            <div class="flex items-center space-x-3">
                                <span class="font-medium text-blue-600">${ticket.id}</span>
                                <p class="font-medium">${ticket.issueSummary}</p>
                            </div>
                            <p class="text-sm text-gray-600 mt-1">${ticket.customerName} • Resolved on ${ticket.resolvedDate.toLocaleString()}</p>
                        </div>
                        <div class="flex items-center space-x-4">
                            <span class="${priorityClass} text-xs px-2 py-1 rounded-full">${ticket.priority}</span>
                            <button class="view-resolved-ticket-btn px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm" data-id="${ticket.id}">
                                View
                            </button>
                        </div>
                    </div>
                `;
                resolvedTicketsList.appendChild(ticketElement);
            });
            
            // Add event listeners to view buttons
            document.querySelectorAll('.view-resolved-ticket-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const ticketId = btn.getAttribute('data-id');
                    openResolvedTicketModal(ticketId);
                });
            });
        }

        function getPriorityClass(priority) {
            switch(priority) {
                case 'high': return 'bg-red-100 text-red-800';
                case 'medium': return 'bg-yellow-100 text-yellow-800';
                case 'low': return 'bg-green-100 text-green-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        }

        function getStatusClass(status) {
            switch(status) {
                case 'open': return 'bg-blue-100 text-blue-800';
                case 'in-progress': return 'bg-purple-100 text-purple-800';
                case 'resolved': return 'bg-green-100 text-green-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        }

        function getOrderStatusClass(status) {
            switch(status) {
                case 'delivered': return 'bg-green-100 text-green-800';
                case 'pending': return 'bg-yellow-100 text-yellow-800';
                case 'cancelled': return 'bg-red-100 text-red-800';
                default: return 'bg-gray-100 text-gray-800';
            }
        }

        function openTicketModal(ticketId) {
            const ticket = supportTickets.find(t => t.id === ticketId);
            if (!ticket) return;
            
            const modalContent = document.getElementById('ticketModalContent');
            const relatedOrder = orders.find(o => o.id === ticket.relatedOrderId);
            
            let orderDetails = '<p class="text-gray-500">No related order</p>';
            if (relatedOrder) {
                orderDetails = `
                    <div class="bg-gray-50 p-3 rounded-lg mb-4">
                        <div class="flex justify-between items-center mb-2">
                            <h4 class="font-medium">Order ${relatedOrder.id}</h4>
                            <span class="${getOrderStatusClass(relatedOrder.status)} text-xs px-2 py-1 rounded-full">${relatedOrder.status}</span>
                        </div>
                        <p class="text-sm"><strong>Items:</strong> ${relatedOrder.items}</p>
                        <p class="text-sm"><strong>Address:</strong> ${relatedOrder.address}</p>
                        <p class="text-sm"><strong>Total:</strong> ₹${relatedOrder.totalAmount}</p>
                        <p class="text-sm"><strong>Special Instructions:</strong> ${relatedOrder.specialInstructions || 'None'}</p>
                    </div>
                `;
            }
            
            let historyItems = '';
            ticket.history.forEach(item => {
                historyItems += `
                    <div class="mb-2 pb-2 border-b border-gray-100">
                        <p class="text-sm font-medium">${item.action}</p>
                        <p class="text-xs text-gray-500">${item.date.toLocaleString()} by ${item.agent}</p>
                    </div>
                `;
            });
            
            modalContent.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="md:col-span-2">
                        <h4 class="font-medium text-lg mb-2">${ticket.issueSummary}</h4>
                        <p class="text-gray-700 mb-4">${ticket.issueDescription}</p>
                        
                        <div class="bg-gray-50 p-4 rounded-lg mb-4">
                            <h5 class="font-medium mb-2">Add Response</h5>
                            <textarea id="ticketResponse" rows="3" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 mb-2" placeholder="Enter your response..."></textarea>
                            <div class="flex justify-between items-center">
                                <div>
                                    <label class="inline-flex items-center">
                                        <input type="checkbox" id="notifyCustomer" class="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" checked>
                                        <span class="ml-2 text-sm">Notify customer</span>
                                    </label>
                                </div>
                                <div class="flex space-x-2">
                                    <select id="ticketStatus" class="px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm">
                                        <option value="open" ${ticket.status === 'open' ? 'selected' : ''}>Open</option>
                                        <option value="in-progress" ${ticket.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                                        <option value="resolved">Resolved</option>
                                    </select>
                                    <button id="saveTicketResponse" class="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm" data-id="${ticket.id}">
                                        Save
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-medium mb-2">Attach Files</h5>
                            <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                                <i class="fas fa-cloud-upload-alt text-gray-400 text-2xl mb-2"></i>
                                <p class="text-sm text-gray-600">Drag & drop files here or click to browse</p>
                                <input type="file" class="hidden" id="fileUpload">
                                <button id="browseFilesBtn" class="mt-2 px-3 py-1 bg-gray-200 text-gray-700 rounded-lg text-sm">
                                    Browse Files
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <div class="bg-gray-50 p-4 rounded-lg mb-4">
                            <h5 class="font-medium mb-2">Customer Details</h5>
                            <p class="text-sm"><strong>Name:</strong> ${ticket.customerName}</p>
                            <p class="text-sm"><strong>Email:</strong> ${ticket.customerEmail}</p>
                            <p class="text-sm"><strong>Phone:</strong> ${ticket.customerPhone}</p>
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg mb-4">
                            <h5 class="font-medium mb-2">Related Order</h5>
                            ${orderDetails}
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-medium mb-2">Ticket History</h5>
                            ${historyItems}
                        </div>
                    </div>
                </div>
            `;
            
            document.getElementById('ticketModal').classList.remove('hidden');
            
            // Add event listeners for modal
            document.getElementById('saveTicketResponse').addEventListener('click', () => {
                const responseText = document.getElementById('ticketResponse').value;
                const newStatus = document.getElementById('ticketStatus').value;
                const notifyCustomer = document.getElementById('notifyCustomer').checked;
                
                if (newStatus === 'resolved') {
                    resolveTicket(ticket.id, responseText, notifyCustomer);
                } else {
                    updateTicket(ticket.id, responseText, newStatus, notifyCustomer);
                }
            });
            
            document.getElementById('browseFilesBtn').addEventListener('click', () => {
                document.getElementById('fileUpload').click();
            });
        }

        function openOrderModal(orderId) {
            const order = orders.find(o => o.id === orderId);
            if (!order) return;
            
            const modalContent = document.getElementById('orderModalContent');
            
            modalContent.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 class="font-medium text-lg mb-2">Order ${order.id}</h4>
                        <div class="bg-gray-50 p-4 rounded-lg mb-4">
                            <h5 class="font-medium mb-2">Customer Details</h5>
                            <p class="text-sm"><strong>Name:</strong> ${order.customerName}</p>
                            <p class="text-sm"><strong>Address:</strong> ${order.address}</p>
                            <p class="text-sm"><strong>Special Instructions:</strong> ${order.specialInstructions || 'None'}</p>
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-medium mb-2">Order Timeline</h5>
                            <div class="space-y-2">
                                <div class="flex items-start">
                                    <div class="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                                        <i class="fas fa-shopping-cart text-blue-600 text-xs"></i>
                                    </div>
                                    <div>
                                        <p class="text-sm font-medium">Order Placed</p>
                                        <p class="text-xs text-gray-500">${order.orderDate.toLocaleString()}</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <div class="bg-green-100 p-1 rounded-full mr-3 mt-1">
                                        <i class="fas fa-truck text-green-600 text-xs"></i>
                                    </div>
                                    <div>
                                        <p class="text-sm font-medium">Order Delivered</p>
                                        <p class="text-xs text-gray-500">${order.deliveryDate.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <div class="bg-gray-50 p-4 rounded-lg mb-4">
                            <h5 class="font-medium mb-2">Order Summary</h5>
                            <div class="border-b border-gray-200 pb-2 mb-2">
                                <p class="text-sm font-medium">${order.items}</p>
                            </div>
                            <div class="flex justify-between py-2">
                                <p class="text-sm">Subtotal</p>
                                <p class="text-sm">₹${order.totalAmount}</p>
                            </div>
                            <div class="flex justify-between py-2">
                                <p class="text-sm">Delivery Fee</p>
                                <p class="text-sm">₹0</p>
                            </div>
                            <div class="flex justify-between py-2 border-t border-gray-200 mt-2">
                                <p class="text-sm font-medium">Total</p>
                                <p class="text-sm font-medium">₹${order.totalAmount}</p>
                            </div>
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-medium mb-2">Create Support Ticket</h5>
                            <p class="text-sm text-gray-600 mb-3">Create a new support ticket related to this order</p>
                            <button id="createTicketForOrder" class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" data-order="${order.id}">
                                Create Ticket
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            document.getElementById('orderModal').classList.remove('hidden');
            
            // Add event listener for create ticket button
            document.getElementById('createTicketForOrder').addEventListener('click', () => {
                const orderId = document.getElementById('createTicketForOrder').getAttribute('data-order');
                createNewTicket(orderId);
                document.getElementById('orderModal').classList.add('hidden');
            });
        }

        function openResolvedTicketModal(ticketId) {
            const ticket = resolvedTickets.find(t => t.id === ticketId);
            if (!ticket) return;
            
            const modalContent = document.getElementById('ticketModalContent');
            
            modalContent.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="md:col-span-2">
                        <h4 class="font-medium text-lg mb-2">${ticket.issueSummary}</h4>
                        <p class="text-gray-700 mb-4">${ticket.issueDescription || 'No description provided'}</p>
                        
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-medium mb-2">Resolution</h5>
                            <p class="text-gray-700">${ticket.resolution}</p>
                        </div>
                    </div>
                    
                    <div>
                        <div class="bg-gray-50 p-4 rounded-lg mb-4">
                            <h5 class="font-medium mb-2">Ticket Details</h5>
                            <p class="text-sm"><strong>Status:</strong> <span class="${getStatusClass('resolved')} px-2 py-1 rounded-full">Resolved</span></p>
                            <p class="text-sm"><strong>Priority:</strong> <span class="${getPriorityClass(ticket.priority)} px-2 py-1 rounded-full">${ticket.priority}</span></p>
                            <p class="text-sm"><strong>Created:</strong> ${ticket.createdDate.toLocaleString()}</p>
                            <p class="text-sm"><strong>Resolved:</strong> ${ticket.resolvedDate.toLocaleString()}</p>
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-medium mb-2">Customer Details</h5>
                            <p class="text-sm"><strong>Name:</strong> ${ticket.customerName}</p>
                            ${ticket.customerEmail ? `<p class="text-sm"><strong>Email:</strong> ${ticket.customerEmail}</p>` : ''}
                            ${ticket.customerPhone ? `<p class="text-sm"><strong>Phone:</strong> ${ticket.customerPhone}</p>` : ''}
                        </div>
                    </div>
                </div>
            `;
            
            document.getElementById('ticketModal').classList.remove('hidden');
        }

        function updateTicket(ticketId, response, newStatus, notifyCustomer) {
            const ticket = supportTickets.find(t => t.id === ticketId);
            if (!ticket) return;
            
            // Update ticket status
            ticket.status = newStatus;
            
            // Add response to history
            ticket.history.push({
                date: new Date(),
                action: response || 'Status updated',
                agent: currentUser.name
            });
            
            // Show notification
            showNotification('Ticket updated successfully', 'success');
            
            // Close modal
            document.getElementById('ticketModal').classList.add('hidden');
            
            // Refresh views
            updateDashboardStats();
            renderRecentTickets();
            renderTickets();
            
            // If notify customer is checked, show a message
            if (notifyCustomer) {
                setTimeout(() => {
                    showNotification('Customer notified about ticket update', 'info');
                }, 500);
            }
        }

        function resolveTicket(ticketId, resolution, notifyCustomer) {
            const ticketIndex = supportTickets.findIndex(t => t.id === ticketId);
            if (ticketIndex === -1) return;
            
            const ticket = supportTickets[ticketIndex];
            
            // Create resolved ticket object
            const resolvedTicket = {
                ...ticket,
                status: 'resolved',
                resolvedDate: new Date(),
                resolution: resolution || 'Ticket resolved'
            };
            
            // Remove from supportTickets and add to resolvedTickets
            supportTickets.splice(ticketIndex, 1);
            resolvedTickets.unshift(resolvedTicket);
            
            // Show notification
            showNotification('Ticket resolved successfully', 'success');
            
            // Close modal
            document.getElementById('ticketModal').classList.add('hidden');
            
            // Refresh views
            updateDashboardStats();
            renderRecentTickets();
            renderTickets();
            renderResolvedTickets();
            
            // If notify customer is checked, show a message
            if (notifyCustomer) {
                setTimeout(() => {
                    showNotification('Customer notified about resolution', 'info');
                }, 500);
            }
        }

        function createNewTicket(relatedOrderId = null) {
            document.getElementById('newTicketModal').classList.remove('hidden');
            
            if (relatedOrderId) {
                const order = orders.find(o => o.id === relatedOrderId);
                if (order) {
                    document.getElementById('newCustomerName').value = order.customerName;
                    document.getElementById('newRelatedOrderId').value = order.id;
                }
            }
        }

        function showNotification(message, type = 'info') {
            const notificationsContainer = document.getElementById('notifications');
            
            let bgColor = 'bg-blue-100 text-blue-800';
            let icon = 'fa-info-circle';
            
            if (type === 'success') {
                bgColor = 'bg-green-100 text-green-800';
                icon = 'fa-check-circle';
            } else if (type === 'error') {
                bgColor = 'bg-red-100 text-red-800';
                icon = 'fa-exclamation-circle';
            } else if (type === 'warning') {
                bgColor = 'bg-yellow-100 text-yellow-800';
                icon = 'fa-exclamation-triangle';
            }
            
            const notification = document.createElement('div');
            notification.className = `notification ${bgColor} p-3 rounded-lg shadow-md mb-2 flex items-center`;
            notification.innerHTML = `
                <i class="fas ${icon} mr-2"></i>
                <span>${message}</span>
            `;
            
            notificationsContainer.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideIn 0.3s ease-out reverse';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }, 3000);
        }

        // Event listeners for modals
        document.getElementById('closeTicketModal').addEventListener('click', () => {
            document.getElementById('ticketModal').classList.add('hidden');
        });
        
        document.getElementById('closeOrderModal').addEventListener('click', () => {
            document.getElementById('orderModal').classList.add('hidden');
        });
        
        document.getElementById('closeNewTicketModal').addEventListener('click', () => {
            document.getElementById('newTicketModal').classList.add('hidden');
        });
        
        document.getElementById('cancelNewTicket').addEventListener('click', () => {
            document.getElementById('newTicketModal').classList.add('hidden');
        });

        // Event listeners for search and filters
        document.getElementById('ticketSearch').addEventListener('input', (e) => {
            const searchTerm = e.target.value;
            const priorityFilter = document.getElementById('priorityFilter').value;
            const statusFilter = document.getElementById('statusFilter').value;
            renderTickets(searchTerm, priorityFilter, statusFilter);
        });
        
        document.getElementById('priorityFilter').addEventListener('change', (e) => {
            const priorityFilter = e.target.value;
            const searchTerm = document.getElementById('ticketSearch').value;
            const statusFilter = document.getElementById('statusFilter').value;
            renderTickets(searchTerm, priorityFilter, statusFilter);
        });
        
        document.getElementById('statusFilter').addEventListener('change', (e) => {
            const statusFilter = e.target.value;
            const searchTerm = document.getElementById('ticketSearch').value;
            const priorityFilter = document.getElementById('priorityFilter').value;
            renderTickets(searchTerm, priorityFilter, statusFilter);
        });

        // Event listeners for order filters
        document.querySelectorAll('.order-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.order-filter-btn').forEach(b => {
                    b.classList.remove('bg-blue-600', 'text-white');
                    b.classList.add('bg-gray-200', 'text-gray-700');
                });
                
                btn.classList.add('bg-blue-600', 'text-white');
                btn.classList.remove('bg-gray-200', 'text-gray-700');
                
                const filter = btn.getAttribute('data-filter');
                renderOrders(filter);
            });
        });

        // Event listener for new ticket form
        document.getElementById('newTicketForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newId = 'TKT' + (100 + supportTickets.length + 1);
            
            const newTicket = {
                id: newId,
                customerName: document.getElementById('newCustomerName').value,
                customerEmail: document.getElementById('newCustomerEmail').value,
                customerPhone: document.getElementById('newCustomerPhone').value,
                issueSummary: document.getElementById('newIssueSummary').value,
                issueDescription: document.getElementById('newIssueDescription').value,
                priority: document.getElementById('newPriority').value,
                status: document.getElementById('newStatus').value,
                createdDate: new Date(),
                relatedOrderId: document.getElementById('newRelatedOrderId').value || null,
                assignedAgent: currentUser.username,
                history: [
                    { date: new Date(), action: 'Ticket created', agent: currentUser.name }
                ]
            };
            
            supportTickets.unshift(newTicket);
            
            // Reset form
            this.reset();
            
            // Close modal
            document.getElementById('newTicketModal').classList.add('hidden');
            
            // Show notification
            showNotification('New ticket created successfully', 'success');
            
            // Refresh views
            updateDashboardStats();
            renderRecentTickets();
            renderTickets();
        });

        // Initialize the app
        document.addEventListener('DOMContentLoaded', function() {
            // Close modals when clicking outside
            document.querySelectorAll('.modal-overlay').forEach(modal => {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        this.classList.add('hidden');
                    }
                });
            });
            
            // Initialize with today's orders
            renderOrders('today');
        });
    
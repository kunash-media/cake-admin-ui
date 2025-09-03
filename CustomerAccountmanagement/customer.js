
        document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const customersTableBody = document.getElementById('customersTableBody');
            const customerDetailModal = document.getElementById('customerDetailModal');
            const editCustomerModal = document.getElementById('editCustomerModal');
            const contactCustomerModal = document.getElementById('contactCustomerModal');
            const flagAccountModal = document.getElementById('flagAccountModal');
            const notification = document.getElementById('notification');
            
            // Stats elements
            const totalCustomersEl = document.getElementById('totalCustomers');
            const activeCustomersEl = document.getElementById('activeCustomers');
            const newThisMonthEl = document.getElementById('newThisMonth');
            const flaggedAccountsEl = document.getElementById('flaggedAccounts');
            
            // Pagination elements
            const prevPageBtn = document.getElementById('prevPageBtn');
            const nextPageBtn = document.getElementById('nextPageBtn');
            const paginationFrom = document.getElementById('paginationFrom');
            const paginationTo = document.getElementById('paginationTo');
            const paginationTotal = document.getElementById('paginationTotal');
            
            // Sample customer data (in a real app, this would come from an API)
            let customers = [];
            let currentPage = 1;
            const customersPerPage = 10;
            
            // Initialize the page
            function init() {
                // Generate sample customer data
                generateSampleCustomers();
                
                // Load customers
                loadCustomers();
                
                // Set up event listeners
                setupEventListeners();
                
                // Update stats
                updateStats();
            }
            
            // Generate sample customer data
            function generateSampleCustomers() {
                const firstNames = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'William', 'Sophia', 'James', 'Isabella', 'Oliver'];
                const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
                const statuses = ['active', 'inactive', 'flagged'];
                
                for (let i = 1; i <= 50; i++) {
                    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
                    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
                    const status = statuses[Math.floor(Math.random() * statuses.length)];
                    const orderCount = Math.floor(Math.random() * 20);
                    const totalSpent = (Math.random() * 1000).toFixed(2);
                    const joinDate = new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 365 * 3));
                    
                    customers.push({
                        id: i,
                        firstName,
                        lastName,
                        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
                        phone: `555-${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
                        address: `${Math.floor(100 + Math.random() * 900)} ${['Main', 'Oak', 'Pine', 'Maple', 'Cedar'][Math.floor(Math.random() * 5)]} St, ${['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][Math.floor(Math.random() * 5)]}`,
                        status,
                        orderCount,
                        totalSpent,
                        joinDate: joinDate.toISOString().split('T')[0],
                        notes: status === 'flagged' ? 'Customer has multiple complaints' : '',
                        orders: generateSampleOrders(i, firstName, lastName)
                    });
                }
            }
            
            // Generate sample orders for a customer
            function generateSampleOrders(customerId, firstName, lastName) {
                const orders = [];
                const statuses = ['completed', 'pending', 'cancelled', 'shipped'];
                const products = ['Chocolate Cake', 'Vanilla Cupcake', 'Red Velvet Cake', 'Cheesecake', 'Croissant', 'Baguette', 'Muffin', 'Donut'];
                
                for (let i = 1; i <= Math.floor(Math.random() * 20); i++) {
                    const orderDate = new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 90));
                    const status = statuses[Math.floor(Math.random() * statuses.length)];
                    const product = products[Math.floor(Math.random() * products.length)];
                    const quantity = Math.floor(1 + Math.random() * 5);
                    const price = (5 + Math.random() * 30).toFixed(2);
                    
                    orders.push({
                        id: `${customerId}-${i}`,
                        orderNumber: `ORD-${1000 + i}`,
                        date: orderDate.toISOString().split('T')[0],
                        status,
                        product,
                        quantity,
                        price,
                        total: (quantity * price).toFixed(2),
                        shippingAddress: `${firstName} ${lastName}, ${Math.floor(100 + Math.random() * 900)} ${['Main', 'Oak', 'Pine', 'Maple', 'Cedar'][Math.floor(Math.random() * 5)]} St, ${['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][Math.floor(Math.random() * 5)]}`
                    });
                }
                
                return orders;
            }
            
            // Load customers into the table
            function loadCustomers() {
                // Clear the table
                customersTableBody.innerHTML = '';
                
                // Apply filters
                let filteredCustomers = [...customers];
                
                // Search filter
                const searchTerm = document.getElementById('searchInput').value.toLowerCase();
                if (searchTerm) {
                    filteredCustomers = filteredCustomers.filter(customer => 
                        `${customer.firstName} ${customer.lastName}`.toLowerCase().includes(searchTerm) ||
                        customer.email.toLowerCase().includes(searchTerm) ||
                        customer.phone.includes(searchTerm)
                    );
                }
                
                // Status filter
                const statusFilter = document.getElementById('statusFilter').value;
                if (statusFilter) {
                    filteredCustomers = filteredCustomers.filter(customer => customer.status === statusFilter);
                }
                
                // Order count filter
                const orderCountFilter = document.getElementById('orderCountFilter').value;
                if (orderCountFilter) {
                    if (orderCountFilter === 'new') {
                        filteredCustomers = filteredCustomers.filter(customer => customer.orderCount <= 2);
                    } else if (orderCountFilter === 'regular') {
                        filteredCustomers = filteredCustomers.filter(customer => customer.orderCount > 2 && customer.orderCount <= 10);
                    } else if (orderCountFilter === 'vip') {
                        filteredCustomers = filteredCustomers.filter(customer => customer.orderCount > 10);
                    }
                }
                
                // Sort filter
                const sortFilter = document.getElementById('sortFilter').value;
                if (sortFilter) {
                    if (sortFilter === 'name-asc') {
                        filteredCustomers.sort((a, b) => `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`));
                    } else if (sortFilter === 'name-desc') {
                        filteredCustomers.sort((a, b) => `${b.firstName} ${b.lastName}`.localeCompare(`${a.firstName} ${a.lastName}`));
                    } else if (sortFilter === 'date-newest') {
                        filteredCustomers.sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate));
                    } else if (sortFilter === 'date-oldest') {
                        filteredCustomers.sort((a, b) => new Date(a.joinDate) - new Date(b.joinDate));
                    } else if (sortFilter === 'orders-most') {
                        filteredCustomers.sort((a, b) => b.orderCount - a.orderCount);
                    }
                }
                
                // Pagination
                const totalFilteredCustomers = filteredCustomers.length;
                const totalPages = Math.ceil(totalFilteredCustomers / customersPerPage);
                const startIndex = (currentPage - 1) * customersPerPage;
                const endIndex = Math.min(startIndex + customersPerPage, totalFilteredCustomers);
                const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex);
                
                // Update pagination info
                paginationFrom.textContent = startIndex + 1;
                paginationTo.textContent = endIndex;
                paginationTotal.textContent = totalFilteredCustomers;
                
                // Enable/disable pagination buttons
                prevPageBtn.disabled = currentPage === 1;
                nextPageBtn.disabled = currentPage === totalPages;
                
                // Populate the table
                if (paginatedCustomers.length === 0) {
                    customersTableBody.innerHTML = `
                        <tr>
                            <td colspan="7" class="px-6 py-4 text-center text-gray-500">No customers found matching your criteria</td>
                        </tr>
                    `;
                } else {
                    paginatedCustomers.forEach(customer => {
                        const row = document.createElement('tr');
                        row.className = 'hover:bg-gray-50';
                        row.innerHTML = `
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="flex items-center">
                                    <div class="flex-shrink-0 h-10 w-10 bg-primary rounded-full flex items-center justify-center">
                                        <span class="text-white font-medium">${customer.firstName.charAt(0)}${customer.lastName.charAt(0)}</span>
                                    </div>
                                    <div class="ml-4">
                                        <div class="text-sm font-medium text-gray-900">${customer.firstName} ${customer.lastName}</div>
                                        <div class="text-sm text-gray-500">ID: ${customer.id}</div>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm text-gray-900">${customer.email}</div>
                                <div class="text-sm text-gray-500">${customer.phone}</div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm text-gray-900">${customer.orderCount}</div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm text-gray-900">$${customer.totalSpent}</div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm text-gray-900">${customer.joinDate}</div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span class="status-badge ${customer.status}">${customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}</span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button class="text-primary hover:text-orange-500 mr-3 view-details" data-id="${customer.id}">View</button>
                                <button class="text-blue-600 hover:text-blue-800 mr-3 edit-customer" data-id="${customer.id}">Edit</button>
                                <button class="text-red-600 hover:text-red-800 flag-customer" data-id="${customer.id}">Flag</button>
                            </td>
                        `;
                        customersTableBody.appendChild(row);
                    });
                }
                
                // Add event listeners to the buttons in the table
                document.querySelectorAll('.view-details').forEach(button => {
                    button.addEventListener('click', function() {
                        const customerId = parseInt(this.getAttribute('data-id'));
                        showCustomerDetails(customerId);
                    });
                });
                
                document.querySelectorAll('.edit-customer').forEach(button => {
                    button.addEventListener('click', function() {
                        const customerId = parseInt(this.getAttribute('data-id'));
                        showEditCustomerModal(customerId);
                    });
                });
                
                document.querySelectorAll('.flag-customer').forEach(button => {
                    button.addEventListener('click', function() {
                        const customerId = parseInt(this.getAttribute('data-id'));
                        showFlagAccountModal(customerId);
                    });
                });
            }
            
            // Update stats
            function updateStats() {
                totalCustomersEl.textContent = customers.length;
                activeCustomersEl.textContent = customers.filter(c => c.status === 'active').length;
                newThisMonthEl.textContent = customers.filter(c => {
                    const joinDate = new Date(c.joinDate);
                    const now = new Date();
                    return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
                }).length;
                flaggedAccountsEl.textContent = customers.filter(c => c.status === 'flagged').length;
            }
            
            // Show customer details modal
            function showCustomerDetails(customerId) {
                const customer = customers.find(c => c.id === customerId);
                if (!customer) return;
                
                // Format the customer details
                const customerDetails = `
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="md:col-span-1">
                            <div class="bg-gray-50 p-6 rounded-lg">
                                <div class="flex flex-col items-center">
                                    <div class="h-24 w-24 bg-primary rounded-full flex items-center justify-center mb-4">
                                        <span class="text-white text-2xl font-medium">${customer.firstName.charAt(0)}${customer.lastName.charAt(0)}</span>
                                    </div>
                                    <h3 class="text-lg font-medium text-gray-900">${customer.firstName} ${customer.lastName}</h3>
                                    <p class="text-sm text-gray-500">Customer ID: ${customer.id}</p>
                                    <div class="mt-2">
                                        <span class="status-badge ${customer.status}">${customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}</span>
                                    </div>
                                </div>
                                
                                <div class="mt-6 space-y-3">
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-500">Contact Information</h4>
                                        <div class="mt-1 text-sm text-gray-900">
                                            <p>${customer.email}</p>
                                            <p>${customer.phone}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-500">Address</h4>
                                        <div class="mt-1 text-sm text-gray-900">
                                            <p>${customer.address}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-500">Member Since</h4>
                                        <div class="mt-1 text-sm text-gray-900">
                                            <p>${customer.joinDate}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="md:col-span-2">
                            <div class="mb-6">
                                <h3 class="text-lg font-medium text-gray-900 mb-4">Order History (${customer.orderCount})</h3>
                                ${customer.orders.length > 0 ? `
                                    <div class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                                        <table class="min-w-full divide-y divide-gray-300">
                                            <thead class="bg-gray-50">
                                                <tr>
                                                    <th scope="col" class="py-3 pl-4 pr-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Order #</th>
                                                    <th scope="col" class="px-3 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Date</th>
                                                    <th scope="col" class="px-3 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Items</th>
                                                    <th scope="col" class="px-3 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Total</th>
                                                    <th scope="col" class="px-3 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody class="divide-y divide-gray-200 bg-white">
                                                ${customer.orders.map(order => `
                                                    <tr>
                                                        <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">${order.orderNumber}</td>
                                                        <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">${order.date}</td>
                                                        <td class="px-3 py-4 text-sm text-gray-500">
                                                            <div>${order.product} × ${order.quantity}</div>
                                                            <div class="text-gray-400">$${order.price} each</div>
                                                        </td>
                                                        <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-900">$${order.total}</td>
                                                        <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                            <span class="order-status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
                                                        </td>
                                                    </tr>
                                                `).join('')}
                                            </tbody>
                                        </table>
                                    </div>
                                ` : `
                                    <div class="bg-gray-50 p-6 rounded-lg text-center">
                                        <p class="text-gray-500">No orders found for this customer.</p>
                                    </div>
                                `}
                            </div>
                            
                            <div>
                                <h3 class="text-lg font-medium text-gray-900 mb-4">Customer Notes</h3>
                                <div class="bg-gray-50 p-6 rounded-lg">
                                    ${customer.notes ? `
                                        <p class="text-gray-700">${customer.notes}</p>
                                    ` : `
                                        <p class="text-gray-500">No notes available for this customer.</p>
                                    `}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                
                document.getElementById('customerDetailContent').innerHTML = customerDetails;
                customerDetailModal.classList.remove('hidden');
            }
            
            // Show edit customer modal
            function showEditCustomerModal(customerId) {
                const customer = customers.find(c => c.id === customerId);
                if (!customer) return;
                
                // Fill the form with customer data
                document.getElementById('editCustomerId').value = customer.id;
                document.getElementById('editFirstName').value = customer.firstName;
                document.getElementById('editLastName').value = customer.lastName;
                document.getElementById('editEmail').value = customer.email;
                document.getElementById('editPhone').value = customer.phone;
                document.getElementById('editAddress').value = customer.address;
                document.getElementById('editStatus').value = customer.status;
                document.getElementById('editNotes').value = customer.notes || '';
                
                // Show the modal
                editCustomerModal.classList.remove('hidden');
            }
            
            // Show contact customer modal
            function showContactCustomerModal(customerId) {
                const customer = customers.find(c => c.id === customerId);
                if (!customer) return;
                
                // Fill the form with customer data
                document.getElementById('contactCustomerId').value = customer.id;
                
                // Show the modal
                contactCustomerModal.classList.remove('hidden');
            }
            
            // Show flag account modal
            function showFlagAccountModal(customerId) {
                const customer = customers.find(c => c.id === customerId);
                if (!customer) return;
                
                // Fill the form with customer data
                document.getElementById('flagCustomerId').value = customer.id;
                
                // Show the modal
                flagAccountModal.classList.remove('hidden');
            }
            
            // Show notification
            function showNotification(message, type = 'info') {
                const iconMap = {
                    success: 'fa-check-circle',
                    error: 'fa-exclamation-circle',
                    warning: 'fa-exclamation-triangle',
                    info: 'fa-info-circle'
                };
                
                notification.className = `notification ${type} hidden`;
                document.getElementById('notificationIcon').className = `fas ${iconMap[type] || 'fa-info-circle'}`;
                document.getElementById('notificationMessage').textContent = message;
                
                notification.classList.remove('hidden');
                notification.classList.add('show');
                
                setTimeout(() => {
                    notification.classList.remove('show');
                    notification.classList.add('hidden');
                }, 5000);
            }
            
            // Setup event listeners
            function setupEventListeners() {
                // Sidebar toggle
                document.getElementById('toggleSidebar').addEventListener('click', function() {
                    document.getElementById('sidebar').classList.toggle('sidebar-collapsed');
                    document.getElementById('mainContent').classList.toggle('md:ml-64');
                    document.getElementById('mainContent').classList.toggle('md:ml-20');
                    
                    const icon = document.getElementById('toggleIcon');
                    if (document.getElementById('sidebar').classList.contains('sidebar-collapsed')) {
                        icon.classList.remove('fa-chevron-left');
                        icon.classList.add('fa-chevron-right');
                    } else {
                        icon.classList.remove('fa-chevron-right');
                        icon.classList.add('fa-chevron-left');
                    }
                });
                
                // Mobile sidebar toggle
                document.getElementById('mobileToggleSidebar').addEventListener('click', function() {
                    document.getElementById('sidebarOverlay').style.display = 'block';
                    setTimeout(() => {
                        document.getElementById('mobileSidebarContent').classList.add('open');
                    }, 10);
                });
                
                // Close mobile sidebar
                document.getElementById('closeMobileSidebar').addEventListener('click', function() {
                    document.getElementById('mobileSidebarContent').classList.remove('open');
                    setTimeout(() => {
                        document.getElementById('sidebarOverlay').style.display = 'none';
                    }, 300);
                });
                
                // Close modals
                document.getElementById('closeDetailModal').addEventListener('click', function() {
                    customerDetailModal.classList.add('hidden');
                });
                
                document.getElementById('closeEditModal').addEventListener('click', function() {
                    editCustomerModal.classList.add('hidden');
                });
                
                document.getElementById('cancelEditCustomer').addEventListener('click', function() {
                    editCustomerModal.classList.add('hidden');
                });
                
                document.getElementById('cancelContactCustomer').addEventListener('click', function() {
                    contactCustomerModal.classList.add('hidden');
                });
                
                document.getElementById('cancelFlagAccount').addEventListener('click', function() {
                    flagAccountModal.classList.add('hidden');
                });
                
                // Close notification
                document.getElementById('closeNotification').addEventListener('click', function() {
                    notification.classList.remove('show');
                    notification.classList.add('hidden');
                });
                
                // Filter changes
                document.getElementById('searchInput').addEventListener('input', function() {
                    currentPage = 1;
                    loadCustomers();
                });
                
                document.getElementById('statusFilter').addEventListener('change', function() {
                    currentPage = 1;
                    loadCustomers();
                });
                
                document.getElementById('sortFilter').addEventListener('change', function() {
                    currentPage = 1;
                    loadCustomers();
                });
                
                document.getElementById('orderCountFilter').addEventListener('change', function() {
                    currentPage = 1;
                    loadCustomers();
                });
                
                // Pagination
                prevPageBtn.addEventListener('click', function() {
                    if (currentPage > 1) {
                        currentPage--;
                        loadCustomers();
                    }
                });
                
                nextPageBtn.addEventListener('click', function() {
                    const totalFilteredCustomers = customers.length; // Simplified for demo
                    const totalPages = Math.ceil(totalFilteredCustomers / customersPerPage);
                    
                    if (currentPage < totalPages) {
                        currentPage++;
                        loadCustomers();
                    }
                });
                
                // Export customers
                document.getElementById('exportCustomersBtn').addEventListener('click', function() {
                    showNotification('Customer data exported successfully', 'success');
                });
                
                // Edit customer form
                document.getElementById('editCustomerForm').addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const customerId = parseInt(document.getElementById('editCustomerId').value);
                    const customer = customers.find(c => c.id === customerId);
                    if (!customer) return;
                    
                    // Update customer data
                    customer.firstName = document.getElementById('editFirstName').value;
                    customer.lastName = document.getElementById('editLastName').value;
                    customer.email = document.getElementById('editEmail').value;
                    customer.phone = document.getElementById('editPhone').value;
                    customer.address = document.getElementById('editAddress').value;
                    customer.status = document.getElementById('editStatus').value;
                    customer.notes = document.getElementById('editNotes').value;
                    
                    // Close the modal
                    editCustomerModal.classList.add('hidden');
                    
                    // Reload customers
                    loadCustomers();
                    
                    // Show success notification
                    showNotification('Customer information updated successfully', 'success');
                });
                
                // Confirm changes checkbox
                document.getElementById('confirmChanges').addEventListener('change', function() {
                    document.getElementById('updateCustomerBtn').disabled = !this.checked;
                });
                
                // Contact customer form
                document.getElementById('contactCustomerForm').addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const customerId = parseInt(document.getElementById('contactCustomerId').value);
                    const customer = customers.find(c => c.id === customerId);
                    if (!customer) return;
                    
                    const subject = document.getElementById('contactSubject').value;
                    const message = document.getElementById('contactMessage').value;
                    const method = document.getElementById('contactMethod').value;
                    
                    // In a real app, this would send an email/SMS
                    console.log(`Contacting ${customer.firstName} ${customer.lastName} via ${method} about: ${subject}`);
                    
                    // Close the modal
                    contactCustomerModal.classList.add('hidden');
                    
                    // Show success notification
                    showNotification(`Message sent to ${customer.firstName} via ${method.toUpperCase()}`, 'success');
                    
                    // Reset the form
                    this.reset();
                });
                
                // Flag account form
                document.getElementById('flagAccountForm').addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const customerId = parseInt(document.getElementById('flagCustomerId').value);
                    const customer = customers.find(c => c.id === customerId);
                    if (!customer) return;
                    
                    const reason = document.getElementById('flagReason').value;
                    const notes = document.getElementById('flagNotes').value;
                    
                    // Update customer status
                    customer.status = 'flagged';
                    customer.notes = `Flagged for: ${reason}. ${notes}`;
                    
                    // Close the modal
                    flagAccountModal.classList.add('hidden');
                    
                    // Reload customers
                    loadCustomers();
                    updateStats();
                    
                    // Show success notification
                    showNotification('Customer account has been flagged for review', 'warning');
                    
                    // Reset the form
                    this.reset();
                });
            }
            
            // Initialize the page
            init();
        });


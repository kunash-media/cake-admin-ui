
// Sample order data - In a real application, this would come from a backend API
        let ordersData = [
            { id: 'ORD-001', customer: 'Sarah Johnson', phone: '+1-234-567-8901', email: 'sarah@email.com', date: '2024-06-14', items: [{ name: 'Chocolate Birthday Cake', quantity: 1, price: 45.00 }, { name: 'Vanilla Cupcakes', quantity: 6, price: 18.00 }], total: 63.00, status: 'pending', deliveryAddress: '123 Main St, City, State', specialInstructions: 'Write "Happy Birthday Sarah" on the cake', paymentMethod: 'Credit Card', orderTime: '10:30 AM' },
            { id: 'ORD-002', customer: 'Mike Davis', phone: '+1-234-567-8902', email: 'mike@email.com', date: '2024-06-14', items: [{ name: 'Croissants', quantity: 4, price: 12.00 }, { name: 'Coffee', quantity: 2, price: 6.00 }], total: 18.00, status: 'ready', deliveryAddress: '456 Oak Ave, City, State', specialInstructions: 'Call upon arrival', paymentMethod: 'Cash', orderTime: '09:15 AM' },
            { id: 'ORD-003', customer: 'Lisa Chen', phone: '+1-234-567-8903', email: 'lisa@email.com', date: '2024-06-13', items: [{ name: 'Wedding Cake (3-tier)', quantity: 1, price: 350.00 }], total: 350.00, status: 'preparing', deliveryAddress: '789 Pine St, City, State', specialInstructions: 'Deliver by 2 PM for wedding reception', paymentMethod: 'Credit Card', orderTime: '11:00 AM' },
            { id: 'ORD-004', customer: 'John Smith', phone: '+1-234-567-8904', email: 'john@email.com', date: '2024-06-13', items: [{ name: 'Strawberry Tart', quantity: 2, price: 24.00 }, { name: 'Eclairs', quantity: 4, price: 16.00 }], total: 40.00, status: 'delivered', deliveryAddress: '321 Elm St, City, State', specialInstructions: 'Leave at front door', paymentMethod: 'Debit Card', orderTime: '02:45 PM' },
            { id: 'ORD-005', customer: 'Emma Wilson', phone: '+1-234-567-8905', email: 'emma@email.com', date: '2024-06-12', items: [{ name: 'Red Velvet Cake', quantity: 1, price: 38.00 }], total: 38.00, status: 'confirmed', deliveryAddress: '654 Maple Dr, City, State', specialInstructions: 'Apartment 3B', paymentMethod: 'Credit Card', orderTime: '03:20 PM' },
            { id: 'ORD-006', customer: 'David Brown', phone: '+1-234-567-8906', email: 'david@email.com', date: '2024-06-12', items: [{ name: 'Blueberry Muffins', quantity: 12, price: 24.00 }], total: 24.00, status: 'cancelled', deliveryAddress: '987 Cedar Ln, City, State', specialInstructions: 'Customer cancelled - allergic reaction concern', paymentMethod: 'Credit Card', orderTime: '08:30 AM' },
        ];

        let filteredOrders = [...ordersData];
        let currentOrderId = null;
        let currentPage = 1;
        const ordersPerPage = 10;

        document.addEventListener('DOMContentLoaded', function() {
            // Initialize sidebar functionality (same as dashboard)
            initializeSidebar();
            
            // Initialize order management
            renderOrders();
            updateStatistics();
            initializeEventHandlers();
        });

        function initializeSidebar() {
            const sidebar = document.getElementById('sidebar');
            const mainContent = document.getElementById('mainContent');
            const toggleSidebar = document.getElementById('toggleSidebar');
            const toggleIcon = document.getElementById('toggleIcon');
            let isCollapsed = false;

            if (toggleSidebar) {
                toggleSidebar.addEventListener('click', () => {
                    isCollapsed = !isCollapsed;
                    
                    if (isCollapsed) {
                        sidebar.classList.add('sidebar-collapsed');
                        if (window.innerWidth >= 768) {
                            mainContent.style.marginLeft = '80px';
                        }
                        toggleIcon.classList.remove('fa-chevron-left');
                        toggleIcon.classList.add('fa-chevron-right');
                    } else {
                        sidebar.classList.remove('sidebar-collapsed');
                        if (window.innerWidth >= 768) {
                            mainContent.style.marginLeft = '256px';
                        }
                        toggleIcon.classList.remove('fa-chevron-right');
                        toggleIcon.classList.add('fa-chevron-left');
                    }
                });
            }

            // Mobile sidebar functionality
            const mobileToggleSidebar = document.getElementById('mobileToggleSidebar');
            const sidebarOverlay = document.getElementById('sidebarOverlay');
            const closeMobileSidebar = document.getElementById('closeMobileSidebar');
            const mobileSidebarContent = document.getElementById('mobileSidebarContent');
            
            if (mobileToggleSidebar) {
                mobileToggleSidebar.addEventListener('click', () => {
                    sidebarOverlay.style.display = 'block';
                    setTimeout(() => {
                        mobileSidebarContent.classList.add('open');
                    }, 10);
                });
            }
            
            if (closeMobileSidebar) {
                closeMobileSidebar.addEventListener('click', () => {
                    closeMobileSidebarFunction();
                });
            }
            
            if (sidebarOverlay) {
                sidebarOverlay.addEventListener('click', (e) => {
                    if (e.target === sidebarOverlay) {
                        closeMobileSidebarFunction();
                    }
                });
            }

            function closeMobileSidebarFunction() {
                mobileSidebarContent.classList.remove('open');
                setTimeout(() => {
                    sidebarOverlay.style.display = 'none';
                }, 300);
            }

            const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
            mobileNavLinks.forEach(link => {
                link.addEventListener('click', () => {
                    closeMobileSidebarFunction();
                });
            });

            window.addEventListener('resize', () => {
                if (window.innerWidth >= 768) {
                    sidebarOverlay.style.display = 'none';
                    mobileSidebarContent.classList.remove('open');
                    
                    if (isCollapsed) {
                        mainContent.style.marginLeft = '80px';
                    } else {
                        mainContent.style.marginLeft = '256px';
                    }
                } else {
                    mainContent.style.marginLeft = '0';
                }
            });

            if (window.innerWidth < 768) {
                mainContent.style.marginLeft = '0';
            }
        }

        function initializeEventHandlers() {
            // Search functionality
            const searchInput = document.getElementById('searchInput');
            const statusFilter = document.getElementById('statusFilter');
            const dateFilter = document.getElementById('dateFilter');
            const clearFilters = document.getElementById('clearFilters');
            const exportOrders = document.getElementById('exportOrders');

            searchInput.addEventListener('input', filterOrders);
            statusFilter.addEventListener('change', filterOrders);
            dateFilter.addEventListener('change', filterOrders);
            
            clearFilters.addEventListener('click', () => {
                searchInput.value = '';
                statusFilter.value = '';
                dateFilter.value = '';
                filterOrders();
            });

            exportOrders.addEventListener('click', exportOrdersToCSV);

            // Modal functionality
            const orderModal = document.getElementById('orderModal');
            const statusModal = document.getElementById('statusModal');
            const closeModal = document.getElementById('closeModal');
            const updateOrderStatus = document.getElementById('updateOrderStatus');
            const cancelStatusUpdate = document.getElementById('cancelStatusUpdate');
            const confirmStatusUpdate = document.getElementById('confirmStatusUpdate');
            const printOrder = document.getElementById('printOrder');

            closeModal.addEventListener('click', () => {
                orderModal.classList.remove('show');
            });

            orderModal.addEventListener('click', (e) => {
                if (e.target === orderModal) {
                    orderModal.classList.remove('show');
                }
            });

            updateOrderStatus.addEventListener('click', () => {
                orderModal.classList.remove('show');
                statusModal.classList.add('show');
            });

            cancelStatusUpdate.addEventListener('click', () => {
                statusModal.classList.remove('show');
            });

            statusModal.addEventListener('click', (e) => {
                if (e.target === statusModal) {
                    statusModal.classList.remove('show');
                }
            });

            confirmStatusUpdate.addEventListener('click', updateStatus);
            
            printOrder.addEventListener('click', () => {
                window.print();
            });

            // Pagination
            const prevPage = document.getElementById('prevPage');
            const nextPage = document.getElementById('nextPage');

            prevPage.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage--;
                    renderOrders();
                }
            });

            nextPage.addEventListener('click', () => {
                const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
                if (currentPage < totalPages) {
                    currentPage++;
                    renderOrders();
                }
            });
        }

        function filterOrders() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const statusFilter = document.getElementById('statusFilter').value;
            const dateFilter = document.getElementById('dateFilter').value;

            filteredOrders = ordersData.filter(order => {
                const matchesSearch = order.id.toLowerCase().includes(searchTerm) || 
                                    order.customer.toLowerCase().includes(searchTerm);
                const matchesStatus = !statusFilter || order.status === statusFilter;
                const matchesDate = !dateFilter || order.date === dateFilter;

                return matchesSearch && matchesStatus && matchesDate;
            });

            currentPage = 1;
            renderOrders();
            updateStatistics();
        }

        function renderOrders() {
            const tbody = document.getElementById('ordersTableBody');
            const startIndex = (currentPage - 1) * ordersPerPage;
            const endIndex = startIndex + ordersPerPage;
            const ordersToShow = filteredOrders.slice(startIndex, endIndex);

            tbody.innerHTML = '';

            ordersToShow.forEach(order => {
                const row = document.createElement('tr');
                row.className = 'hover:bg-gray-50 cursor-pointer';
                
                const statusClass = `status-${order.status}`;
                const statusText = order.status.charAt(0).toUpperCase() + order.status.slice(1);
                
                row.innerHTML = `
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${order.id}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm font-medium text-gray-900">${order.customer}</div>
                        <div class="text-sm text-gray-500">${order.phone}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatDate(order.date)}</td>
                    <td class="px-6 py-4">
                        <div class="text-sm text-gray-900">${order.items.length} item(s)</div>
                        <div class="text-sm text-gray-500">${order.items[0].name}${order.items.length > 1 ? ' +' + (order.items.length - 1) + ' more' : ''}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${order.total.toFixed(2)}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="status-badge ${statusClass}">${statusText}</span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button onclick="viewOrderDetails('${order.id}')" class="text-primary hover:text-secondary">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="quickStatusUpdate('${order.id}')" class="text-blue-600 hover:text-blue-900">
                            <i class="fas fa-edit"></i>
                        </button>
                    </td>
                `;
                
                tbody.appendChild(row);
            });

            updatePaginationInfo();
        }

        function updatePaginationInfo() {
            const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
            const startIndex = (currentPage - 1) * ordersPerPage + 1;
            const endIndex = Math.min(currentPage * ordersPerPage, filteredOrders.length);

            document.getElementById('showingStart').textContent = filteredOrders.length > 0 ? startIndex : 0;
            document.getElementById('showingEnd').textContent = endIndex;
            document.getElementById('totalOrdersCount').textContent = filteredOrders.length;
            document.getElementById('currentPage').textContent = currentPage;

            document.getElementById('prevPage').disabled = currentPage === 1;
            document.getElementById('nextPage').disabled = currentPage === totalPages || totalPages === 0;
        }

        function updateStatistics() {
            const stats = {
                total: ordersData.length,
                pending: ordersData.filter(o => o.status === 'pending').length,
                preparing: ordersData.filter(o => o.status === 'preparing').length,
                ready: ordersData.filter(o => o.status === 'ready').length,
                delivered: ordersData.filter(o => o.status === 'delivered').length
            };

            document.getElementById('totalOrders').textContent = stats.total;
            document.getElementById('pendingOrders').textContent = stats.pending;
            document.getElementById('preparingOrders').textContent = stats.preparing;
            document.getElementById('readyOrders').textContent = stats.ready;
            document.getElementById('deliveredOrders').textContent = stats.delivered;
        }

        function viewOrderDetails(orderId) {
            const order = ordersData.find(o => o.id === orderId);
            if (!order) return;

            currentOrderId = orderId;
            document.getElementById('modalOrderNumber').textContent = `Order ${order.id} Details`;
            
            const orderDetails = document.getElementById('orderDetails');
            orderDetails.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 class="text-lg font-semibold text-gray-800 mb-4">Customer Information</h4>
                        <div class="space-y-2">
                            <p><span class="font-medium">Name:</span> ${order.customer}</p>
                            <p><span class="font-medium">Phone:</span> ${order.phone}</p>
                            <p><span class="font-medium">Email:</span> ${order.email}</p>
                            <p><span class="font-medium">Order Date:</span> ${formatDate(order.date)}</p>
                            <p><span class="font-medium">Order Time:</span> ${order.orderTime}</p>
                        </div>
                    </div>
                    <div>
                        <h4 class="text-lg font-semibold text-gray-800 mb-4">Delivery Information</h4>
                        <div class="space-y-2">
                            <p><span class="font-medium">Address:</span> ${order.deliveryAddress}</p>
                            <p><span class="font-medium">Payment Method:</span> ${order.paymentMethod}</p>
                            <p><span class="font-medium">Status:</span> 
                                <span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
                            </p>
                        </div>
                    </div>
                </div>
                
                <div class="mt-6">
                    <h4 class="text-lg font-semibold text-gray-800 mb-4">Order Items</h4>
                    <div class="overflow-x-auto">
                        <table class="w-full border border-gray-200 rounded-lg">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">Item</th>
                                    <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">Quantity</th>
                                    <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">Price</th>
                                    <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">Total</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200">
                                ${order.items.map(item => `
                                    <tr>
                                        <td class="px-4 py-2 text-sm text-gray-900">${item.name}</td>
                                        <td class="px-4 py-2 text-sm text-gray-900">${item.quantity}</td>
                                        <td class="px-4 py-2 text-sm text-gray-900">${item.price.toFixed(2)}</td>
                                        <td class="px-4 py-2 text-sm font-medium text-gray-900">${(item.quantity * item.price).toFixed(2)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                            <tfoot class="bg-gray-50">
                                <tr>
                                    <td colspan="3" class="px-4 py-2 text-sm font-medium text-gray-900 text-right">Total:</td>
                                    <td class="px-4 py-2 text-sm font-bold text-gray-900">${order.total.toFixed(2)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                ${order.specialInstructions ? `
                    <div class="mt-6">
                        <h4 class="text-lg font-semibold text-gray-800 mb-2">Special Instructions</h4>
                        <p class="text-gray-600 bg-gray-50 p-3 rounded-lg">${order.specialInstructions}</p>
                    </div>
                ` : ''}
            `;

            document.getElementById('orderModal').classList.add('show');
        }

        function quickStatusUpdate(orderId) {
            currentOrderId = orderId;
            const order = ordersData.find(o => o.id === orderId);
            if (!order) return;

            document.getElementById('newStatus').value = order.status;
            document.getElementById('statusNotes').value = '';
            document.getElementById('notifyCustomer').checked = true;
            document.getElementById('statusModal').classList.add('show');
        }

        function updateStatus() {
            if (!currentOrderId) return;

            const newStatus = document.getElementById('newStatus').value;
            const notes = document.getElementById('statusNotes').value;
            const notifyCustomer = document.getElementById('notifyCustomer').checked;

            const orderIndex = ordersData.findIndex(o => o.id === currentOrderId);
            if (orderIndex !== -1) {
                ordersData[orderIndex].status = newStatus;
                
                // In a real application, you would send this data to the backend
                console.log('Updating order:', {
                    orderId: currentOrderId,
                    newStatus: newStatus,
                    notes: notes,
                    notifyCustomer: notifyCustomer,
                    timestamp: new Date().toISOString()
                });

                // Show success message
                showNotification('Order status updated successfully!', 'success');
                
                // Update the display
                renderOrders();
                updateStatistics();
                
                // Close modal
                document.getElementById('statusModal').classList.remove('show');
                currentOrderId = null;
            }
        }

        function exportOrdersToCSV() {
            const headers = ['Order ID', 'Customer', 'Phone', 'Email', 'Date', 'Items', 'Total', 'Status', 'Delivery Address'];
            const csvContent = [
                headers.join(','),
                ...filteredOrders.map(order => [
                    order.id,
                    `"${order.customer}"`,
                    order.phone,
                    order.email,
                    order.date,
                    `"${order.items.map(item => `${item.name} (${item.quantity})`).join('; ')}"`,
                    order.total.toFixed(2),
                    order.status,
                    `"${order.deliveryAddress}"`
                ].join(','))
            ].join('\n');

            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `orders_export_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        }

        function showNotification(message, type = 'success') {
// Create notification element
            const notification = document.createElement('div');
            notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
                type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
            }`;
            notification.innerHTML = `
                <div class="flex items-center">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2"></i>
                    <span>${message}</span>
                </div>
            `;

            document.body.appendChild(notification);

// Remove notification after 3 seconds
            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
    
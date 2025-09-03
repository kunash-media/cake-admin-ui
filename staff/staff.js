
        // Sample staff data
        let staffData = [
            { id: 1, name: 'Sarah Johnson', email: 'sarah@bakery.com', phone: '+1-555-0123', role: 'manager', status: 'active', lastActive: '2 hours ago' },
            { id: 2, name: 'Mike Chen', email: 'mike@bakery.com', phone: '+1-555-0124', role: 'baker', status: 'active', lastActive: '5 minutes ago' },
            { id: 3, name: 'Emma Davis', email: 'emma@bakery.com', phone: '+1-555-0125', role: 'cashier', status: 'active', lastActive: '1 hour ago' },
            { id: 4, name: 'Alex Thompson', email: 'alex@bakery.com', phone: '+1-555-0126', role: 'decorator', status: 'inactive', lastActive: '3 days ago' },
            { id: 5, name: 'Lisa Martinez', email: 'lisa@bakery.com', phone: '+1-555-0127', role: 'baker', status: 'pending', lastActive: 'Never logged in' }
        ];

        let currentEditId = null;

        // Sidebar functionality
        const sidebar = document.getElementById('sidebar');
        const toggleSidebar = document.getElementById('toggleSidebar');
        const toggleIcon = document.getElementById('toggleIcon');
        const mainContent = document.getElementById('mainContent');

        toggleSidebar.addEventListener('click', () => {
            sidebar.classList.toggle('sidebar-collapsed');
            toggleIcon.classList.toggle('fa-chevron-left');
            toggleIcon.classList.toggle('fa-chevron-right');
            
            if (sidebar.classList.contains('sidebar-collapsed')) {
                mainContent.style.marginLeft = '80px';
            } else {
                mainContent.style.marginLeft = '256px';
            }
        });

        // Mobile sidebar functionality
        const mobileToggleSidebar = document.getElementById('mobileToggleSidebar');
        const sidebarOverlay = document.getElementById('sidebarOverlay');
        const closeMobileSidebar = document.getElementById('closeMobileSidebar');

        mobileToggleSidebar.addEventListener('click', () => {
            sidebarOverlay.style.display = 'block';
            setTimeout(() => {
                document.getElementById('mobileSidebarContent').classList.add('open');
            }, 10);
        });

        closeMobileSidebar.addEventListener('click', () => {
            document.getElementById('mobileSidebarContent').classList.remove('open');
            setTimeout(() => {
                sidebarOverlay.style.display = 'none';
            }, 300);
        });

        sidebarOverlay.addEventListener('click', (e) => {
            if (e.target === sidebarOverlay) {
                closeMobileSidebar.click();
            }
        });

        // Modal functionality
        const staffModal = document.getElementById('staffModal');
        const permissionsModal = document.getElementById('permissionsModal');
        const addStaffBtn = document.getElementById('addStaffBtn');
        const cancelBtn = document.getElementById('cancelBtn');
        const cancelPermBtn = document.getElementById('cancelPermBtn');

        addStaffBtn.addEventListener('click', () => {
            currentEditId = null;
            document.getElementById('modalTitle').textContent = 'Add New Staff Member';
            document.getElementById('staffForm').reset();
            staffModal.classList.add('show');
        });

        cancelBtn.addEventListener('click', () => {
            staffModal.classList.remove('show');
        });

        cancelPermBtn.addEventListener('click', () => {
            permissionsModal.classList.remove('show');
        });

        // Close modals when clicking outside
        [staffModal, permissionsModal].forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        });

        // Staff form submission
        document.getElementById('saveStaffBtn').addEventListener('click', () => {
            const name = document.getElementById('staffName').value;
            const email = document.getElementById('staffEmail').value;
            const phone = document.getElementById('staffPhone').value;
            const role = document.getElementById('staffRole').value;
            const status = document.getElementById('staffStatus').value;

            if (!name || !email || !role) {
                alert('Please fill in all required fields');
                return;
            }

            if (currentEditId) {
                // Edit existing staff
                const staffIndex = staffData.findIndex(s => s.id === currentEditId);
                if (staffIndex !== -1) {
                    staffData[staffIndex] = { 
                        ...staffData[staffIndex], 
                        name, email, phone, role, status,
                        lastActive: status === 'active' ? 'Just now' : staffData[staffIndex].lastActive
                    };
                    showNotification('Staff member updated successfully!', 'success');
                }
            } else {
                // Add new staff
                const newStaff = {
                    id: Date.now(),
                    name, email, phone, role, status,
                    lastActive: status === 'active' ? 'Just now' : 'Never logged in'
                };
                staffData.push(newStaff);
                showNotification('New staff member added successfully!', 'success');
            }

            updateStaffTable();
            updateStaffStats();
            staffModal.classList.remove('show');
        });

        // Render staff table
        function renderStaffTable(data = staffData) {
            const tbody = document.getElementById('staffTableBody');
            tbody.innerHTML = '';

            data.forEach(staff => {
                const row = document.createElement('tr');
                row.className = 'hover:bg-gray-50';
                
                const statusClass = {
                    'active': 'bg-green-100 text-green-800',
                    'inactive': 'bg-red-100 text-red-800',
                    'pending': 'bg-yellow-100 text-yellow-800'
                };

                const roleColors = {
                    'manager': 'bg-purple-100 text-purple-800',
                    'baker': 'bg-blue-100 text-blue-800',
                    'cashier': 'bg-green-100 text-green-800',
                    'decorator': 'bg-pink-100 text-pink-800'
                };

                row.innerHTML = `
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                                <span class="text-white font-medium">${staff.name.charAt(0)}</span>
                            </div>
                            <div class="ml-4">
                                <div class="text-sm font-medium text-gray-900">${staff.name}</div>
                                <div class="text-sm text-gray-500">${staff.email}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColors[staff.role] || 'bg-gray-100 text-gray-800'}">
                            ${staff.role.charAt(0).toUpperCase() + staff.role.slice(1)}
                        </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClass[staff.status]}">
                            ${staff.status.charAt(0).toUpperCase() + staff.status.slice(1)}
                        </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${staff.lastActive}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div class="flex space-x-2">
                            <button class="text-blue-600 hover:text-blue-900 transition-colors" onclick="editStaff(${staff.id})" title="Edit Staff">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="text-green-600 hover:text-green-900 transition-colors" onclick="managePermissions(${staff.id})" title="Manage Permissions">
                                <i class="fas fa-key"></i>
                            </button>
                            <button class="text-red-600 hover:text-red-900 transition-colors" onclick="deleteStaff(${staff.id})" title="Delete Staff">
                                <i class="fas fa-trash"></i>
                            </button>
                            ${staff.status === 'active' ? 
                                `<button class="text-yellow-600 hover:text-yellow-900 transition-colors" onclick="toggleStatus(${staff.id})" title="Deactivate">
                                    <i class="fas fa-user-times"></i>
                                </button>` :
                                `<button class="text-green-600 hover:text-green-900 transition-colors" onclick="toggleStatus(${staff.id})" title="Activate">
                                    <i class="fas fa-user-check"></i>
                                </button>`
                            }
                        </div>
                    </td>
                `;
                tbody.appendChild(row);
            });
        }

        // Edit staff function
        function editStaff(id) {
            const staff = staffData.find(s => s.id === id);
            if (staff) {
                currentEditId = id;
                document.getElementById('modalTitle').textContent = 'Edit Staff Member';
                document.getElementById('staffName').value = staff.name;
                document.getElementById('staffEmail').value = staff.email;
                document.getElementById('staffPhone').value = staff.phone;
                document.getElementById('staffRole').value = staff.role;
                document.getElementById('staffStatus').value = staff.status;
                staffModal.classList.add('show');
            }
        }

        // Delete staff function
        function deleteStaff(id) {
            if (confirm('Are you sure you want to delete this staff member?')) {
                staffData = staffData.filter(s => s.id !== id);
                updateStaffTable();
                updateStaffStats();
                showNotification('Staff member deleted successfully!', 'success');
            }
        }

        // Toggle staff status
        function toggleStatus(id) {
            const staff = staffData.find(s => s.id === id);
            if (staff) {
                staff.status = staff.status === 'active' ? 'inactive' : 'active';
                staff.lastActive = staff.status === 'active' ? 'Just now' : staff.lastActive;
                updateStaffTable();
                updateStaffStats();
                showNotification(`Staff member ${staff.status === 'active' ? 'activated' : 'deactivated'} successfully!`, 'success');
            }
        }

        // Manage permissions
        function managePermissions(id) {
            const staff = staffData.find(s => s.id === id);
            if (staff) {
                document.getElementById('permissionRoleName').textContent = `Managing permissions for: ${staff.name} (${staff.role})`;
                
                // Set default permissions based on role
                const defaultPermissions = {
                    manager: ['dashboardPerm', 'productPerm', 'orderPerm', 'salesPerm', 'inventoryPerm', 'staffPerm'],
                    baker: ['dashboardPerm', 'productPerm', 'inventoryPerm'],
                    cashier: ['dashboardPerm', 'orderPerm'],
                    decorator: ['dashboardPerm', 'productPerm', 'orderPerm']
                };

                // Reset all permissions
                ['dashboardPerm', 'productPerm', 'orderPerm', 'salesPerm', 'inventoryPerm', 'staffPerm'].forEach(perm => {
                    document.getElementById(perm).checked = false;
                });

                // Set permissions based on role
                if (defaultPermissions[staff.role]) {
                    defaultPermissions[staff.role].forEach(perm => {
                        document.getElementById(perm).checked = true;
                    });
                }

                permissionsModal.classList.add('show');
            }
        }

        // Save permissions
        document.getElementById('savePermBtn').addEventListener('click', () => {
            showNotification('Permissions updated successfully! Staff will be notified via email.', 'success');
            permissionsModal.classList.remove('show');
        });

        // Search and filter functionality
        document.getElementById('searchInput').addEventListener('input', filterStaff);
        document.getElementById('roleFilter').addEventListener('change', filterStaff);
        document.getElementById('statusFilter').addEventListener('change', filterStaff);

        function filterStaff() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const roleFilter = document.getElementById('roleFilter').value;
            const statusFilter = document.getElementById('statusFilter').value;

            const filteredData = staffData.filter(staff => {
                const matchesSearch = staff.name.toLowerCase().includes(searchTerm) || 
                                    staff.email.toLowerCase().includes(searchTerm);
                const matchesRole = !roleFilter || staff.role === roleFilter;
                const matchesStatus = !statusFilter || staff.status === statusFilter;

                return matchesSearch && matchesRole && matchesStatus;
            });

            renderStaffTable(filteredData);
        }

        // Update staff table
        function updateStaffTable() {
            filterStaff(); // This will render the table with current filters
        }

        // Update staff statistics
        function updateStaffStats() {
            const totalStaff = staffData.length;
            const activeStaff = staffData.filter(s => s.status === 'active').length;
            const pendingStaff = staffData.filter(s => s.status === 'pending').length;

            document.getElementById('totalStaff').textContent = totalStaff;
            document.getElementById('activeStaff').textContent = activeStaff;
            document.getElementById('pendingStaff').textContent = pendingStaff;
        }

        // Notification function
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm fade-in ${
                type === 'success' ? 'bg-green-500 text-white' : 
                type === 'error' ? 'bg-red-500 text-white' : 
                'bg-blue-500 text-white'
            }`;
            notification.innerHTML = `
                <div class="flex items-center space-x-2">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                    <span>${message}</span>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

        // Initialize the page
        renderStaffTable();
        updateStaffStats();

        // Make functions globally available
        window.editStaff = editStaff;
        window.deleteStaff = deleteStaff;
        window.toggleStatus = toggleStatus;
        window.managePermissions = managePermissions;
    
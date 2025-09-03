
        document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const discountsTableBody = document.getElementById('discountsTableBody');
            const discountModal = document.getElementById('discountModal');
            const usageModal = document.getElementById('usageModal');
            const confirmModal = document.getElementById('confirmModal');
            const notification = document.getElementById('notification');
            
            // Stats elements
            const totalDiscountsEl = document.getElementById('totalDiscounts');
            const activeDiscountsEl = document.getElementById('activeDiscounts');
            const totalSavingsEl = document.getElementById('totalSavings');
            const totalUsageEl = document.getElementById('totalUsage');
            
            // Pagination elements
            const prevPageBtn = document.getElementById('prevPageBtn');
            const nextPageBtn = document.getElementById('nextPageBtn');
            const paginationFrom = document.getElementById('paginationFrom');
            const paginationTo = document.getElementById('paginationTo');
            const paginationTotal = document.getElementById('paginationTotal');
            
            // Sample discount data (in a real app, this would come from an API)
            let discounts = [];
            let currentPage = 1;
            const discountsPerPage = 10;
            let currentDiscountId = null;
            
            // Initialize the page
            function init() {
                // Generate sample discount data
                generateSampleDiscounts();
                
                // Load discounts
                loadDiscounts();
                
                // Set up event listeners
                setupEventListeners();
                
                // Update stats
                updateStats();
            }
            
            // Generate sample discount data
            function generateSampleDiscounts() {
                const types = ['percentage', 'fixed'];
                const statuses = ['active', 'inactive', 'expired'];
                const codes = ['SUMMER20', 'FALL15', 'WELCOME10', 'BAKERY25', 'HOLIDAY30'];
                const descriptions = [
                    'Summer Sale - 20% off all cakes',
                    'Fall Special - 15% off select items',
                    'Welcome Discount - 10% off first order',
                    'Bakery Anniversary - 25% off everything',
                    'Holiday Special - 30% off seasonal items'
                ];
                
                for (let i = 1; i <= 20; i++) {
                    const type = types[Math.floor(Math.random() * types.length)];
                    const status = statuses[Math.floor(Math.random() * statuses.length)];
                    const code = i <= 5 ? codes[i-1] : `DISCOUNT${Math.floor(1000 + Math.random() * 9000)}`;
                    const description = i <= 5 ? descriptions[i-1] : `${Math.floor(10 + Math.random() * 30)}% off ${['select items', 'all products', 'seasonal items'][Math.floor(Math.random() * 3)]}`;
                    const value = type === 'percentage' ? Math.floor(10 + Math.random() * 30) : (5 + Math.floor(Math.random() * 20));
                    const minOrder = Math.random() > 0.5 ? (20 + Math.floor(Math.random() * 80)) : 0;
                    const maxDiscount = type === 'percentage' ? (10 + Math.floor(Math.random() * 40)) : 0;
                    const usageLimit = Math.random() > 0.7 ? (50 + Math.floor(Math.random() * 200)) : null;
                    const usageCount = usageLimit ? Math.floor(Math.random() * usageLimit) : Math.floor(Math.random() * 100);
                    const totalDiscount = type === 'percentage' ? 
                        (usageCount * (50 + Math.floor(Math.random() * 150)) * value / 100).toFixed(2) :
                        (usageCount * value).toFixed(2);
                    
                    const startDate = new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 90));
                    const endDate = new Date(startDate.getTime() + Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 30));
                    
                    discounts.push({
                        id: i,
                        code,
                        description,
                        type,
                        value,
                        minOrder: minOrder || null,
                        maxDiscount: maxDiscount || null,
                        startDate: startDate.toISOString().split('T')[0],
                        endDate: endDate.toISOString().split('T')[0],
                        usageLimit,
                        usageCount,
                        totalDiscount,
                        isActive: status === 'active',
                        applicability: ['all', 'category', 'product'][Math.floor(Math.random() * 3)],
                        categories: ['cakes', 'cupcakes', 'pastries'].filter(() => Math.random() > 0.5),
                        products: ['1', '2', '3', '4', '5'].filter(() => Math.random() > 0.5),
                        orders: generateSampleOrders(code)
                    });
                }
            }
            
            // Generate sample orders for a discount
            function generateSampleOrders(discountCode) {
                const orders = [];
                const customerNames = ['Emma Smith', 'Liam Johnson', 'Olivia Williams', 'Noah Brown', 'Ava Jones'];
                
                for (let i = 1; i <= Math.floor(1 + Math.random() * 10); i++) {
                    const orderDate = new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 30));
                    const amount = (50 + Math.random() * 150).toFixed(2);
                    const discount = (5 + Math.random() * 20).toFixed(2);
                    
                    orders.push({
                        id: `${1000 + i}`,
                        customer: customerNames[Math.floor(Math.random() * customerNames.length)],
                        date: orderDate.toISOString().split('T')[0],
                        amount,
                        discount
                    });
                }
                
                return orders;
            }
            
            // Load discounts into the table
            function loadDiscounts() {
                // Clear the table
                discountsTableBody.innerHTML = '';
                
                // Apply filters
                let filteredDiscounts = [...discounts];
                
                // Search filter
                const searchTerm = document.getElementById('searchInput').value.toLowerCase();
                if (searchTerm) {
                    filteredDiscounts = filteredDiscounts.filter(discount => 
                        discount.code.toLowerCase().includes(searchTerm) ||
                        discount.description.toLowerCase().includes(searchTerm)
                    );
                }
                
                // Status filter
                const statusFilter = document.getElementById('statusFilter').value;
                if (statusFilter) {
                    if (statusFilter === 'active') {
                        filteredDiscounts = filteredDiscounts.filter(discount => discount.isActive && new Date(discount.endDate) >= new Date());
                    } else if (statusFilter === 'inactive') {
                        filteredDiscounts = filteredDiscounts.filter(discount => !discount.isActive);
                    } else if (statusFilter === 'expired') {
                        filteredDiscounts = filteredDiscounts.filter(discount => new Date(discount.endDate) < new Date());
                    }
                }
                
                // Type filter
                const typeFilter = document.getElementById('typeFilter').value;
                if (typeFilter) {
                    filteredDiscounts = filteredDiscounts.filter(discount => discount.type === typeFilter);
                }
                
                // Sort filter
                const sortFilter = document.getElementById('sortFilter').value;
                if (sortFilter) {
                    if (sortFilter === 'date-newest') {
                        filteredDiscounts.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
                    } else if (sortFilter === 'date-oldest') {
                        filteredDiscounts.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
                    } else if (sortFilter === 'usage-high') {
                        filteredDiscounts.sort((a, b) => b.usageCount - a.usageCount);
                    } else if (sortFilter === 'usage-low') {
                        filteredDiscounts.sort((a, b) => a.usageCount - b.usageCount);
                    }
                }
                
                // Pagination
                const totalFilteredDiscounts = filteredDiscounts.length;
                const totalPages = Math.ceil(totalFilteredDiscounts / discountsPerPage);
                const startIndex = (currentPage - 1) * discountsPerPage;
                const endIndex = Math.min(startIndex + discountsPerPage, totalFilteredDiscounts);
                const paginatedDiscounts = filteredDiscounts.slice(startIndex, endIndex);
                
                // Update pagination info
                paginationFrom.textContent = startIndex + 1;
                paginationTo.textContent = endIndex;
                paginationTotal.textContent = totalFilteredDiscounts;
                
                // Enable/disable pagination buttons
                prevPageBtn.disabled = currentPage === 1;
                nextPageBtn.disabled = currentPage === totalPages;
                
                // Populate the table
                if (paginatedDiscounts.length === 0) {
                    discountsTableBody.innerHTML = `
                        <tr>
                            <td colspan="8" class="px-6 py-4 text-center text-gray-500">No discounts found matching your criteria</td>
                        </tr>
                    `;
                } else {
                    paginatedDiscounts.forEach(discount => {
                        const isExpired = new Date(discount.endDate) < new Date();
                        const status = !discount.isActive ? 'inactive' : isExpired ? 'expired' : 'active';
                        
                        const row = document.createElement('tr');
                        row.className = 'hover:bg-gray-50';
                        row.innerHTML = `
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm font-medium text-gray-900">${discount.code}</div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="text-sm text-gray-900">${discount.description}</div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span class="discount-type ${discount.type}">
                                    ${discount.type === 'percentage' ? 'Percentage' : 'Fixed Amount'}
                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm text-gray-900">
                                    ${discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value}`}
                                    ${discount.minOrder ? `<div class="text-xs text-gray-500">Min order: $${discount.minOrder}</div>` : ''}
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm text-gray-900">
                                    ${discount.usageCount} ${discount.usageLimit ? `/ ${discount.usageLimit}` : ''}
                                    <div class="text-xs text-gray-500">$${discount.totalDiscount} saved</div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="text-sm text-gray-900">${discount.endDate}</div>
                                <div class="text-xs text-gray-500">${isExpired ? 'Expired' : 'Active until'}</div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span class="status-badge ${status}">
                                    ${status.charAt(0).toUpperCase() + status.slice(1)}
                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button class="text-blue-600 hover:text-blue-800 mr-3 view-usage" data-id="${discount.id}">Usage</button>
                                <button class="text-primary hover:text-orange-500 mr-3 edit-discount" data-id="${discount.id}">Edit</button>
                                <button class="text-red-600 hover:text-red-800 delete-discount" data-id="${discount.id}">Delete</button>
                            </td>
                        `;
                        discountsTableBody.appendChild(row);
                    });
                }
                
                // Add event listeners to the buttons in the table
                document.querySelectorAll('.view-usage').forEach(button => {
                    button.addEventListener('click', function() {
                        const discountId = parseInt(this.getAttribute('data-id'));
                        showUsageModal(discountId);
                    });
                });
                
                document.querySelectorAll('.edit-discount').forEach(button => {
                    button.addEventListener('click', function() {
                        const discountId = parseInt(this.getAttribute('data-id'));
                        showEditDiscountModal(discountId);
                    });
                });
                
                document.querySelectorAll('.delete-discount').forEach(button => {
                    button.addEventListener('click', function() {
                        const discountId = parseInt(this.getAttribute('data-id'));
                        showDeleteConfirmModal(discountId);
                    });
                });
            }
            
            // Update stats
            function updateStats() {
                totalDiscountsEl.textContent = discounts.length;
                activeDiscountsEl.textContent = discounts.filter(d => d.isActive && new Date(d.endDate) >= new Date()).length;
                
                const totalSavings = discounts.reduce((sum, discount) => sum + parseFloat(discount.totalDiscount), 0);
                totalSavingsEl.textContent = `$${totalSavings.toFixed(2)}`;
                
                const totalUsage = discounts.reduce((sum, discount) => sum + discount.usageCount, 0);
                totalUsageEl.textContent = totalUsage;
            }
            
            // Show create discount modal
            function showCreateDiscountModal() {
                // Reset the form
                document.getElementById('discountForm').reset();
                document.getElementById('discountId').value = '';
                document.getElementById('discountModalTitle').textContent = 'Create New Discount';
                document.getElementById('saveDiscountBtn').textContent = 'Create Discount';
                
                // Set default dates
                const today = new Date().toISOString().split('T')[0];
                const nextMonth = new Date();
                nextMonth.setMonth(nextMonth.getMonth() + 1);
                const nextMonthDate = nextMonth.toISOString().split('T')[0];
                
                document.getElementById('discountStartDate').value = today;
                document.getElementById('discountEndDate').value = nextMonthDate;
                document.getElementById('discountIsActive').checked = true;
                
                // Hide category/product selectors initially
                document.getElementById('categoriesContainer').classList.add('hidden');
                document.getElementById('productsContainer').classList.add('hidden');
                
                // Show the modal
                discountModal.classList.remove('hidden');
            }
            
            // Show edit discount modal
            function showEditDiscountModal(discountId) {
                const discount = discounts.find(d => d.id === discountId);
                if (!discount) return;
                
                // Fill the form with discount data
                document.getElementById('discountId').value = discount.id;
                document.getElementById('discountCode').value = discount.code;
                document.getElementById('discountDescription').value = discount.description;
                document.getElementById('discountType').value = discount.type;
                document.getElementById('discountValue').value = discount.value;
                document.getElementById('discountMinOrder').value = discount.minOrder || '';
                document.getElementById('discountMaxDiscount').value = discount.maxDiscount || '';
                document.getElementById('discountStartDate').value = discount.startDate;
                document.getElementById('discountEndDate').value = discount.endDate;
                document.getElementById('discountUsageLimit').value = discount.usageLimit || '';
                document.getElementById('discountIsActive').checked = discount.isActive;
                document.getElementById('discountApplicability').value = discount.applicability;
                
                // Update the discount symbol based on type
                updateDiscountSymbol(discount.type);
                
                // Handle applicability
                handleApplicabilityChange(discount.applicability);
                
                // Check categories if applicable
                if (discount.applicability === 'category' && discount.categories) {
                    discount.categories.forEach(category => {
                        const checkbox = document.getElementById(`category-${category}`);
                        if (checkbox) checkbox.checked = true;
                    });
                }
                
                // Check products if applicable
                if (discount.applicability === 'product' && discount.products) {
                    discount.products.forEach(productId => {
                        const checkbox = document.getElementById(`product-${productId}`);
                        if (checkbox) checkbox.checked = true;
                    });
                }
                
                // Update modal title and button
                document.getElementById('discountModalTitle').textContent = 'Edit Discount';
                document.getElementById('saveDiscountBtn').textContent = 'Update Discount';
                
                // Show the modal
                discountModal.classList.remove('hidden');
            }
            
            // Show usage modal
            function showUsageModal(discountId) {
                const discount = discounts.find(d => d.id === discountId);
                if (!discount) return;
                
                // Fill the usage data
                document.getElementById('usageDiscountCode').textContent = discount.code;
                document.getElementById('usageTotal').textContent = discount.usageCount;
                document.getElementById('usageAmount').textContent = `$${discount.totalDiscount}`;
                document.getElementById('usageRemaining').textContent = discount.usageLimit ? (discount.usageLimit - discount.usageCount) : 'Unlimited';
                
                // Populate orders table
                const usageTableBody = document.getElementById('usageTableBody');
                usageTableBody.innerHTML = '';
                
                if (discount.orders.length === 0) {
                    usageTableBody.innerHTML = `
                        <tr>
                            <td colspan="5" class="px-3 py-4 text-center text-gray-500">No orders found using this discount</td>
                        </tr>
                    `;
                } else {
                    discount.orders.forEach(order => {
                        const row = document.createElement('tr');
                        row.innerHTML = `
                            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">#${order.id}</td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">${order.customer}</td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">${order.date}</td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-900">$${order.amount}</td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-900">$${order.discount}</td>
                        `;
                        usageTableBody.appendChild(row);
                    });
                }
                
                // Show the modal
                usageModal.classList.remove('hidden');
            }
            
            // Show delete confirmation modal
            function showDeleteConfirmModal(discountId) {
                currentDiscountId = discountId;
                const discount = discounts.find(d => d.id === discountId);
                if (!discount) return;
                
                document.getElementById('confirmTitle').textContent = 'Delete Discount';
                document.getElementById('confirmMessage').textContent = `Are you sure you want to delete the discount "${discount.code}"? This action cannot be undone.`;
                document.getElementById('confirmAction').textContent = 'Delete';
                
                confirmModal.classList.remove('hidden');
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
            
            // Update discount symbol based on type
            function updateDiscountSymbol(type) {
                const symbol = document.getElementById('discountSymbol');
                if (type === 'percentage') {
                    symbol.textContent = '%';
                } else if (type === 'fixed') {
                    symbol.textContent = '$';
                }
            }
            
            // Handle applicability change
            function handleApplicabilityChange(value) {
                const categoriesContainer = document.getElementById('categoriesContainer');
                const productsContainer = document.getElementById('productsContainer');
                
                categoriesContainer.classList.add('hidden');
                productsContainer.classList.add('hidden');
                
                if (value === 'category') {
                    categoriesContainer.classList.remove('hidden');
                } else if (value === 'product') {
                    productsContainer.classList.remove('hidden');
                }
            }
            
            // Generate a random discount code
            function generateDiscountCode() {
                const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
                let code = '';
                for (let i = 0; i < 8; i++) {
                    code += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                document.getElementById('discountCode').value = code;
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
                
                // Create discount button
                document.getElementById('createDiscountBtn').addEventListener('click', showCreateDiscountModal);
                
                // Close modals
                document.getElementById('closeDiscountModal').addEventListener('click', function() {
                    discountModal.classList.add('hidden');
                });
                
                document.getElementById('closeUsageModal').addEventListener('click', function() {
                    usageModal.classList.add('hidden');
                });
                
                document.getElementById('cancelConfirm').addEventListener('click', function() {
                    confirmModal.classList.add('hidden');
                });
                
                document.getElementById('cancelDiscount').addEventListener('click', function() {
                    discountModal.classList.add('hidden');
                });
                
                // Close notification
                document.getElementById('closeNotification').addEventListener('click', function() {
                    notification.classList.remove('show');
                    notification.classList.add('hidden');
                });
                
                // Filter changes
                document.getElementById('searchInput').addEventListener('input', function() {
                    currentPage = 1;
                    loadDiscounts();
                });
                
                document.getElementById('statusFilter').addEventListener('change', function() {
                    currentPage = 1;
                    loadDiscounts();
                });
                
                document.getElementById('typeFilter').addEventListener('change', function() {
                    currentPage = 1;
                    loadDiscounts();
                });
                
                document.getElementById('sortFilter').addEventListener('change', function() {
                    currentPage = 1;
                    loadDiscounts();
                });
                
                // Pagination
                prevPageBtn.addEventListener('click', function() {
                    if (currentPage > 1) {
                        currentPage--;
                        loadDiscounts();
                    }
                });
                
                nextPageBtn.addEventListener('click', function() {
                    const totalFilteredDiscounts = discounts.length; // Simplified for demo
                    const totalPages = Math.ceil(totalFilteredDiscounts / discountsPerPage);
                    
                    if (currentPage < totalPages) {
                        currentPage++;
                        loadDiscounts();
                    }
                });
                
                // Discount type change
                document.getElementById('discountType').addEventListener('change', function() {
                    updateDiscountSymbol(this.value);
                });
                
                // Applicability change
                document.getElementById('discountApplicability').addEventListener('change', function() {
                    handleApplicabilityChange(this.value);
                });
                
                // Generate code button
                document.getElementById('generateCodeBtn').addEventListener('click', generateDiscountCode);
                
                // Discount form submission
                document.getElementById('discountForm').addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const discountId = document.getElementById('discountId').value;
                    const isEdit = !!discountId;
                    
                    // Get form values
                    const code = document.getElementById('discountCode').value.trim();
                    const description = document.getElementById('discountDescription').value.trim();
                    const type = document.getElementById('discountType').value;
                    const value = parseFloat(document.getElementById('discountValue').value);
                    const minOrder = document.getElementById('discountMinOrder').value ? parseFloat(document.getElementById('discountMinOrder').value) : null;
                    const maxDiscount = document.getElementById('discountMaxDiscount').value ? parseFloat(document.getElementById('discountMaxDiscount').value) : null;
                    const startDate = document.getElementById('discountStartDate').value;
                    const endDate = document.getElementById('discountEndDate').value;
                    const usageLimit = document.getElementById('discountUsageLimit').value ? parseInt(document.getElementById('discountUsageLimit').value) : null;
                    const isActive = document.getElementById('discountIsActive').checked;
                    const applicability = document.getElementById('discountApplicability').value;
                    
                    // Get selected categories
                    const categories = [];
                    if (applicability === 'category') {
                        document.querySelectorAll('#categoriesContainer input[type="checkbox"]:checked').forEach(checkbox => {
                            categories.push(checkbox.value);
                        });
                    }
                    
                    // Get selected products
                    const products = [];
                    if (applicability === 'product') {
                        document.querySelectorAll('#productsContainer input[type="checkbox"]:checked').forEach(checkbox => {
                            products.push(checkbox.value);
                        });
                    }
                    
                    // Validate dates
                    if (new Date(endDate) < new Date(startDate)) {
                        showNotification('End date must be after start date', 'error');
                        return;
                    }
                    
                    // Validate code uniqueness (except when editing the same code)
                    if (!isEdit && discounts.some(d => d.code.toLowerCase() === code.toLowerCase())) {
                        showNotification('Discount code already exists', 'error');
                        return;
                    }
                    
                    // Create or update discount
                    if (isEdit) {
                        // Update existing discount
                        const index = discounts.findIndex(d => d.id === parseInt(discountId));
                        if (index !== -1) {
                            discounts[index] = {
                                ...discounts[index],
                                code,
                                description,
                                type,
                                value,
                                minOrder,
                                maxDiscount,
                                startDate,
                                endDate,
                                usageLimit,
                                isActive,
                                applicability,
                                categories,
                                products
                            };
                        }
                        
                        showNotification('Discount updated successfully', 'success');
                    } else {
                        // Create new discount
                        const newDiscount = {
                            id: discounts.length > 0 ? Math.max(...discounts.map(d => d.id)) + 1 : 1,
                            code,
                            description,
                            type,
                            value,
                            minOrder,
                            maxDiscount,
                            startDate,
                            endDate,
                            usageLimit,
                            usageCount: 0,
                            totalDiscount: '0.00',
                            isActive,
                            applicability,
                            categories,
                            products,
                            orders: []
                        };
                        
                        discounts.push(newDiscount);
                        showNotification('Discount created successfully', 'success');
                    }
                    
                    // Close the modal
                    discountModal.classList.add('hidden');
                    
                    // Reload discounts
                    loadDiscounts();
                    updateStats();
                });
                
                // Confirm delete action
                document.getElementById('confirmAction').addEventListener('click', function() {
                    if (currentDiscountId) {
                        // Delete the discount
                        discounts = discounts.filter(d => d.id !== currentDiscountId);
                        
                        // Close the modal
                        confirmModal.classList.add('hidden');
                        
                        // Reload discounts
                        loadDiscounts();
                        updateStats();
                        
                        // Show success notification
                        showNotification('Discount deleted successfully', 'success');
                    }
                });
            }
            
            // Initialize the page
            init();
        });
    

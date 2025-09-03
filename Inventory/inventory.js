
        // Sample inventory data
        let inventoryData = [
            {
                id: 1,
                name: "Whole Wheat Bread",
                category: "Breads",
                currentStock: 5,
                minThreshold: 10,
                unitPrice: 45.00,
                lastUpdated: new Date()
            },
            {
                id: 2,
                name: "Chocolate Cake",
                category: "Cakes",
                currentStock: 25,
                minThreshold: 8,
                unitPrice: 450.00,
                lastUpdated: new Date()
            },
            {
                id: 3,
                name: "Croissant",
                category: "Pastries",
                currentStock: 3,
                minThreshold: 15,
                unitPrice: 35.00,
                lastUpdated: new Date()
            },
            {
                id: 4,
                name: "Butter Cookies",
                category: "Cookies",
                currentStock: 50,
                minThreshold: 20,
                unitPrice: 25.00,
                lastUpdated: new Date()
            },
            {
                id: 5,
                name: "All Purpose Flour",
                category: "Ingredients",
                currentStock: 2,
                minThreshold: 5,
                unitPrice: 80.00,
                lastUpdated: new Date()
            }
        ];

        let currentEditId = null;
        let currentStockEditId = null;
        let inventoryChart = null;

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            initializeSidebar();
            updateOverviewCards();
            renderInventoryTable();
            updateAlerts();
            initializeChart();
            initializeEventListeners();
        });

        // Sidebar functionality
        function initializeSidebar() {
            const sidebar = document.getElementById('sidebar');
            const toggleBtn = document.getElementById('toggleSidebar');
            const toggleIcon = document.getElementById('toggleIcon');
            const mainContent = document.getElementById('mainContent');
            const mobileToggle = document.getElementById('mobileToggleSidebar');
            const sidebarOverlay = document.getElementById('sidebarOverlay');
            const mobileSidebarContent = document.getElementById('mobileSidebarContent');
            const closeMobileSidebar = document.getElementById('closeMobileSidebar');

            // Desktop sidebar toggle
            toggleBtn?.addEventListener('click', function() {
                sidebar.classList.toggle('sidebar-collapsed');
                if (sidebar.classList.contains('sidebar-collapsed')) {
                    toggleIcon.classList.replace('fa-chevron-left', 'fa-chevron-right');
                    mainContent.style.marginLeft = '80px';
                } else {
                    toggleIcon.classList.replace('fa-chevron-right', 'fa-chevron-left');
                    mainContent.style.marginLeft = '256px';
                }
            });

            // Mobile sidebar toggle
            mobileToggle?.addEventListener('click', function() {
                sidebarOverlay.style.display = 'block';
                setTimeout(() => mobileSidebarContent.classList.add('open'), 10);
            });

            // Close mobile sidebar
            [closeMobileSidebar, sidebarOverlay]?.forEach(element => {
                element?.addEventListener('click', function() {
                    mobileSidebarContent.classList.remove('open');
                    setTimeout(() => sidebarOverlay.style.display = 'none', 300);
                });
            });
        }

        // Update overview cards
        function updateOverviewCards() {
            const totalProducts = inventoryData.length;
            const lowStockItems = inventoryData.filter(item => item.currentStock <= item.minThreshold).length;
            const totalValue = inventoryData.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0);
            
            document.getElementById('totalProducts').textContent = totalProducts;
            document.getElementById('lowStockItems').textContent = lowStockItems;
            document.getElementById('totalValue').textContent = `₹${totalValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
            document.getElementById('lastUpdated').textContent = new Date().toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
            });
        }

        // Render inventory table
        function renderInventoryTable(data = inventoryData) {
            const tbody = document.getElementById('inventoryTableBody');
            tbody.innerHTML = '';

            data.forEach(item => {
                const stockLevel = getStockLevel(item);
                const row = document.createElement('tr');
                row.className = `hover:bg-gray-50 transition-colors ${stockLevel.class} fade-in`;
                
                row.innerHTML = `
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="font-medium text-gray-900">${item.name}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            ${item.category}
                        </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm font-medium text-gray-900">${item.currentStock}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-500">${item.minThreshold}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">₹${item.unitPrice.toFixed(2)}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm font-medium text-gray-900">₹${(item.currentStock * item.unitPrice).toFixed(2)}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stockLevel.badge}">
                            ${stockLevel.icon} ${stockLevel.text}
                        </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div class="flex space-x-2">
                            <button onclick="openStockUpdateModal(${item.id})" class="text-blue-600 hover:text-blue-900 transition-colors" title="Update Stock">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="openProductModal(${item.id})" class="text-green-600 hover:text-green-900 transition-colors" title="Edit Product">
                                <i class="fas fa-cog"></i>
                            </button>
                            <button onclick="deleteProduct(${item.id})" class="text-red-600 hover:text-red-900 transition-colors" title="Delete Product">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                `;
                tbody.appendChild(row);
            });
        }

        // Get stock level information
        function getStockLevel(item) {
            const ratio = item.currentStock / item.minThreshold;
            if (ratio <= 1) {
                return {
                    class: 'stock-level-low pulse-animation',
                    badge: 'bg-red-100 text-red-800',
                    text: 'Low Stock',
                    icon: '<i class="fas fa-exclamation-triangle mr-1"></i>'
                };
            } else if (ratio <= 2) {
                return {
                    class: 'stock-level-medium',
                    badge: 'bg-yellow-100 text-yellow-800',
                    text: 'Medium Stock',
                    icon: '<i class="fas fa-exclamation-circle mr-1"></i>'
                };
            } else {
                return {
                    class: 'stock-level-high',
                    badge: 'bg-green-100 text-green-800',
                    text: 'High Stock',
                    icon: '<i class="fas fa-check-circle mr-1"></i>'
                };
            }
        }

        // Update alerts
        function updateAlerts() {
            const lowStockItems = inventoryData.filter(item => item.currentStock <= item.minThreshold);
            const alertCount = document.getElementById('alertCount');
            const alertsList = document.getElementById('alertsList');
            
            alertCount.textContent = lowStockItems.length;
            alertCount.style.display = lowStockItems.length > 0 ? 'flex' : 'none';
            
            alertsList.innerHTML = '';
            lowStockItems.forEach(item => {
                const alertItem = document.createElement('div');
                alertItem.className = 'p-3 border-b border-gray-100 hover:bg-gray-50';
                alertItem.innerHTML = `
                    <div class="flex items-start space-x-3">
                        <i class="fas fa-exclamation-triangle text-red-500 mt-1"></i>
                        <div class="flex-1">
                            <p class="text-sm font-medium text-gray-900">${item.name}</p>
                            <p class="text-xs text-gray-500">Stock: ${item.currentStock} | Min: ${item.minThreshold}</p>
                        </div>
                        <button onclick="openStockUpdateModal(${item.id})" class="text-blue-600 hover:text-blue-800 text-xs">
                            Update
                        </button>
                    </div>
                `;
                alertsList.appendChild(alertItem);
            });

            if (lowStockItems.length === 0) {
                alertsList.innerHTML = '<div class="p-4 text-center text-gray-500"><i class="fas fa-check-circle text-green-500 mb-2"></i><br>No low stock alerts</div>';
            }
        }

        // Initialize chart
        function initializeChart() {
            const ctx = document.getElementById('inventoryChart').getContext('2d');
            
            // Generate sample historical data
            const days = 7;
            const dates = [];
            const stockData = [];
            const valueData = [];
            
            for (let i = days - 1; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                dates.push(date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }));
                
                // Simulate stock fluctuations
                const totalStock = inventoryData.reduce((sum, item) => sum + item.currentStock, 0) + Math.random() * 50 - 25;
                const totalValue = inventoryData.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0) + Math.random() * 5000 - 2500;
                
                stockData.push(Math.max(0, totalStock));
                valueData.push(Math.max(0, totalValue));
            }
            
            inventoryChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: dates,
                    datasets: [{
                        label: 'Total Stock Quantity',
                        data: stockData,
                        borderColor: '#f8b195',
                        backgroundColor: 'rgba(248, 177, 149, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y'
                    }, {
                        label: 'Total Inventory Value (₹)',
                        data: valueData,
                        borderColor: '#355c7d',
                        backgroundColor: 'rgba(53, 92, 125, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y1'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        mode: 'index',
                        intersect: false,
                    },
                    scales: {
                        x: {
                            display: true,
                            title: {
                                display: true,
                                text: 'Date'
                            }
                        },
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            title: {
                                display: true,
                                text: 'Stock Quantity'
                            }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            title: {
                                display: true,
                                text: 'Value (₹)'
                            },
                            grid: {
                                drawOnChartArea: false,
                            },
                        }
                    },
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top'
                        }
                    }
                }
            });
        }

        // Initialize event listeners
        function initializeEventListeners() {
            // Search functionality
            document.getElementById('searchInput').addEventListener('input', function(e) {
                const searchTerm = e.target.value.toLowerCase();
                const filteredData = inventoryData.filter(item => 
                    item.name.toLowerCase().includes(searchTerm) ||
                    item.category.toLowerCase().includes(searchTerm)
                );
                renderInventoryTable(filteredData);
            });

            // Category filter
            document.getElementById('categoryFilter').addEventListener('change', function(e) {
                const category = e.target.value;
                const filteredData = category ? 
                    inventoryData.filter(item => item.category === category) : 
                    inventoryData;
                renderInventoryTable(filteredData);
            });

            // Stock level filter
            document.getElementById('stockFilter').addEventListener('change', function(e) {
                const level = e.target.value;
                let filteredData = inventoryData;
                
                if (level === 'low') {
                    filteredData = inventoryData.filter(item => item.currentStock <= item.minThreshold);
                } else if (level === 'medium') {
                    filteredData = inventoryData.filter(item => {
                        const ratio = item.currentStock / item.minThreshold;
                        return ratio > 1 && ratio <= 2;
                    });
                } else if (level === 'high') {
                    filteredData = inventoryData.filter(item => item.currentStock / item.minThreshold > 2);
                }
                
                renderInventoryTable(filteredData);
            });

            // Chart period selector
            document.getElementById('chartPeriod').addEventListener('change', function(e) {
                // Reinitialize chart with new period
                if (inventoryChart) {
                    inventoryChart.destroy();
                }
                initializeChart();
            });

            // Alerts dropdown toggle
            document.getElementById('alertsBtn').addEventListener('click', function() {
                const dropdown = document.getElementById('alertsDropdown');
                dropdown.classList.toggle('hidden');
            });

            // Close alerts dropdown when clicking outside
            document.addEventListener('click', function(e) {
                const alertsBtn = document.getElementById('alertsBtn');
                const alertsDropdown = document.getElementById('alertsDropdown');
                if (!alertsBtn.contains(e.target) && !alertsDropdown.contains(e.target)) {
                    alertsDropdown.classList.add('hidden');
                }
            });

            // Modal event listeners
            document.getElementById('addProductBtn').addEventListener('click', () => openProductModal());
            document.getElementById('cancelBtn').addEventListener('click', closeProductModal);
            document.getElementById('cancelStockBtn').addEventListener('click', closeStockUpdateModal);
            
            // Form submissions
            document.getElementById('productForm').addEventListener('submit', handleProductSubmit);
            document.getElementById('stockUpdateForm').addEventListener('submit', handleStockUpdate);

            // Export functionality
            document.getElementById('exportBtn').addEventListener('click', exportInventoryData);
        }

        // Modal functions
        function openProductModal(id = null) {
            currentEditId = id;
            const modal = document.getElementById('productModal');
            const title = document.getElementById('modalTitle');
            const form = document.getElementById('productForm');
            
            if (id) {
                const product = inventoryData.find(item => item.id === id);
                title.textContent = 'Edit Product';
                document.getElementById('productName').value = product.name;
                document.getElementById('productCategory').value = product.category;
                document.getElementById('currentStock').value = product.currentStock;
                document.getElementById('minThreshold').value = product.minThreshold;
                document.getElementById('unitPrice').value = product.unitPrice;
            } else {
                title.textContent = 'Add New Product';
                form.reset();
            }
            
            modal.classList.add('show');
        }

        function closeProductModal() {
            document.getElementById('productModal').classList.remove('show');
            currentEditId = null;
        }

        function openStockUpdateModal(id) {
            currentStockEditId = id;
            const product = inventoryData.find(item => item.id === id);
            const modal = document.getElementById('stockUpdateModal');
            
            document.getElementById('updateProductName').textContent = product.name;
            document.getElementById('currentStockDisplay').value = product.currentStock;
            document.getElementById('stockUpdateForm').reset();
            document.getElementById('stockAction').value = 'add';
            
            modal.classList.add('show');
        }

        function closeStockUpdateModal() {
            document.getElementById('stockUpdateModal').classList.remove('show');
            currentStockEditId = null;
        }

        // Form handlers
        function handleProductSubmit(e) {
            e.preventDefault();
            
            const productData = {
                name: document.getElementById('productName').value,
                category: document.getElementById('productCategory').value,
                currentStock: parseInt(document.getElementById('currentStock').value),
                minThreshold: parseInt(document.getElementById('minThreshold').value),
                unitPrice: parseFloat(document.getElementById('unitPrice').value),
                lastUpdated: new Date()
            };
            
            if (currentEditId) {
                const index = inventoryData.findIndex(item => item.id === currentEditId);
                inventoryData[index] = { ...inventoryData[index], ...productData };
                showNotification('Product updated successfully!', 'success');
            } else {
                const newId = Math.max(...inventoryData.map(item => item.id)) + 1;
                inventoryData.push({ id: newId, ...productData });
                showNotification('Product added successfully!', 'success');
            }
            
            updateOverviewCards();
            renderInventoryTable();
            updateAlerts();
            closeProductModal();
        }

        function handleStockUpdate(e) {
            e.preventDefault();
            
            const action = document.getElementById('stockAction').value;
            const quantity = parseInt(document.getElementById('stockQuantity').value);
            const reason = document.getElementById('stockReason').value;
            
            const productIndex = inventoryData.findIndex(item => item.id === currentStockEditId);
            const product = inventoryData[productIndex];
            
            let newStock = product.currentStock;
            
            switch (action) {
                case 'add':
                    newStock += quantity;
                    break;
                case 'subtract':
                    newStock = Math.max(0, newStock - quantity);
                    break;
                case 'set':
                    newStock = quantity;
                    break;
            }
            
            inventoryData[productIndex].currentStock = newStock;
            inventoryData[productIndex].lastUpdated = new Date();
            
            // Log the stock change (in a real app, this would be saved to database)
            console.log(`Stock updated for ${product.name}: ${action} ${quantity} (Reason: ${reason || 'Not specified'})`);
            
            updateOverviewCards();
            renderInventoryTable();
            updateAlerts();
            closeStockUpdateModal();
            showNotification(`Stock updated for ${product.name}`, 'success');
        }

        // Delete product
        function deleteProduct(id) {
            if (confirm('Are you sure you want to delete this product?')) {
                inventoryData = inventoryData.filter(item => item.id !== id);
                updateOverviewCards();
                renderInventoryTable();
                updateAlerts();
                showNotification('Product deleted successfully!', 'success');
            }
        }

        // Export functionality
        function exportInventoryData() {
            const csvContent = [
                ['Product Name', 'Category', 'Current Stock', 'Min Threshold', 'Unit Price', 'Total Value', 'Status'].join(','),
                ...inventoryData.map(item => [
                    item.name,
                    item.category,
                    item.currentStock,
                    item.minThreshold,
                    item.unitPrice,
                    (item.currentStock * item.unitPrice).toFixed(2),
                    getStockLevel(item).text
                ].join(','))
            ].join('\n');
            
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `inventory_${new Date().toISOString().split('T')[0]}.csv`;
            a.click();
            window.URL.revokeObjectURL(url);
            
            showNotification('Inventory data exported successfully!', 'success');
        }

        // Notification system
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-x-full`;
            
            const colors = {
                success: 'bg-green-500 text-white',
                error: 'bg-red-500 text-white',
                info: 'bg-blue-500 text-white',
                warning: 'bg-yellow-500 text-black'
            };
            
            notification.className += ` ${colors[type]}`;
            notification.innerHTML = `
                <div class="flex items-center space-x-2">
                    <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : type === 'warning' ? 'exclamation' : 'info'}-circle"></i>
                    <span>${message}</span>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.classList.remove('translate-x-full');
                notification.classList.add('translate-x-0');
            }, 100);
            
            // Auto remove
            setTimeout(() => {
                notification.classList.add('translate-x-full');
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }

        // Auto-refresh data every 30 seconds (simulate real-time updates)
        setInterval(() => {
            document.getElementById('lastUpdated').textContent = new Date().toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
            });
        }, 30000);

        // Simulate automated alerts
        setInterval(() => {
            const lowStockItems = inventoryData.filter(item => item.currentStock <= item.minThreshold);
            if (lowStockItems.length > 0) {
                // In a real application, this would trigger email/SMS notifications
                console.log('Automated alert: Low stock items detected', lowStockItems);
            }
        }, 60000); // Check every minute
    
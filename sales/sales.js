
        document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const productsTableBody = document.getElementById('reportsTableBody');
            const mobileToggleSidebar = document.getElementById('mobileToggleSidebar');
            const sidebarOverlay = document.getElementById('sidebarOverlay');
            const closeMobileSidebar = document.getElementById('closeMobileSidebar');
            const toggleSidebar = document.getElementById('toggleSidebar');
            const toggleIcon = document.getElementById('toggleIcon');
            const sidebar = document.getElementById('sidebar');
            const mainContent = document.getElementById('mainContent');
            const timePeriodBtns = document.querySelectorAll('.time-period-btn');
            
            // State variables
            let currentPeriod = 'daily';
            let currentPage = 1;
            let itemsPerPage = 10;
            let filteredData = [];
            let salesData = [];
            let chartType = 'line';
            let salesTrendChart = null;
            let categoryChart = null;
            let isCollapsed = false;
            
            // Initialize the app
            init();
            
            function init() {
                generateSampleData();
                setupEventListeners();
                updateDashboard();
                setupCharts();
                renderReportsTable();
                setDefaultDates();
            }
            
            function setupEventListeners() {
                // Mobile sidebar
                mobileToggleSidebar.addEventListener('click', () => {
                    sidebarOverlay.style.display = 'block';
                    setTimeout(() => {
                        document.getElementById('mobileSidebarContent').classList.add('open');
                    }, 10);
                });
                
                closeMobileSidebar.addEventListener('click', closeMobileSidebarFunction);
                
                sidebarOverlay.addEventListener('click', (e) => {
                    if (e.target === sidebarOverlay) {
                        closeMobileSidebarFunction();
                    }
                });
                
                // Desktop sidebar toggle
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
                
                // Mobile navigation links
                const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
                mobileNavLinks.forEach(link => {
                    link.addEventListener('click', () => {
                        closeMobileSidebarFunction();
                    });
                });
                
                // Time period buttons
                timePeriodBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        timePeriodBtns.forEach(b => {
                            b.className = 'time-period-btn bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-2 rounded-lg transition-colors';
                        });
                        btn.className = 'time-period-btn bg-primary hover:bg-orange-300 text-dark font-medium px-4 py-2 rounded-lg transition-colors';
                        currentPeriod = btn.dataset.period;
                        updateDashboard();
                        updateCharts();
                    });
                });
                
                // Filters and controls
                document.getElementById('applyDateRange').addEventListener('click', applyDateRange);
                document.getElementById('applyFilters').addEventListener('click', applyFilters);
                document.getElementById('toggleChartType').addEventListener('click', toggleChartType);
                document.getElementById('exportPDF').addEventListener('click', exportToPDF);
                document.getElementById('exportExcel').addEventListener('click', exportToExcel);
                document.getElementById('prevPage').addEventListener('click', () => changePage(-1));
                document.getElementById('nextPage').addEventListener('click', () => changePage(1));
            }
            
            function closeMobileSidebarFunction() {
                document.getElementById('mobileSidebarContent').classList.remove('open');
                setTimeout(() => {
                    sidebarOverlay.style.display = 'none';
                }, 300);
            }
            
            function setDefaultDates() {
                const today = new Date();
                const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                document.getElementById('endDate').value = today.toISOString().split('T')[0];
                document.getElementById('startDate').value = lastWeek.toISOString().split('T')[0];
            }
            
            function generateSampleData() {
                const categories = ['cakes', 'pastries', 'bread', 'cookies'];
                const orderTypes = ['online', 'instore', 'delivery'];
                const paymentMethods = ['cash', 'card', 'digital'];
                const products = {
                    cakes: ['Chocolate Cake', 'Vanilla Cake', 'Red Velvet', 'Cheesecake'],
                    pastries: ['Croissant', 'Danish', 'Eclair', 'Tart'],
                    bread: ['Sourdough', 'Baguette', 'Whole Wheat', 'Rye'],
                    cookies: ['Chocolate Chip', 'Oatmeal', 'Sugar Cookies', 'Snickerdoodles']
                };
                
                salesData = [];
                const startDate = new Date();
                startDate.setDate(startDate.getDate() - 30);
                
                for (let i = 0; i < 150; i++) {
                    const date = new Date(startDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
                    const category = categories[Math.floor(Math.random() * categories.length)];
                    const product = products[category][Math.floor(Math.random() * products[category].length)];
                    
                    salesData.push({
                        id: 'ORD-' + (1000 + i),
                        date: date.toISOString().split('T')[0],
                        product: product,
                        category: category,
                        orderType: orderTypes[Math.floor(Math.random() * orderTypes.length)],
                        paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
                        amount: Math.floor(Math.random() * 100) + 10,
                        quantity: Math.floor(Math.random() * 5) + 1
                    });
                }
                
                filteredData = [...salesData];
            }
            
            function updateDashboard() {
                const data = getFilteredDataByPeriod();
                
                // Calculate metrics
                const totalSales = data.reduce((sum, item) => sum + item.amount, 0);
                const totalOrders = data.length;
                const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;
                
                // Update display
                document.getElementById('totalSales').textContent = '$' + totalSales.toLocaleString();
                document.getElementById('totalOrders').textContent = totalOrders.toLocaleString();
                document.getElementById('avgOrderValue').textContent = '$' + avgOrderValue.toFixed(2);
                
                // Calculate growth (mock data for demonstration)
                const salesGrowth = Math.floor(Math.random() * 20) + 5;
                const ordersGrowth = Math.floor(Math.random() * 15) + 3;
                const avgGrowth = Math.floor(Math.random() * 10) + 2;
                
                document.getElementById('salesGrowth').textContent = salesGrowth + '%';
                document.getElementById('ordersGrowth').textContent = ordersGrowth + '%';
                document.getElementById('avgGrowth').textContent = avgGrowth + '%';
            }
            
            function getFilteredDataByPeriod() {
                const now = new Date();
                let startDate;
                
                switch (currentPeriod) {
                    case 'daily':
                        startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
                        break;
                    case 'weekly':
                        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                        break;
                    case 'monthly':
                        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
                        break;
                    case 'yearly':
                        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
                        break;
                    default:
                        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                }
                
                return filteredData.filter(item => new Date(item.date) >= startDate);
            }
            
            function setupCharts() {
                setupSalesTrendChart();
                setupCategoryChart();
            }
            
            function setupSalesTrendChart() {
                const ctx = document.getElementById('salesTrendChart').getContext('2d');
                const data = getChartData();
                
                salesTrendChart = new Chart(ctx, {
                    type: chartType,
                    data: {
                        labels: data.labels,
                        datasets: [{
                            label: 'Sales ($)',
                            data: data.values,
                            backgroundColor: chartType === 'bar' ? 'rgba(248, 177, 149, 0.8)' : 'rgba(248, 177, 149, 0.2)',
                            borderColor: 'rgba(248, 177, 149, 1)',
                            borderWidth: 2,
                            fill: chartType === 'line'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            y: {
                                beginAtZero: true
                            }
                        }
                    }
                });
            }
            
            function setupCategoryChart() {
                const ctx = document.getElementById('categoryChart').getContext('2d');
                const data = getCategoryData();
                
                categoryChart = new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: data.labels,
                        datasets: [{
                            data: data.values,
                            backgroundColor: [
                                '#f8b195',
                                '#f67280',
                                '#c06c84',
                                '#6c5b7b'
                            ]
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false
                    }
                });
            }
            
            function getChartData() {
                const data = getFilteredDataByPeriod();
                const groupedData = {};
                
                data.forEach(item => {
                    const date = item.date;
                    if (!groupedData[date]) {
                        groupedData[date] = 0;
                    }
                    groupedData[date] += item.amount;
                });
                
                const sortedDates = Object.keys(groupedData).sort();
                const labels = sortedDates.map(date => new Date(date).toLocaleDateString());
                const values = sortedDates.map(date => groupedData[date]);
                
                return { labels, values };
            }
            
            function getCategoryData() {
                const data = getFilteredDataByPeriod();
                const categoryTotals = {};
                
                data.forEach(item => {
                    if (!categoryTotals[item.category]) {
                        categoryTotals[item.category] = 0;
                    }
                    categoryTotals[item.category] += item.amount;
                });
                
                return {
                    labels: Object.keys(categoryTotals),
                    values: Object.values(categoryTotals)
                };
            }
            
            function updateCharts() {
                if (salesTrendChart) {
                    const data = getChartData();
                    salesTrendChart.data.labels = data.labels;
                    salesTrendChart.data.datasets[0].data = data.values;
                    salesTrendChart.update();
                }
                
                if (categoryChart) {
                    const data = getCategoryData();
                    categoryChart.data.labels = data.labels;
                    categoryChart.data.datasets[0].data = data.values;
                    categoryChart.update();
                }
            }
            
            function toggleChartType() {
                chartType = chartType === 'line' ? 'bar' : 'line';
                salesTrendChart.destroy();
                setupSalesTrendChart();
            }
            
            function renderReportsTable() {
                const startIndex = (currentPage - 1) * itemsPerPage;
                const endIndex = startIndex + itemsPerPage;
                const pageData = filteredData.slice(startIndex, endIndex);
                
                const tbody = document.getElementById('reportsTableBody');
                tbody.innerHTML = '';
                
                pageData.forEach(item => {
                    const row = document.createElement('tr');
                    row.className = 'hover:bg-gray-50';
                    row.innerHTML = `
                        <td class="px-6 py-4 whitespace-nowrap">${new Date(item.date).toLocaleDateString()}</td>
                        <td class="px-6 py-4 whitespace-nowrap">${item.id}</td>
                        <td class="px-6 py-4 whitespace-nowrap">${item.product}</td>
                        <td class="px-6 py-4 whitespace-nowrap capitalize">${item.category}</td>
                        <td class="px-6 py-4 whitespace-nowrap capitalize">${item.orderType}</td>
                        <td class="px-6 py-4 whitespace-nowrap capitalize">${item.paymentMethod}</td>
                        <td class="px-6 py-4 whitespace-nowrap">$${item.amount.toFixed(2)}</td>
                    `;
                    tbody.appendChild(row);
                });
                
                updatePaginationInfo();
            }
            
            function updatePaginationInfo() {
                const totalRecords = filteredData.length;
                const startIndex = (currentPage - 1) * itemsPerPage + 1;
                const endIndex = Math.min(currentPage * itemsPerPage, totalRecords);
                
                document.getElementById('showingFrom').textContent = startIndex;
                document.getElementById('showingTo').textContent = endIndex;
                document.getElementById('totalRecords').textContent = totalRecords;
                
                document.getElementById('prevPage').disabled = currentPage === 1;
                document.getElementById('nextPage').disabled = endIndex >= totalRecords;
            }
            
            function changePage(direction) {
                const totalPages = Math.ceil(filteredData.length / itemsPerPage);
                const newPage = currentPage + direction;
                
                if (newPage >= 1 && newPage <= totalPages) {
                    currentPage = newPage;
                    renderReportsTable();
                }
            }
            
            function applyDateRange() {
                const startDate = document.getElementById('startDate').value;
                const endDate = document.getElementById('endDate').value;
                
                if (!startDate || !endDate) {
                    alert('Please select both start and end dates.');
                    return;
                }
                
                filteredData = salesData.filter(item => {
                    const itemDate = item.date;
                    return itemDate >= startDate && itemDate <= endDate;
                });
                
                currentPage = 1;
                updateDashboard();
                updateCharts();
                renderReportsTable();
            }
            
            function applyFilters() {
                const categoryFilter = document.getElementById('categoryFilter').value;
                const orderTypeFilter = document.getElementById('orderTypeFilter').value;
                const paymentMethodFilter = document.getElementById('paymentMethodFilter').value;
                
                filteredData = salesData.filter(item => {
                    const categoryMatch = !categoryFilter || item.category === categoryFilter;
                    const orderTypeMatch = !orderTypeFilter || item.orderType === orderTypeFilter;
                    const paymentMethodMatch = !paymentMethodFilter || item.paymentMethod === paymentMethodFilter;
                    
                    return categoryMatch && orderTypeMatch && paymentMethodMatch;
                });
                
                currentPage = 1;
                updateDashboard();
                updateCharts();
                renderReportsTable();
            }
            
                     function exportToPDF() {
                    // In a real implementation, this would generate a PDF report
                    console.log('Generating PDF report...');
                    
                    // For demonstration, we'll show a success message
                    alert('PDF report is being generated and will download shortly.');
                    
                    // In a real app, you would use a library like jsPDF or a server-side solution
                    // Here's a mock implementation:
                    /*
                    const doc = new jsPDF();
                    doc.text('Sales Report', 10, 10);
                    
                    // Add table data
                    let y = 20;
                    filteredData.forEach(item => {
                        doc.text(`${item.date} - ${item.id} - $${item.amount}`, 10, y);
                        y += 10;
                        if (y > 280) {
                            doc.addPage();
                            y = 20;
                        }
                    });
                    
                    doc.save('sales_report.pdf');
                    */
                }
                
                function exportToExcel() {
                    // In a real implementation, this would generate an Excel file
                    console.log('Generating Excel report...');
                    
                    // For demonstration, we'll show a success message
                    alert('Excel report is being generated and will download shortly.');
                    
                    // In a real app, you would use a library like SheetJS or a server-side solution
                    // Here's a mock implementation:
                    /*
                    const wb = XLSX.utils.book_new();
                    const wsData = [
                        ['Date', 'Order ID', 'Product', 'Category', 'Order Type', 'Payment', 'Amount'],
                        ...filteredData.map(item => [
                            item.date,
                            item.id,
                            item.product,
                            item.category,
                            item.orderType,
                            item.paymentMethod,
                            item.amount
                        ])
                    ];
                    const ws = XLSX.utils.aoa_to_sheet(wsData);
                    XLSX.utils.book_append_sheet(wb, ws, 'Sales Report');
                    XLSX.writeFile(wb, 'sales_report.xlsx');
                    */
                }
                
                // Responsive adjustments
                function handleResize() {
                    if (window.innerWidth < 768) {
                        mainContent.style.marginLeft = '0';
                    } else {
                        mainContent.style.marginLeft = isCollapsed ? '80px' : '256px';
                    }
                }
                
                window.addEventListener('resize', handleResize);
                handleResize();
            });
        
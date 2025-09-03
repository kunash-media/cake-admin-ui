document.addEventListener('DOMContentLoaded', function() {
    // Sample product data - in a real app, this would come from an API
    let products = [
        {
            id: 1,
            type: 'CAKE',
            productName: 'Chocolate Birthday Cake',
            ratings: 4.5,
            reviews: 124,
            productOldPrice: 45.00,
            productNewPrice: 39.99,
            weights: ['1kg', '2kg', '3kg'],
            weightPrices: [39.99, 69.99, 99.99],
            nameOnCake: 'Optional',
            offers: '10% off',
            productContains: 'Chocolate, cream, sugar',
            description: 'Rich chocolate layers with cream',
            careInstructions: 'Store in refrigerator',
            skuNumber: 'SKU001',
            note: 'Best seller',
            productImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
            subImage1: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
            subImage2: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
            subImage3: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
            video: null
        }
    ];

    // Pagination variables
    let currentPage = 1;
    const productsPerPage = 5;
    let filteredProducts = [...products];

    // DOM elements
    const productsTableBody = document.getElementById('productsTableBody');
    const searchInput = document.getElementById('searchInput');
    const typeFilter = document.getElementById('typeFilter');
    const ratingFilter = document.getElementById('ratingFilter');
    const resetFilters = document.getElementById('resetFilters');
    const prevPage = document.getElementById('prevPage');
    const nextPage = document.getElementById('nextPage');
    const pageNumbers = document.getElementById('pageNumbers');
    const paginationInfo = document.getElementById('paginationInfo');
    const exportBtn = document.getElementById('exportBtn');

    // Modal elements
    const productModal = document.getElementById('productModal');
    const addProductBtn = document.getElementById('addProductBtn');
    const closeModal = document.getElementById('closeModal');
    const cancelForm = document.getElementById('cancelForm');
    const productForm = document.getElementById('productForm');
    const deleteModal = document.getElementById('deleteModal');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');
    const weightPriceContainer = document.getElementById('weightPriceContainer');
    const addWeightPrice = document.getElementById('addWeightPrice');

    // View modal elements
    const viewProductModal = document.getElementById('viewProductModal');
    const closeViewModal = document.getElementById('closeViewModal');

    // Image preview elements
    const productImageInput = document.getElementById('productImageInput');
    const productImagePreview = document.getElementById('productImagePreview');
    const subImage1Input = document.getElementById('subImage1Input');
    const subImage1Preview = document.getElementById('subImage1Preview');
    const subImage2Input = document.getElementById('subImage2Input');
    const subImage2Preview = document.getElementById('subImage2Preview');
    const subImage3Input = document.getElementById('subImage3Input');
    const subImage3Preview = document.getElementById('subImage3Preview');
    const videoInput = document.getElementById('videoInput');
    const videoPreview = document.getElementById('videoPreview');

    // Form fields
    const productIdField = document.getElementById('productId');
    const productNameField = document.getElementById('productName');
    const productTypeField = document.getElementById('productType');
    const skuNumberField = document.getElementById('skuNumber');
    const nameOnCakeField = document.getElementById('nameOnCake');
    const descriptionField = document.getElementById('description');
    const productContainsField = document.getElementById('productContains');
    const careInstructionsField = document.getElementById('careInstructions');
    const noteField = document.getElementById('note');
    const productOldPriceField = document.getElementById('productOldPrice');
    const productNewPriceField = document.getElementById('productNewPrice');
    const ratingsField = document.getElementById('ratings');
    const reviewsField = document.getElementById('reviews');
    const offersField = document.getElementById('offers');

    // Variables to track which product is being edited/deleted/viewed
    let currentProductId = null;
    let productToDeleteId = null;

    // Initialize the page
    function init() {
        renderProducts();
        setupEventListeners();
    }

    // Render products based on current filters and pagination
    function renderProducts() {
        // Apply filters
        applyFilters();
        
        // Calculate pagination
        const totalProducts = filteredProducts.length;
        const totalPages = Math.ceil(totalProducts / productsPerPage);
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = Math.min(startIndex + productsPerPage, totalProducts);
        const currentProducts = filteredProducts.slice(startIndex, endIndex);
        
        // Clear table
        productsTableBody.innerHTML = '';
        
        // Populate table
        currentProducts.forEach(product => {
            const row = document.createElement('tr');
            
            // Calculate star rating display
            const fullStars = Math.floor(product.ratings);
            const hasHalfStar = product.ratings % 1 >= 0.5;
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            
            let starsHtml = '';
            for (let i = 0; i < fullStars; i++) {
                starsHtml += '<i class="fas fa-star"></i>';
            }
            if (hasHalfStar) {
                starsHtml += '<i class="fas fa-star-half-alt"></i>';
            }
            for (let i = 0; i < emptyStars; i++) {
                starsHtml += '<i class="far fa-star"></i>';
            }
            
            // Create weight badges
            let weightsHtml = '';
            product.weights.forEach(weight => {
                weightsHtml += `<span class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">${weight}</span> `;
            });
            
            // Create row HTML
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <div class="w-10 h-10 bg-gray-200 rounded-lg mr-4 overflow-hidden">
                            ${product.productImage ? 
                                `<img src="${product.productImage}" class="w-full h-full object-cover">` : 
                                `<div class="w-full h-full flex items-center justify-center">
                                    <i class="fas fa-image text-gray-400"></i>
                                </div>`}
                        </div>
                        <div>
                            <div class="text-sm font-medium text-gray-900">${product.productName}</div>
                            <div class="text-sm text-gray-500 truncate max-w-xs">${product.description}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeBadgeClass(product.type)}">
                        ${product.type}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <div class="flex text-yellow-400 mr-2">
                            ${starsHtml}
                        </div>
                        <span class="text-sm text-gray-600">${product.ratings.toFixed(1)} (${product.reviews})</span>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">
                        ${product.productOldPrice ? `<span class="line-through text-gray-500">$${product.productOldPrice.toFixed(2)}</span>` : ''}
                        <span class="font-medium text-green-600 ml-2">$${product.productNewPrice.toFixed(2)}</span>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex flex-wrap gap-1">
                        ${weightsHtml}
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${product.skuNumber}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div class="flex space-x-2">
                        <button class="text-blue-600 hover:text-blue-900 edit-btn" data-id="${product.id}" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="text-green-600 hover:text-green-900 view-btn" data-id="${product.id}" title="View">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="text-red-600 hover:text-red-900 delete-btn" data-id="${product.id}" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            
            productsTableBody.appendChild(row);
        });
        
        // Update pagination info
        paginationInfo.innerHTML = `
            Showing <span class="font-medium">${startIndex + 1}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${totalProducts}</span> results
        `;
        
        // Update pagination controls
        updatePaginationControls(totalPages);
    }

    // Get badge class based on product type
    function getTypeBadgeClass(type) {
        switch(type) {
            case 'CAKE': return 'bg-purple-100 text-purple-800';
            case 'PASTRY': return 'bg-orange-100 text-orange-800';
            case 'BREAD': return 'bg-yellow-100 text-yellow-800';
            case 'COOKIE': return 'bg-blue-100 text-blue-800';
            case 'DESSERT': return 'bg-pink-100 text-pink-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    }

    // Apply filters based on search and filter inputs
    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase();
        const typeValue = typeFilter.value;
        const ratingValue = ratingFilter.value;
        
        filteredProducts = products.filter(product => {
            // Search filter
            const matchesSearch = product.productName.toLowerCase().includes(searchTerm) || 
                                 product.description.toLowerCase().includes(searchTerm) ||
                                 product.skuNumber.toLowerCase().includes(searchTerm);
            
            // Type filter
            const matchesType = typeValue === '' || product.type === typeValue;
            
            // Rating filter
            let matchesRating = true;
            if (ratingValue !== '') {
                const minRating = parseFloat(ratingValue);
                matchesRating = product.ratings >= minRating;
            }
            
            return matchesSearch && matchesType && matchesRating;
        });
        
        // Reset to first page when filters change
        currentPage = 1;
    }

    // Update pagination controls
    function updatePaginationControls(totalPages) {
        pageNumbers.innerHTML = '';
        
        // Always show first page
        addPageButton(1, currentPage === 1);
        
        // Show current page and nearby pages
        const startPage = Math.max(2, currentPage - 1);
        const endPage = Math.min(totalPages - 1, currentPage + 1);
        
        if (startPage > 2) {
            pageNumbers.innerHTML += '<span class="px-3 py-2">...</span>';
        }
        
        for (let i = startPage; i <= endPage; i++) {
            addPageButton(i, i === currentPage);
        }
        
        if (endPage < totalPages - 1) {
            pageNumbers.innerHTML += '<span class="px-3 py-2">...</span>';
        }
        
        // Always show last page if there is more than one page
        if (totalPages > 1) {
            addPageButton(totalPages, currentPage === totalPages);
        }
        
        // Enable/disable previous and next buttons
        prevPage.disabled = currentPage === 1;
        nextPage.disabled = currentPage === totalPages;
    }

    // Add a page button to the pagination controls
    function addPageButton(pageNumber, isActive) {
        const button = document.createElement('button');
        button.className = `px-3 py-2 text-sm font-medium ${isActive ? 'text-white bg-primary' : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'}`;
        button.textContent = pageNumber;
        button.addEventListener('click', () => {
            currentPage = pageNumber;
            renderProducts();
        });
        pageNumbers.appendChild(button);
    }

    // Setup event listeners
    function setupEventListeners() {
        // Filter and search events
        searchInput.addEventListener('input', renderProducts);
        typeFilter.addEventListener('change', renderProducts);
        ratingFilter.addEventListener('change', renderProducts);
        resetFilters.addEventListener('click', () => {
            searchInput.value = '';
            typeFilter.value = '';
            ratingFilter.value = '';
            renderProducts();
        });
        
        // Pagination events
        prevPage.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderProducts();
            }
        });
        
        nextPage.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderProducts();
            }
        });
        
        // Add product button
        addProductBtn.addEventListener('click', () => {
            openProductModal(null);
        });
        
        // Close modal buttons
        closeModal.addEventListener('click', closeProductModal);
        cancelForm.addEventListener('click', closeProductModal);
        closeViewModal.addEventListener('click', () => {
            viewProductModal.classList.remove('active');
        });
        
        // Delete modal buttons
        cancelDelete.addEventListener('click', () => {
            deleteModal.classList.remove('active');
        });
        
        confirmDelete.addEventListener('click', () => {
            if (productToDeleteId) {
                deleteProduct(productToDeleteId);
                deleteModal.classList.remove('active');
                productToDeleteId = null;
            }
        });
        
        // Form submission
        productForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveProduct();
        });
        
        // Add weight/price row button
        addWeightPrice.addEventListener('click', () => {
            addWeightPriceRow();
        });
        
        // Export button
        exportBtn.addEventListener('click', exportToExcel);
        
        // Image upload handlers
        setupImageUpload(productImageInput, productImagePreview);
        setupImageUpload(subImage1Input, subImage1Preview);
        setupImageUpload(subImage2Input, subImage2Preview);
        setupImageUpload(subImage3Input, subImage3Preview);
        setupVideoUpload(videoInput, videoPreview);
        
        // Event delegation for edit/delete/view buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.edit-btn')) {
                const productId = parseInt(e.target.closest('.edit-btn').getAttribute('data-id'));
                openProductModal(productId);
            }
            
            if (e.target.closest('.view-btn')) {
                const productId = parseInt(e.target.closest('.view-btn').getAttribute('data-id'));
                viewProduct(productId);
            }
            
            if (e.target.closest('.delete-btn')) {
                productToDeleteId = parseInt(e.target.closest('.delete-btn').getAttribute('data-id'));
                deleteModal.classList.add('active');
            }
        });
    }

    // Setup image upload with preview
    function setupImageUpload(inputElement, previewContainer) {
        inputElement.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file.type.match('image.*')) return;
            
            const reader = new FileReader();
            reader.onload = function(e) {
                previewContainer.innerHTML = `
                    <img src="${e.target.result}" class="w-24 h-24 object-cover rounded-lg">
                    <button type="button" class="remove-image-btn">
                        <i class="fas fa-times text-xs"></i>
                    </button>
                `;
                
                // Add event listener to remove button
                previewContainer.querySelector('.remove-image-btn').addEventListener('click', () => {
                    previewContainer.innerHTML = '';
                    inputElement.value = '';
                });
            };
            reader.readAsDataURL(file);
        });
    }

    // Setup video upload with preview
    function setupVideoUpload(inputElement, previewContainer) {
        inputElement.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file.type.match('video.*')) return;
            
            const videoUrl = URL.createObjectURL(file);
            previewContainer.innerHTML = `
                <video class="w-24 h-24 object-cover rounded-lg" controls>
                    <source src="${videoUrl}" type="${file.type}">
                </video>
                <button type="button" class="remove-image-btn">
                    <i class="fas fa-times text-xs"></i>
                </button>
            `;
            
            // Add event listener to remove button
            previewContainer.querySelector('.remove-image-btn').addEventListener('click', () => {
                previewContainer.innerHTML = '';
                inputElement.value = '';
            });
        });
    }

    // Add a new weight/price row
    function addWeightPriceRow(weight = '', price = '') {
        const rowId = Date.now(); // Unique ID for the row
        const row = document.createElement('div');
        row.className = 'weight-price-row';
        row.setAttribute('data-id', rowId);
        row.innerHTML = `
            <input type="text" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Weight (e.g. 1kg)" style="width: 120px;" value="${weight}">
            <input type="number" step="0.01" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Price" style="width: 120px;" value="${price}">
            <button type="button" class="text-red-500 hover:text-red-700 remove-weight-price">
                <i class="fas fa-times"></i>
            </button>
        `;
        weightPriceContainer.appendChild(row);
        
        // Add event listener to remove button
        row.querySelector('.remove-weight-price').addEventListener('click', () => {
            weightPriceContainer.removeChild(row);
        });
    }

    // Open product modal for adding or editing
    function openProductModal(productId) {
        // Reset form
        productForm.reset();
        weightPriceContainer.innerHTML = '';
        productImagePreview.innerHTML = '';
        subImage1Preview.innerHTML = '';
        subImage2Preview.innerHTML = '';
        subImage3Preview.innerHTML = '';
        videoPreview.innerHTML = '';
        
        if (productId) {
            // Edit mode
            document.getElementById('modalTitle').textContent = 'Edit Product';
            currentProductId = productId;
            
            // Find the product
            const product = products.find(p => p.id === productId);
            if (product) {
                // Populate form fields
                productIdField.value = product.id;
                productNameField.value = product.productName;
                productTypeField.value = product.type;
                skuNumberField.value = product.skuNumber;
                nameOnCakeField.value = product.nameOnCake || '';
                descriptionField.value = product.description;
                productContainsField.value = product.productContains || '';
                careInstructionsField.value = product.careInstructions || '';
                noteField.value = product.note || '';
                productOldPriceField.value = product.productOldPrice || '';
                productNewPriceField.value = product.productNewPrice;
                ratingsField.value = product.ratings || '';
                reviewsField.value = product.reviews || '';
                offersField.value = product.offers || '';
                
                // Add weight/price rows
                product.weights.forEach((weight, index) => {
                    const price = product.weightPrices[index] || '';
                    addWeightPriceRow(weight, price);
                });
                
                // Set image previews if images exist
                if (product.productImage) {
                    productImagePreview.innerHTML = `
                        <img src="${product.productImage}" class="w-24 h-24 object-cover rounded-lg">
                        <button type="button" class="remove-image-btn">
                            <i class="fas fa-times text-xs"></i>
                        </button>
                    `;
                    productImagePreview.querySelector('.remove-image-btn').addEventListener('click', () => {
                        productImagePreview.innerHTML = '';
                        productImageInput.value = '';
                    });
                }
                
                if (product.subImage1) {
                    subImage1Preview.innerHTML = `
                        <img src="${product.subImage1}" class="w-24 h-24 object-cover rounded-lg">
                        <button type="button" class="remove-image-btn">
                            <i class="fas fa-times text-xs"></i>
                        </button>
                    `;
                    subImage1Preview.querySelector('.remove-image-btn').addEventListener('click', () => {
                        subImage1Preview.innerHTML = '';
                        subImage1Input.value = '';
                    });
                }
                
                if (product.subImage2) {
                    subImage2Preview.innerHTML = `
                        <img src="${product.subImage2}" class="w-24 h-24 object-cover rounded-lg">
                        <button type="button" class="remove-image-btn">
                            <i class="fas fa-times text-xs"></i>
                        </button>
                    `;
                    subImage2Preview.querySelector('.remove-image-btn').addEventListener('click', () => {
                        subImage2Preview.innerHTML = '';
                        subImage2Input.value = '';
                    });
                }
                
                if (product.subImage3) {
                    subImage3Preview.innerHTML = `
                        <img src="${product.subImage3}" class="w-24 h-24 object-cover rounded-lg">
                        <button type="button" class="remove-image-btn">
                            <i class="fas fa-times text-xs"></i>
                        </button>
                    `;
                    subImage3Preview.querySelector('.remove-image-btn').addEventListener('click', () => {
                        subImage3Preview.innerHTML = '';
                        subImage3Input.value = '';
                    });
                }
                
                if (product.video) {
                    videoPreview.innerHTML = `
                        <video class="w-24 h-24 object-cover rounded-lg" controls>
                            <source src="${product.video}" type="video/mp4">
                        </video>
                        <button type="button" class="remove-image-btn">
                            <i class="fas fa-times text-xs"></i>
                        </button>
                    `;
                    videoPreview.querySelector('.remove-image-btn').addEventListener('click', () => {
                        videoPreview.innerHTML = '';
                        videoInput.value = '';
                    });
                }
            }
        } else {
            // Add mode
            document.getElementById('modalTitle').textContent = 'Add New Product';
            currentProductId = null;
            
            // Add one empty weight/price row by default
            addWeightPriceRow();
        }
        
        // Show modal
        productModal.classList.add('active');
    }

    // View product details
    function viewProduct(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        // Set basic information
        document.getElementById('viewProductName').textContent = product.productName;
        document.getElementById('viewProductType').textContent = product.type;
        document.getElementById('viewSkuNumber').textContent = product.skuNumber;
        document.getElementById('viewNameOnCake').textContent = product.nameOnCake || 'N/A';
        document.getElementById('viewDescription').textContent = product.description;
        document.getElementById('viewProductContains').textContent = product.productContains || 'N/A';
        document.getElementById('viewCareInstructions').textContent = product.careInstructions || 'N/A';
        document.getElementById('viewNote').textContent = product.note || 'N/A';
        document.getElementById('viewProductOldPrice').textContent = product.productOldPrice ? `$${product.productOldPrice.toFixed(2)}` : 'N/A';
        document.getElementById('viewProductNewPrice').textContent = `$${product.productNewPrice.toFixed(2)}`;
        document.getElementById('viewRatings').textContent = product.ratings ? `${product.ratings.toFixed(1)}/5` : 'N/A';
        document.getElementById('viewReviews').textContent = product.reviews || '0';
        document.getElementById('viewOffers').textContent = product.offers || 'N/A';
        
        // Set weight and price options
        const weightPriceContainer = document.getElementById('viewWeightPriceContainer');
        weightPriceContainer.innerHTML = '';
        
        product.weights.forEach((weight, index) => {
            const price = product.weightPrices[index] || 0;
            const row = document.createElement('div');
            row.className = 'flex justify-between py-1 border-b border-gray-100';
            row.innerHTML = `
                <span class="text-gray-700">${weight}</span>
                <span class="font-medium">$${price.toFixed(2)}</span>
            `;
            weightPriceContainer.appendChild(row);
        });
        
        // Set images
        const viewProductImage = document.getElementById('viewProductImage');
        const viewSubImage1 = document.getElementById('viewSubImage1');
        const viewSubImage2 = document.getElementById('viewSubImage2');
        const viewSubImage3 = document.getElementById('viewSubImage3');
        const viewVideoContainer = document.getElementById('viewVideoContainer');
        const viewVideo = document.getElementById('viewVideo');
        
        // Main image
        if (product.productImage) {
            viewProductImage.innerHTML = `<img src="${product.productImage}" class="product-view-image">`;
        } else {
            viewProductImage.innerHTML = '<i class="fas fa-image text-4xl text-gray-400"></i>';
        }
        
        // Sub images
        if (product.subImage1) {
            viewSubImage1.innerHTML = `<img src="${product.subImage1}" class="w-full h-full object-cover rounded-lg">`;
        } else {
            viewSubImage1.innerHTML = '<i class="fas fa-image text-2xl text-gray-400"></i>';
        }
        
        if (product.subImage2) {
            viewSubImage2.innerHTML = `<img src="${product.subImage2}" class="w-full h-full object-cover rounded-lg">`;
        } else {
            viewSubImage2.innerHTML = '<i class="fas fa-image text-2xl text-gray-400"></i>';
        }
        
        if (product.subImage3) {
            viewSubImage3.innerHTML = `<img src="${product.subImage3}" class="w-full h-full object-cover rounded-lg">`;
        } else {
            viewSubImage3.innerHTML = '<i class="fas fa-image text-2xl text-gray-400"></i>';
        }
        
        // Video
        if (product.video) {
            viewVideo.innerHTML = `
                <video class="w-full h-full object-cover rounded-lg" controls>
                    <source src="${product.video}" type="video/mp4">
                </video>
            `;
            viewVideoContainer.style.display = 'block';
        } else {
            viewVideo.innerHTML = '<i class="fas fa-video text-2xl text-gray-400"></i>';
            viewVideoContainer.style.display = 'none';
        }
        
        // Show modal
        viewProductModal.classList.add('active');
    }

    // Close product modal
    function closeProductModal() {
        productModal.classList.remove('active');
    }

    // Save product (add or update)
    function saveProduct() {
        // Collect weight/price data
        const weightPriceRows = weightPriceContainer.querySelectorAll('.weight-price-row');
        const weights = [];
        const weightPrices = [];
        
        weightPriceRows.forEach(row => {
            const inputs = row.querySelectorAll('input');
            const weight = inputs[0].value;
            const price = parseFloat(inputs[1].value);
            
            if (weight && !isNaN(price)) {
                weights.push(weight);
                weightPrices.push(price);
            }
        });
        
        // Validate at least one weight/price
        if (weights.length === 0) {
            alert('Please add at least one weight/price option');
            return;
        }
        
        // Create product object
        const product = {
            id: currentProductId || Date.now(), // Use existing ID or generate new one
            productName: productNameField.value,
            type: productTypeField.value,
            skuNumber: skuNumberField.value,
            nameOnCake: nameOnCakeField.value,
            description: descriptionField.value,
            productContains: productContainsField.value,
            careInstructions: careInstructionsField.value,
            note: noteField.value,
            productOldPrice: parseFloat(productOldPriceField.value) || null,
            productNewPrice: parseFloat(productNewPriceField.value),
            weights: weights,
            weightPrices: weightPrices,
            ratings: parseFloat(ratingsField.value) || 0,
            reviews: parseInt(reviewsField.value) || 0,
            offers: offersField.value,
            // In a real app, you would handle the actual file uploads here
            productImage: productImagePreview.querySelector('img')?.src || null,
            subImage1: subImage1Preview.querySelector('img')?.src || null,
            subImage2: subImage2Preview.querySelector('img')?.src || null,
            subImage3: subImage3Preview.querySelector('img')?.src || null,
            video: videoPreview.querySelector('video')?.querySelector('source')?.src || null
        };
        
        if (currentProductId) {
            // Update existing product
            const index = products.findIndex(p => p.id === currentProductId);
            if (index !== -1) {
                products[index] = product;
            }
        } else {
            // Add new product
            products.push(product);
        }
        
        // Close modal and refresh table
        closeProductModal();
        renderProducts();
        
        // Show success message
        alert(`Product ${currentProductId ? 'updated' : 'added'} successfully!`);
    }

    // Delete product
    function deleteProduct(productId) {
        products = products.filter(product => product.id !== productId);
        renderProducts();
        alert('Product deleted successfully!');
    }

    // Export to Excel
    function exportToExcel() {
        // Prepare data for export
        const exportData = products.map(product => ({
            'Product Name': product.productName,
            'Type': product.type,
            'SKU': product.skuNumber,
            'Description': product.description,
            'Old Price': product.productOldPrice ? `$${product.productOldPrice.toFixed(2)}` : '',
            'New Price': `$${product.productNewPrice.toFixed(2)}`,
            'Weights': product.weights.join(', '),
            'Weight Prices': product.weightPrices.map(p => `$${p.toFixed(2)}`).join(', '),
            'Ratings': product.ratings.toFixed(1),
            'Reviews': product.reviews,
            'Offers': product.offers || ''
        }));
        
        // Create worksheet
        const ws = XLSX.utils.json_to_sheet(exportData);
        
        // Create workbook
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Products");
        
        // Generate file and download
        const fileName = `Bakery_Products_${new Date().toISOString().slice(0, 10)}.xlsx`;
        XLSX.writeFile(wb, fileName);
    }

    // Sidebar functionality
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
            mobileSidebarContent.classList.remove('open');
            setTimeout(() => {
                sidebarOverlay.style.display = 'none';
            }, 300);
        });
    }

    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth < 768) {
            sidebar.classList.remove('sidebar-collapsed');
            mainContent.style.marginLeft = '0';
        } else {
            if (isCollapsed) {
                mainContent.style.marginLeft = '80px';
            } else {
                mainContent.style.marginLeft = '256px';
            }
        }
    });

    // Initialize the page
    init();
});
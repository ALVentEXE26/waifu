var searchButton = document.getElementById('waifu-search-button');
var searchInput = document.getElementById('waifu-search-input');
var limitSelect = document.getElementById('waifu-limit-select');
var loadingIndicator = document.getElementById('waifu-loading');
var errorMessage = document.getElementById('waifu-error');
var galleryContainer = document.getElementById('waifu-gallery');
var tagItems = document.querySelectorAll('.waifu-tag-item');

searchButton.addEventListener('click', handleSearchClick);
searchInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        handleSearchClick();
    }
});

tagItems.forEach(function(tagItem) {
    tagItem.addEventListener('click', function() {
        var tag = this.getAttribute('data-tag');
        searchInput.value = tag;
        handleSearchClick();
    });
});

// itong function nato para dun sa search button pag clinick gagawin nya yung functon nato
function handleSearchClick() {
    var tagValue = searchInput.value.trim();
    
    if (tagValue === '') {
        showError('Please enter a tag to search');
        return;
    }
    
    searchButton.disabled = true;
    limitSelect.disabled = true;
    searchButton.textContent = 'Searching...';
    hideError();
    showLoading();
    clearGallery();
    
    fetchWaifuImages(tagValue);
}

// eto yung actual na pag fetch ng images nung waifus
function fetchWaifuImages(tag) {
    var limit = limitSelect.value;
    var apiUrl = 'https://api.waifu.im/search?included_tags=' + encodeURIComponent(tag) + '&limit=' + limit;
    
    fetch(apiUrl)
        .then(function(response) {
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('No image found');
                } else {
                    throw new Error('Failed to fetch images. Please try again.');
                }
            }
            return response.json();
        })
        .then(function(data) {
            hideLoading();
            searchButton.disabled = false;
            limitSelect.disabled = false;
            searchButton.textContent = 'Search';
            
            if (data.images && data.images.length > 0) {
                displayImages(data.images);
            } else {
                showError('No image found');
            }
        })
        .catch(function(error) {
            hideLoading();
            searchButton.disabled = false;
            limitSelect.disabled = false;
            searchButton.textContent = 'Search';
            showError(error.message);
        });
}

// dto naman is yung pag didisplay ng mage na nafetch galing sa api doon sa mismong container nya sa webstie
function displayImages(images) {
    var limit = parseInt(limitSelect.value);
    var imagesToShow = images.slice(0, limit);
    
    imagesToShow.forEach(function(image) {
        var card = document.createElement('div');
        card.className = 'waifu-image-card';
        
        var imageWrapper = document.createElement('div');
        imageWrapper.className = 'waifu-image-wrapper';
        
        var img = document.createElement('img');
        img.src = image.url;
        img.alt = 'Waifu image';
        img.className = 'waifu-image';
        
        img.onerror = function() {
            this.src = '';
            imageWrapper.textContent = 'Failed to load image';
        };
        
        imageWrapper.appendChild(img);
        
        var imageInfo = document.createElement('div');
        imageInfo.className = 'waifu-image-info';
        
        var tagsContainer = document.createElement('div');
        tagsContainer.className = 'waifu-tags-display';
        
        if (image.tags && image.tags.length > 0) {
            var tagsText = image.tags.map(function(tag) {
                return tag.name || tag;
            }).join(', ');
            tagsContainer.textContent = 'Tags: ' + tagsText;
        }
        
        var downloadButton = document.createElement('button');
        downloadButton.className = 'waifu-download-button';
        downloadButton.textContent = 'Download';
        downloadButton.addEventListener('click', function() {
            downloadImage(image.url);
        });
        
        imageInfo.appendChild(tagsContainer);
        imageInfo.appendChild(downloadButton);
        
        card.appendChild(imageWrapper);
        card.appendChild(imageInfo);
        
        galleryContainer.appendChild(card);
    });
}

function showLoading() {
    loadingIndicator.classList.remove('waifu-hidden');
}

function hideLoading() {
    loadingIndicator.classList.add('waifu-hidden');
}

// dito yung errrors na lalabas if meron error
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('waifu-hidden');
}

function hideError() {
    errorMessage.classList.add('waifu-hidden');
}

function clearGallery() {
    galleryContainer.innerHTML = '';
}

function downloadImage(imageUrl) {
    fetch(imageUrl)
        .then(function(response) {
            return response.blob();
        })
        .then(function(blob) {
            var url = window.URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.href = url;
            var fileName = imageUrl.split('/').pop().split('?')[0];
            if (!fileName || fileName === '') {
                fileName = 'waifu-image.jpg';
            }
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        })
        .catch(function(error) {
            showError('Failed to download image');
        });
}


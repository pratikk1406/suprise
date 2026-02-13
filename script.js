let currentPage = 1;
const totalPages = 3;

function showPage(pageNumber) {
    // Hide all pages
    const pages = document.querySelectorAll('.comic-page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show current page
    const currentPageElement = document.getElementById(`page${pageNumber}`);
    if (currentPageElement) {
        currentPageElement.classList.add('active');
    }
    
    // Update page indicator
    document.getElementById('currentPage').textContent = pageNumber;
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = pageNumber === 1;
    nextBtn.disabled = pageNumber === totalPages;
}

function changePage(direction) {
    const newPage = currentPage + direction;
    
    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        showPage(currentPage);
    }
}

// Initialize
showPage(1);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        changePage(-1);
    } else if (e.key === 'ArrowRight') {
        changePage(1);
    }
});

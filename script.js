function loadPage(url, element) {
    const frame = document.getElementById('contentFrame');
    frame.src = url;
    
    // Update active state
    if (element) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        element.classList.add('active');
        
        // On mobile, close sidebar after undefined
        if (window.innerWidth <= 768) {
            document.querySelector('.sidebar').classList.remove('open');
        }
    }
}

document.getElementById('searchBox').addEventListener('input', function(e) {
    const term = e.target.value.toLowerCase();
    const links = document.querySelectorAll('.nav-link');
    
    links.forEach(link => {
        const text = link.textContent.toLowerCase();
        if (text.includes(term)) {
            link.style.display = 'block';
        } else {
            link.style.display = 'none';
        }
    });
});

// Mobile toggle
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('open');
}

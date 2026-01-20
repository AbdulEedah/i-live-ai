document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view-content');

    // Handle View Switching
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetView = btn.getAttribute('data-view');

            // Update Sidebar UI
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Switch Visibility
            views.forEach(view => {
                view.classList.remove('active');
                if (view.id === `view-${targetView}`) {
                    view.classList.add('active');
                }
            });
        });
    });

    // Handle Image Generation Simulation (Mocking the React logic)
    const generateBtn = document.querySelector('#generate-image-btn');
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            const loader = document.querySelector('#gen-loader');
            loader.style.display = 'flex';
            
            setTimeout(() => {
                loader.style.display = 'none';
                document.querySelector('#output-img').src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop';
            }, 3000);
        });
    }
}); 
document.addEventListener('DOMContentLoaded', function() {
    // Get all the necessary elements from the DOM
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeButton = document.querySelector('.close-button');

    // Add a click event listener to each gallery item
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Get the image source from the clicked item
            const imgSrc = item.querySelector('img').src;
            
            // Set the image source for the lightbox
            lightboxImage.src = imgSrc;
            
            // Show the lightbox
            lightbox.style.display = 'flex';
        });
    });

    // Function to close the modal
    function closeModal() {
        lightbox.style.display = 'none';
    }

    // Close the lightbox when the close button is clicked
    closeButton.addEventListener('click', closeModal);

    // Close the lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImage) {
            closeModal();
        }
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // Input elements
    const nameInput = document.getElementById('name');
    const streamInput = document.getElementById('stream');
    const bioInput = document.getElementById('bio');
    const photoInput = document.getElementById('photo');
    const uploadZone = document.getElementById('uploadZone');
    const generateBtn = document.getElementById('generateBtn');
    const downloadBtn = document.getElementById('downloadBtn');

    // Preview elements
    const cardName = document.getElementById('cardName');
    const cardStream = document.getElementById('cardStream');
    const cardBio = document.getElementById('cardBio');
    const cardPhoto = document.getElementById('cardPhoto');
    const cardPreview = document.getElementById('cardPreview');

    // Real-time update function
    const updatePreview = () => {
        cardName.textContent = nameInput.value || 'Student Name';
        cardStream.textContent = streamInput.value || 'Major/Stream';
        cardBio.textContent = bioInput.value || 'Your short bio will appear here once you fill out the form.';
    };

    // Event listeners for real-time updates
    nameInput.addEventListener('input', updatePreview);
    streamInput.addEventListener('input', updatePreview);
    bioInput.addEventListener('input', updatePreview);

    // Upload Zone click
    uploadZone.addEventListener('click', () => {
        photoInput.click();
    });

    // Handle photo upload
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                cardPhoto.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Scroll to preview on mobile
    generateBtn.addEventListener('click', () => {
        updatePreview();
        if (window.innerWidth <= 768) {
            cardPreview.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Mini Download function
    downloadBtn.addEventListener('click', () => {
        if (!nameInput.value) {
            alert('Please enter a name first.');
            return;
        }

        const element = document.getElementById('cardPreview');
        const opt = {
            margin: 0,
            filename: `${nameInput.value.replace(/\s+/g, '_')}_Card.pdf`,
            image: { type: 'jpeg', quality: 1.0 },
            html2canvas: { scale: 3, useCORS: true },
            jsPDF: { unit: 'px', format: [320, 450], orientation: 'portrait' }
        };

        downloadBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving...';
        
        html2pdf().set(opt).from(element).save().then(() => {
            downloadBtn.innerHTML = '<i class="fa-solid fa-download"></i> Save Card';
        });
    });
});

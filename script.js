function changeTableWidth(width) {
    document.getElementById('my_table').style.width = width;
    // alert("Button clicked!");

}
function changeColor(color) {
    document.getElementById('my_table').style.backgroundColor = color;
    // alert("Button clicked!");
}
function changeBorderWidth(width) {
    document.getElementById('my_table').style.border = width + " #282a2c solid";
    document.getElementById('my_table').style.borderSpacing = width
    
}

function reset() {
    document.getElementById('my_table').style.border = "1px #282a2c solid";
    document.getElementById('my_table').style.borderSpacing = ''
    document.getElementById('my_table').style.width = '400px';
    document.getElementById('my_table').style.backgroundColor = '#353739';


    
}

document.addEventListener('DOMContentLoaded', () => {
    const mainImage = document.getElementById('main-image');
    const imageCounter = document.getElementById('image-counter');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const imageUrls = [
        'images/1.jpg',
        'images/2.jpg',
        'images/3.jpg',
        'images/4.jpg',
        'images/5.jpg'
    ];

    let currentIndex = 0;

    function showImage() {
        mainImage.src = imageUrls[currentIndex];
        imageCounter.textContent = `Image ${currentIndex + 1} of ${imageUrls.length}`;
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % imageUrls.length;
        showImage();
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + imageUrls.length) % imageUrls.length;
        showImage();
    }

    prevBtn.addEventListener('click', prevImage);
    nextBtn.addEventListener('click', nextImage);

    showImage();
});

const canvas = document.getElementById('dreamCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');

    // 1. Background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#0f0f1e');
    gradient.addColorStop(1, '#5a4a9c');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Circle (Moon)
    ctx.fillStyle = '#f0f0f0';
    ctx.beginPath();
    ctx.arc(530, 70, 40, 0, Math.PI * 2);
    ctx.fill();
    
    // Arc (Planet Ring)
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(500, 500, 500, 1.35 * Math.PI, 1.5 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(520, 500, 500, 1.3 * Math.PI, 1.5 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(580, 500, 500, 1.4 * Math.PI, 1.5 * Math.PI);
    ctx.stroke();

    // 3. Decorative Detail (Stars) 
    ctx.fillStyle = 'white';
    for (let i = 0; i < 400; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const r = Math.random() * 1.1;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    //buliding and ground
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(100, 150, 80, 150);
    ctx.fillRect(150, 220, 80, 80);
    ctx.fillRect(30, 160, 80, 140);
    ctx.fillRect(150, 220, 80, 80);

    ctx.fillRect(350, 220, 60, 80);
    
    ctx.fillRect(0, 270, 600, 30);
}
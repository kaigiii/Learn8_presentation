document.addEventListener("DOMContentLoaded", () => {
    // We extracted 26 images
    const totalImages = 26;
    const images = [];

    // Generate image paths (relative, since images are in ./assets/pdf_images/)
    for (let i = 1; i <= totalImages; i++) {
        const paddedNum = i.toString().padStart(3, '0');
        images.push(`./assets/pdf_images/page_${paddedNum}.png`);
    }

    // Distribute images among 3 columns (roughly average)
    // 26 = 9 + 9 + 8
    const col1Images = images.slice(0, 9);
    const col2Images = images.slice(9, 18);
    const col3Images = images.slice(18, 26);

    const createCards = (imgArray) => {
        return imgArray.map(src => {
            return `
                <div class="card">
                    <img src="${src}" alt="PDF Page Slide" loading="lazy">
                </div>
            `;
        }).join('');
    };

    const track1 = document.getElementById('track-1');
    const track2 = document.getElementById('track-2');
    const track3 = document.getElementById('track-3');

    // To make an infinite loop, we duplicate the content of each track.
    // CSS translates the track by +/- 50%, which aligns perfectly if there are two exactly identical halves.
    const content1 = createCards(col1Images);
    track1.innerHTML = content1 + content1;

    const content2 = createCards(col2Images);
    track2.innerHTML = content2 + content2;

    const content3 = createCards(col3Images);
    track3.innerHTML = content3 + content3;

    // Optional user interaction: pause animations on hover to allow reading
    const tracks = document.querySelectorAll('.track');

    document.querySelector('.gallery-container').addEventListener('mouseenter', () => {
        tracks.forEach(track => track.style.animationPlayState = 'paused');
    });

    document.querySelector('.gallery-container').addEventListener('mouseleave', () => {
        tracks.forEach(track => track.style.animationPlayState = 'running');
    });
});

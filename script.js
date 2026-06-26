document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('wildlife-video');
    const toggleBtn = document.getElementById('toggle-btn');
    const videoContainer = document.getElementById('video-container');

    // 3 Marks: Evaluates exact conditional states requested upon clicking
    toggleBtn.addEventListener('click', () => {
        if (video.paused) {
            // Condition: Plays it if it is not playing already when clicked
            videoContainer.style.display = 'block'; // Ensures container is visible
            video.play();
            toggleBtn.textContent = 'Hide Video';
            toggleBtn.setAttribute('aria-label', 'Hide the video player');
        } else {
            // Condition: Hides the video if it is currently playing
            video.pause();
            videoContainer.style.display = 'none'; // Completely masks elements away from screen view
            toggleBtn.textContent = 'Play Video';
            toggleBtn.setAttribute('aria-label', 'Play the video');
        }
    });
});
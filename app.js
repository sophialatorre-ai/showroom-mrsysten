document.addEventListener('DOMContentLoaded', function() {
  const startBtn = document.getElementById('start-sim');
  const videoContainer = document.getElementById('sim-video');
  const stepsDiv = document.getElementById('sim-steps');

  startBtn.addEventListener('click', function() {
    if (videoContainer.classList.contains('hidden')) {
      // Show video
      stepsDiv.classList.add('hidden');
      const iframe = document.createElement('iframe');
      iframe.width = '100%';
      iframe.height = '100%';
      iframe.src = 'https://www.youtube.com/embed/2X9KcEveM4I?autoplay=1&rel=0&modestbranding=1';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      videoContainer.innerHTML = '';
      videoContainer.appendChild(iframe);
      videoContainer.classList.remove('hidden');
      // Attempt to set playback speed after iframe loads (requires YouTube API; fallback to user control)
      iframe.addEventListener('load', function() {
        try {
          iframe.contentWindow.postMessage(JSON.stringify({
            event: 'command',
            func: 'setPlaybackRate',
            args: [0.5]
          }), '*');
        } catch (e) {
          console.warn('Unable to set playback speed automatically:', e);
        }
      });
    } else {
      // Hide video
      videoContainer.innerHTML = '';
      videoContainer.classList.add('hidden');
    }
  });
// Duplicate video insertion removed – toggle logic above handles display
});

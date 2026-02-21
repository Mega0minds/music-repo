(function () {
  var viewport = document.querySelector('.viewport');
  var mainContent = document.querySelector('.main-content');
  var quote = document.querySelector('.unveil-quote');
  var quote2 = document.querySelector('.unveil-quote-2');
  var quote3 = document.querySelector('.unveil-quote-3');
  var quote4 = document.querySelector('.unveil-quote-4');
  var quote5 = document.querySelector('.unveil-quote-5');
  var quote6 = document.querySelector('.unveil-quote-6');
  var quote7 = document.querySelector('.unveil-quote-7');
  var quote8 = document.querySelector('.unveil-quote-8');
  var titleReveal = document.querySelector('.title-reveal');

  function centerBlock(el) {
    if (!viewport || !mainContent || !el) return;
    var vh = viewport.offsetHeight;
    var y = (vh - el.offsetHeight) / 2 - el.offsetTop;
    mainContent.style.transform = 'translateY(' + y + 'px)';
  }

  function revealAndCenter(block, delay) {
    setTimeout(function () {
      centerBlock(block);
      block.classList.add('ready');
    }, delay);
  }

  function startQuoteAnimation() {
    if (quote) {
      centerBlock(quote);
      quote.classList.add('ready');
    }
    if (quote2) revealAndCenter(quote2, 5000);
    if (quote3) revealAndCenter(quote3, 9000);
    if (quote4) revealAndCenter(quote4, 13000);
    if (quote5) revealAndCenter(quote5, 17000);
    if (quote6) revealAndCenter(quote6, 21000);
    if (quote7) revealAndCenter(quote7, 25000);
    if (quote8) revealAndCenter(quote8, 29000);
    if (titleReveal) setTimeout(function () {
      document.body.classList.add('title-reveal-active');
      titleReveal.classList.add('ready');
      if (mainContent) mainContent.style.transform = '';
      var song = document.getElementById('song');
      if (song) song.play().catch(function () {});
    }, 33000);
  }

  var playBtn = document.getElementById('playBtn');
  var songEl = document.getElementById('song');
  var playIcon = playBtn && playBtn.querySelector('.play-icon');
  var pauseIcon = playBtn && playBtn.querySelector('.pause-icon');

  function updatePlayPauseIcon() {
    if (!playBtn || !songEl || !playIcon || !pauseIcon) return;
    if (songEl.paused) {
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
      playBtn.setAttribute('aria-label', 'Play All My Life');
    } else {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
      playBtn.setAttribute('aria-label', 'Pause All My Life');
    }
  }

  if (playBtn && songEl) {
    playBtn.addEventListener('click', function () {
      if (songEl.paused) {
        songEl.play().catch(function () {});
      } else {
        songEl.pause();
      }
    });
    if (songEl) {
      songEl.addEventListener('play', updatePlayPauseIcon);
      songEl.addEventListener('pause', updatePlayPauseIcon);
      songEl.addEventListener('ended', updatePlayPauseIcon);
    }
    updatePlayPauseIcon();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startQuoteAnimation);
  } else {
    startQuoteAnimation();
  }
})();

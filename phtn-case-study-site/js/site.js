// Click-to-play for the walkthrough videos (the cover keeps the deck's poster and label).
document.querySelectorAll('.ph').forEach(function (ph) {
  var cover = ph.querySelector('.cover'), video = ph.querySelector('video');
  if (!cover || !video) return;
  cover.addEventListener('click', function () {
    ph.classList.add('playing');
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
    video.focus();
  });
});

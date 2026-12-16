// Auto-playing carousel: images stack in one frame and crossfade,
// one every data-interval milliseconds (default 2000).
document.querySelectorAll('.autoplay').forEach(function (c) {
  var imgs = c.querySelectorAll('img');
  if (imgs.length < 2) return;
  var i = 0;
  setInterval(function () {
    imgs[i].classList.remove('is-active');
    i = (i + 1) % imgs.length;
    imgs[i].classList.add('is-active');
  }, Number(c.dataset.interval) || 2000);
});

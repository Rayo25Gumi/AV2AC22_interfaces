function playAll() {
  document.querySelectorAll("audio").forEach(audio => {
    audio.play();
  });
}

function pauseAll() {
  document.querySelectorAll("audio").forEach(audio => {
    audio.pause();
  });
}
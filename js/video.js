// Video control code written with help from Codex for SI 539.
var video;

window.addEventListener("load", function () {
  video = document.querySelector("#player1");
  video.autoplay = false;
  video.loop = false;

  var volume = document.querySelector("#volume");
  var slider = document.querySelector("#slider");
  var muteButton = document.querySelector("#mute");

  document.querySelector("#play").addEventListener("click", function () {
    video.play();
    volume.textContent = video.volume * 100 + "%";
  });

  document.querySelector("#pause").addEventListener("click", function () {
    video.pause();
  });

  document.querySelector("#slower").addEventListener("click", function () {
    video.playbackRate = video.playbackRate * 0.9;
    console.log("Current speed: " + video.playbackRate);
  });

  document.querySelector("#faster").addEventListener("click", function () {
    video.playbackRate = video.playbackRate / 0.9;
    console.log("Current speed: " + video.playbackRate);
  });

  document.querySelector("#skip").addEventListener("click", function () {
    if (video.currentTime + 10 >= video.duration) {
      video.currentTime = 0;
    } else {
      video.currentTime = video.currentTime + 10;
    }
    console.log("Current location: " + video.currentTime);
  });

  muteButton.addEventListener("click", function () {
    if (video.muted) {
      video.muted = false;
      muteButton.textContent = "Mute";
    } else {
      video.muted = true;
      muteButton.textContent = "Unmute";
    }
  });

  slider.addEventListener("input", function () {
    video.volume = slider.value / 100;
    volume.textContent = slider.value + "%";
  });

  document.querySelector("#vintage").addEventListener("click", function () {
    video.classList.add("oldSchool");
  });

  document.querySelector("#orig").addEventListener("click", function () {
    video.classList.remove("oldSchool");
  });
});

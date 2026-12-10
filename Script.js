
const pickVideo = document.getElementById("pickVideo");
const videoInput = document.getElementById("videoInput");

const homeScreen = document.getElementById("homeScreen");
const editorScreen = document.getElementById("editorScreen");
const exportScreen = document.getElementById("exportScreen");

const videoPreview = document.getElementById("videoPreview");
const backButton = document.getElementById("backButton");
const exportBackButton = document.getElementById("exportBackButton");

const backgroundButtons = document.querySelectorAll(".bg-button");
const continueButton = document.getElementById("continueButton");
const makeHDButton = document.getElementById("makeHDButton");

const videoCaption = document.getElementById("videoCaption");

let selectedVideoURL = null;
let selectedBackground = "blur";

// PICK VIDEO
pickVideo.addEventListener("click", function () {
  videoInput.click();
});

// SELECT VIDEO
videoInput.addEventListener("change", function () {
  const selectedVideo = videoInput.files[0];

  if (!selectedVideo) return;

  if (selectedVideoURL) {
    URL.revokeObjectURL(selectedVideoURL);
  }

  selectedVideoURL = URL.createObjectURL(selectedVideo);
  videoPreview.src = selectedVideoURL;

  homeScreen.hidden = true;
  exportScreen.hidden = true;
  editorScreen.hidden = false;

  videoPreview.load();
});

// BACK TO HOME
backButton.addEventListener("click", function () {
  videoPreview.pause();

  editorScreen.hidden = true;
  homeScreen.hidden = false;
});

// BACKGROUND OPTIONS
backgroundButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    backgroundButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");

    selectedBackground = button.dataset.bg;

    const container = document.querySelector(".video-container");

    if (selectedBackground === "blur") {
      container.style.background = "#261738";
    }

    if (selectedBackground === "black") {
      container.style.background = "#000000";
    }

    if (selectedBackground === "white") {
      container.style.background = "#FFFFFF";
    }

  });
});

// CONTINUE TO EXPORT SCREEN
continueButton.addEventListener("click", function () {

  if (!videoCaption.value.trim()) {
    videoCaption.focus();
    videoCaption.setCustomValidity("Please write your caption first.");
    videoCaption.reportValidity();
    videoCaption.setCustomValidity("");
    return;
  }

  videoPreview.pause();

  editorScreen.hidden = true;
  exportScreen.hidden = false;

});

// BACK TO EDITOR
exportBackButton.addEventListener("click", function () {
  exportScreen.hidden = true;
  editorScreen.hidden = false;
});

// MAKE HD
makeHDButton.addEventListener("click", function () {
  alert(
    "The video processing engine is not connected yet. We will integrate it before enabling HD export."
  );
});


const message = document.getElementById("message");
const userNote = document.getElementById("user-note");
const moodImage = document.getElementById("mood-image");

// These will be reassigned in if/else for the UI
let output = "";
let imgAlt = "";
let imgSrc = "";

let form = document.querySelector("form");
form.addEventListener("submit", onFormSubmit);

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject);

  const mood = dataObject.mood;
  const note = dataObject.note;

  if (mood === "happy") {
    output = "Yay! Keep shining! 😊";
    imgAlt = "Happy face emoji";
    imgSrc = "https://cdn-icons-png.flaticon.com/512/742/742751.png";
  } else if (mood === "sad") {
    output = "It's okay to feel sad. Sending hugs 💙";
    imgAlt = "Sad face emoji";
    imgSrc = "https://cdn-icons-png.flaticon.com/512/742/742752.png";
  } else if (mood === "calm") {
    output = "Breathe into the calmness 🧘";
    imgAlt = "Calm face emoji";
    imgSrc = "https://cdn-icons-png.flaticon.com/512/5786/5786952.png";
  } else {
    output = "Whoops! Try again!";
    imgSrc = "";
    imgAlt = "";
  }

  message.textContent = output;
  console.log(output);

  userNote.textContent = `You said: "${note}"`;
  console.log(userNote);

  moodImage.src = imgSrc;
  console.log(imgSrc);

  moodImage.alt = imgAlt;
}
const resetBtn = document.getElementById("resetBtn");
resetBtn.addEventListener("click", resetForm);

function resetForm() {
  form.reset();
}

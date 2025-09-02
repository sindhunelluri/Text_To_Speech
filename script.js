const textArea = document.getElementById("text");
const voiceSelect = document.getElementById("voiceSelect");
const speakBtn = document.getElementById("speakBtn");
const stopBtn = document.getElementById("stopBtn");

let synth = window.speechSynthesis;
let voices = [];

function populateVoices() {
  voices = synth.getVoices();
  voiceSelect.innerHTML = voices
    .map(
      (voice) =>
        `<option value="${voice.name}">${voice.name} (${voice.lang})</option>`
    )
    .join("");
}

// Load voices asynchronously
synth.onvoiceschanged = populateVoices;

// Speak function
function speak() {
  if (textArea.value.trim() === "") {
    alert("Please enter some text to convert!");
    return;
  }

  let utterThis = new SpeechSynthesisUtterance(textArea.value);

  const selectedVoice = voices.find(
    (voice) => voice.name === voiceSelect.value
  );
  if (selectedVoice) utterThis.voice = selectedVoice;

  utterThis.rate = 1;
  utterThis.pitch = 1;
  utterThis.volume = 1;

  synth.speak(utterThis);
}

// Stop speech
function stopSpeech() {
  synth.cancel();
}

speakBtn.addEventListener("click", speak);
stopBtn.addEventListener("click", stopSpeech);

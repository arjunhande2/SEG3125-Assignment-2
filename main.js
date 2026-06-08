const stepText = document.getElementById("stepText");
const stepButtons = document.querySelectorAll(".step-btn");

const steps = {
  1: "The dentist checks the tooth and may take an X-ray to see the infection.",
  2: "The inside of the tooth is cleaned carefully so the infected tissue is removed.",
  3: "The tooth is sealed. A crown might be suggested if the tooth needs more support."
};

stepButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    stepButtons.forEach(function(btn) { btn.classList.remove("active"); });
    button.classList.add("active");
    stepText.textContent = steps[button.dataset.step];
  });
});

const costSelect = document.getElementById("costSelect");
const costText = document.getElementById("costText");

costSelect.addEventListener("change", function() {
  if (costSelect.value === "front") {
    costText.textContent = "Estimated range: $700-$900";
  } else if (costSelect.value === "premolar") {
    costText.textContent = "Estimated range: $850-$1050";
  } else {
    costText.textContent = "Estimated range: $1000-$1200";
  }
});

const form = document.getElementById("bookingForm");
const message = document.getElementById("bookingMessage");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  message.textContent = "Thanks " + name + ". Your " + service + " request was saved for " + date + " at " + time + ".";
});

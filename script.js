const form = document.querySelector("#surveyForm");
const resultDiv = document.querySelector("#result");
const emailInput = document.querySelector("#email");
const nameInput = document.querySelector("#name");
const clearButton = document.querySelector("#clearButton");

// Real-time email validation
emailInput.addEventListener("input", function (event) {
  const email = event.target.value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    emailInput.setCustomValidity("Please enter a valid email address.");
  } else {
    emailInput.setCustomValidity("");
  }
  emailInput.reportValidity();
});

// Real-time name validation
nameInput.addEventListener("input", function (event) {
  const name = event.target.value;
  if (name.trim() === "") {
    nameInput.setCustomValidity("Name cannot be empty.");
  } else {
    nameInput.setCustomValidity("");
  }
  nameInput.reportValidity();
});

// Handle form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(form);
  const data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });

  // Alert with submitted data
  alert("Thanks for your feedback!\n\n" + JSON.stringify(data, null, 2));

  // Display data on page
  resultDiv.innerHTML = `<h3>Submitted Data:</h3><pre>${JSON.stringify(
    data,
    null,
    2
  )}</pre>`;

  form.reset();
});

// Clear button functionality
clearButton.addEventListener("click", function () {
  form.reset();
  resultDiv.innerHTML = "";
});

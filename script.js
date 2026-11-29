// ---------- 1. Read More / Read Less button (interactive feature) ----------
var toggleBtn = document.getElementById("toggle-btn");
var moreInfo = document.getElementById("more-info");

toggleBtn.addEventListener("click", function () {
  if (moreInfo.classList.contains("hidden")) {
    moreInfo.classList.remove("hidden");   // show the text
    toggleBtn.textContent = "Read Less";
  } else {
    moreInfo.classList.add("hidden");      // hide the text
    toggleBtn.textContent = "Read More";
  }
});

// ---------- 2. Contact form validation ----------
var form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page from reloading

  // get the values typed by the user
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  // get the places where error messages will be shown
  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var messageError = document.getElementById("message-error");
  var successMsg = document.getElementById("success-msg");

  // clear old messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMsg.textContent = "";

  var isValid = true;

  // check name
  if (name === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }

  // check email (must contain @ and a dot after it)
  var atPosition = email.indexOf("@");
  var dotPosition = email.lastIndexOf(".");
  if (email === "") {
    emailError.textContent = "Please enter your email.";
    isValid = false;
  } else if (atPosition < 1 || dotPosition < atPosition + 2 || dotPosition === email.length - 1) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  // check message (at least 10 characters)
  if (message === "") {
    messageError.textContent = "Please enter a message.";
    isValid = false;
  } else if (message.length < 10) {
    messageError.textContent = "Message must be at least 10 characters.";
    isValid = false;
  }

  // if everything is correct, show confirmation and clear the form
  if (isValid) {
    successMsg.textContent = "Thank you, " + name + "! Your message has been submitted successfully.";
    form.reset();
  }
});

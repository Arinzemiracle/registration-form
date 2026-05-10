const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const age = document.getElementById("age").value;

  // Full Name Validation
  if (fullName.split(" ").length < 2) {
    alert("Full name must contain at least 2 words.");
    return;
  }

  // Email Validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    alert("Enter a valid email address.");
    return;
  }

  // Password Validation
  const passwordPattern =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

  if (!passwordPattern.test(password)) {
    alert(
      "Password must contain at least 8 characters, one uppercase letter, one number, and one special character."
    );
    return;
  }

  // Confirm Password
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  // Age Validation
  if (age < 18) {
    alert("You must be 18 or older.");
    return;
  }

  // Success
  alert("Registration successful!");
});
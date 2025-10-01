
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let mobile = document.getElementById("mobile").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Username validation
  if (username.length < 6) {
    alert("Username must contain at least 6 characters");
    return;
  }

  // Email validation (starts with lowercase and ends with @gmail.com)
  let emailPattern = /^[a-z][a-z0-9._]*@gmail\.com$/;
  if (!emailPattern.test(email)) {
    alert("Email must start with a lowercase letter and contain @gmail.com");
    return;
  }

  // Mobile number validation (10 digits only)
  let mobilePattern = /^[0-9]{10}$/;
  if (!mobilePattern.test(mobile)) {
    alert("Mobile number must be 10 digits");
    return;
  }

  // Password match validation
  if (password === "" || confirmPassword === "") {
    alert("Password fields cannot be empty");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  // Success
  alert("Registered Successfully ✅");
  document.getElementById("registerForm").reset();
});

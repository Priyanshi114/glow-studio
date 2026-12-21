// Select the appointment form
const appointmentForm = document.getElementById("appointmentForm");

// Listen for form submission
appointmentForm.addEventListener("submit", function (event) {
  // Prevent page refresh
  event.preventDefault();

  // Get customer details
  const name = document.getElementById("customerName").value;
  const email = document.getElementById("customerEmail").value;
  const phone = document.getElementById("customerPhone").value;
  const message = document.getElementById("customerMessage").value;

  // Display confirmation
  alert(
    "Thank you, " +
      name +
      "!\n\n" +
      "Your appointment request has been received.\n" +
      "We will contact you soon.",
  );

  // Clear form
  appointmentForm.reset();
});

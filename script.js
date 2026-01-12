document.addEventListener("DOMContentLoaded", function () {
  const rsvpForm = document.getElementById("rsvpForm");
  const rsvpMessage = document.getElementById("rsvpMessage");
  const attendYes = document.getElementById("attend-yes");
  const attendNo = document.getElementById("attend-no");
  const nameInput = document.getElementById("name");

  // Function to show message
  function showMessage(type) {
    if (type === "yes") {
      rsvpMessage.innerHTML =
        '<h3 style="color: #2e7d32; margin-bottom: 10px;">Thank you!</h3><p>We can\'t wait to celebrate with you!</p>';
      rsvpMessage.style.backgroundColor = "#e8f5e9";
      rsvpMessage.style.borderLeft = "4px solid #2e7d32";
    } else if (type === "no") {
      rsvpMessage.innerHTML =
        "<h3 style=\"color: #c62828; margin-bottom: 10px;\">Thank you for letting us know</h3><p>We're sorry you'll miss our special day. Stay safe!</p>";
      rsvpMessage.style.backgroundColor = "#ffebee";
      rsvpMessage.style.borderLeft = "4px solid #c62828";
    }
    rsvpMessage.style.display = "block";

    rsvpMessage.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(function () {
      rsvpMessage.style.display = "none";
    }, 8000);
  }

  // Handle form submission
  rsvpForm.addEventListener("submit", function (e) {
    if (attendYes.checked) {
      showMessage("yes");
    } else if (attendNo.checked) {
      showMessage("no");
    }
  });
});

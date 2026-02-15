// Lost Item Form
const lostForm = document.getElementById("lostForm");
if (lostForm) {
  lostForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Lost Item Submitted Successfully!");
    lostForm.reset();
  });
}

// Complaint Form
const complaintForm = document.getElementById("complaintForm");
if (complaintForm) {
  complaintForm.addEventListener("submit", function (e) {
    e.preventDefault();
     alert("Complaint Submitted Successfully!");
    complaintForm.reset();
  });
}


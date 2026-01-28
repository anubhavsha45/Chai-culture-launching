const form = document.getElementById("emailForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! We'll notify you when we launch.");
  form.reset();
});

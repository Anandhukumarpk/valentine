document.getElementById("loveForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let q1 = document.querySelector('input[name="q1"]:checked');
  let q2 = document.querySelector('input[name="q2"]:checked');
  let q3 = document.querySelector('input[name="q3"]:checked');

  if (!q1 || !q2 || !q3) {
    alert("Please select all the options ❤️");
    return;
  }

  // Show loader
  document.getElementById("loader").classList.remove("d-none");

  // Delay then redirect
  setTimeout(() => {
    window.location.href = "page.html";
  }, 2000); // 2 seconds love loading 💘
});

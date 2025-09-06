document.getElementById("navbarBtn").onclick = () => {
  window.location.href = "https://github.com/fatalieff";
};
document.getElementById("endBtn").onclick = () => {
  window.location.href = "https://github.com/fatalieff";
};
let links = document.querySelectorAll("#navbar-link");

links.forEach((link) => {
  link.href = "https://github.com/fatalieff";
  link.target = "_blank";
});

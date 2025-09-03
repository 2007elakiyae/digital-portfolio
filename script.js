<script>
function showAlert() {
alert("Thanks for clicking! This portfolio is powered by JavaScript.");
}


document.getElementById("contactForm").addEventListener("submit", function(e) {
e.preventDefault();
const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const message = document.getElementById("message").value;
document.getElementById("response").innerText = `Thank you, ${name}! Your message has been received.`;
this.reset();
});
</script>
</body>
</html>
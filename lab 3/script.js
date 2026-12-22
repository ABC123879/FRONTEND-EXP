// Local form demonstration only; no information is sent to a server.
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Form submitted successfully (local demo).');
  });
}

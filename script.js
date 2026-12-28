// Open/closed status uses the shop's time zone, not the visitor's.
function update() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Kentucky/Louisville" }));
  const mins = now.getHours() * 60 + now.getMinutes();
  const row = document.querySelector(`#week tr[data-d="${now.getDay()}"]`);
  document.querySelectorAll("#week tr").forEach(r => r.classList.toggle("today", r === row));
  const open = +row.dataset.o, close = +row.dataset.c;
  const times = row.cells[1].textContent.split(" – ");
  document.getElementById("status").textContent =
    mins >= open && mins < close ? `Open now until ${times[1]}`
    : mins < open ? `Closed now. Opens today at ${times[0]}`
    : "Closed for today";
  document.getElementById("year").textContent = now.getFullYear();
}
update();
setInterval(update, 60000);

document.querySelectorAll(".btn-add").forEach((btn) => {
  btn.onclick = () => alert("Produto: " + btn.dataset.id);
});

document.querySelector("#submit-btn").addEventListener("click", uploadForm);

function uploadForm() {
  document.querySelector("#summary-name").textContent =
    document.querySelector("#name").value;

  document.querySelector("#summary-lastname").textContent =
    document.querySelector("#lastname").value;

  document.querySelector("#summary-adress").textContent =
    document.querySelector("#adress").value;

  document.querySelector("#summary-number").textContent =
    document.querySelector("#number").value;

  document.querySelector("#summary-personer").textContent =
    document.querySelector("#personer").value;

  document.querySelector("#summary-prioritet").textContent =
    document.querySelector("#prioritet").value;

  document.querySelector("#summary-mad").textContent =
    document.querySelector("#mad").value;

  document.querySelector("#summary-såret").textContent =
    document.querySelector("#såret").value;

  document.querySelector("#summary-varm").textContent =
    document.querySelector("#varm").value;
}

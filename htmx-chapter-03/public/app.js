const traditionalInput = document.getElementById("traditionalSearchInput");
const traditionalButton = document.getElementById("traditionalSearchButton");
const traditionalResults = document.getElementById("traditionalResults");

async function runTraditionalSearch() {
  const value = traditionalInput.value.trim();

  const response = await fetch(`/search?q=${encodeURIComponent(value)}`);
  const html = await response.text();
  traditionalResults.innerHTML = html;
}

traditionalButton.addEventListener("click", runTraditionalSearch);

traditionalInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    runTraditionalSearch();
  }
});

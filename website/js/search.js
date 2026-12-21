// The search box shared by the home and kits pages: filters as you type and keeps ?q= in the URL,
// so a search can be bookmarked or shared. Expects #search-form and #search-input on the page.

/** render(query, setQuery) is called at start and on every change. */
export function bindSearch(render) {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");

  function setQuery(q) {
    input.value = q;
    update();
    input.focus();
  }

  function update() {
    const q = input.value;
    const url = new URL(location.href);
    if (q.trim()) url.searchParams.set("q", q);
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);
    render(q, setQuery);
  }

  form.addEventListener("submit", (e) => e.preventDefault());
  input.addEventListener("input", update);
  input.value = new URLSearchParams(location.search).get("q") || "";
  render(input.value, setQuery);
}

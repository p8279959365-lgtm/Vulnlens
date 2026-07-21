// ==========================================
// FILTERS
// ==========================================
const bookmarkFilter = document.getElementById("bookmarkFilter");
const cvssFilter = document.getElementById("cvssFilter");
const epssFilter = document.getElementById("epssFilter");
const attackVectorFilter = document.getElementById("attackVectorFilter");
const searchInput = document.getElementById("searchInput");
const severityFilter = document.getElementById("severityFilter");
const kevFilter = document.getElementById("kevFilter");
const sortFilter = document.getElementById("sortFilter");


function applyFilters() {
  let filtered = [...allVulnerabilities];

  // Search
  const search = searchInput.value.toLowerCase();

  filtered = filtered.filter(
    (v) =>
      v.cve.toLowerCase().includes(search) ||
      v.status.toLowerCase().includes(search),
  );

  // Severity
  if (severityFilter.value !== "all") {
    filtered = filtered.filter((v) => v.severity === severityFilter.value);
  }
  // CVSS Threshold
  if (cvssFilter.value !== "all") {
    filtered = filtered.filter(
      (v) => Number(v.cvss) >= Number(cvssFilter.value),
    );
  }

  // KEV
  if (kevFilter.value === "yes") {
    filtered = filtered.filter((v) => v.kev);
  }

  if (kevFilter.value === "no") {
    filtered = filtered.filter((v) => !v.kev);
  }
  // EPSS Threshold
  if (epssFilter.value !== "all") {
    filtered = filtered.filter(
      (v) => Number(v.epss) >= Number(epssFilter.value),
    );
  }
  // Attack Vector
  if (attackVectorFilter.value !== "all") {
    filtered = filtered.filter(
      (v) => v.attackVector === attackVectorFilter.value,
    );
  }
  // Bookmark Filter
  if (bookmarkFilter.value === "saved") {
    filtered = filtered.filter((v) => isBookmarked(v.cve));
  }
  // Sorting
  switch (sortFilter.value) {
    case "risk":
      filtered.sort((a, b) => b.risk - a.risk);
      break;

    case "cvss":
      filtered.sort((a, b) => b.cvss - a.cvss);
      break;

    case "epss":
      filtered.sort((a, b) => b.epss - a.epss);
      break;

    case "name":
      filtered.sort((a, b) => a.cve.localeCompare(b.cve));
      break;
  }

  currentPage = 1;
  createTable(filtered);
}

searchInput.addEventListener("input", applyFilters);
severityFilter.addEventListener("change", applyFilters);
kevFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);
cvssFilter.addEventListener("change", applyFilters);
epssFilter.addEventListener("change", applyFilters);
attackVectorFilter.addEventListener("change", applyFilters);
bookmarkFilter.addEventListener("change", applyFilters);

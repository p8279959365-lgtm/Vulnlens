// ==========================================
// TABLE
// ==========================================
const rowsPerPage = 10;

let currentPage = 1;
const tableBody = document.getElementById("tableBody");

function createTable(data) {
  currentVulnerabilities = [...data];

  tableBody.innerHTML = "";

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;

  const pageData = currentVulnerabilities.slice(start, end);

  pageData.forEach((v, index) => {
    const actualIndex = start + index;

    tableBody.innerHTML += `

        <tr>

            <td>${actualIndex + 1}</td>
            <td>

    <input
        type="checkbox"
        class="compare-checkbox"
        value="${v.cve}"
        onchange="toggleCompare('${v.cve}')">

</td>

            <td>${v.cve}</td>

            <td>
                <span class="cvss-badge">
                    ${v.cvss}
                </span>
            </td>

           <td>

    <div class="progress">
        <div
            class="progress-fill"
            style="width:${parseFloat(v.epss) * 100}%;">
        </div>
    </div>

    <span class="epss-text">
        ${v.epss}
    </span>

</td>

            <td>

                <span class="${v.kev ? "kev-yes" : "kev-no"}">

                    ${v.kev ? "YES" : "NO"}

                </span>

            </td>

            <td>

                <span class="risk-score">

                    ${v.risk}

                </span>

            </td>

            <td>

                ${v.status}

            </td>

           <td>

    <button
        class="bookmark-btn"
        onclick="toggleBookmark('${v.cve}')">

       ${
         isBookmarked(v.cve)
           ? '<i class="fa-solid fa-bookmark"></i>'
           : '<i class="fa-regular fa-bookmark"></i>'
       }

    </button>

</td>

<td>

    <button
        class="view-btn"
        onclick="openDrawer(${actualIndex})">

        View

    </button>

</td>
        </tr>

        `;
  });

  

  updatePagination();
}
function updatePagination() {
  const totalPages = Math.ceil(currentVulnerabilities.length / rowsPerPage);

  document.getElementById("pageInfo").textContent =
    `Page ${currentPage} of ${totalPages}`;

  document.getElementById("prevPage").disabled = currentPage === 1;

  document.getElementById("nextPage").disabled = currentPage === totalPages;
}
function exportCSV() {
  if (!currentVulnerabilities || currentVulnerabilities.length === 0) {
    alert("No vulnerability data available.");
    return;
  }

  const headers = ["CVE ID", "CVSS", "EPSS (%)", "KEV", "Risk", "Status"];

  const rows = currentVulnerabilities.map((v) => [
    v.cve,
    v.cvss,
    v.epss,
    v.kev ? "YES" : "NO",
    v.risk,
    v.status,
  ]);

  let csv = headers.join(",") + "\n";

  rows.forEach((row) => {
    csv += row.join(",") + "\n";
  });

  const blob = new Blob([csv], { type: "text/csv" });

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;

  a.download = "vulnerability_report.csv";

  a.click();

  window.URL.revokeObjectURL(url);
}
document.getElementById("prevPage").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;

    createTable(currentVulnerabilities);
  }
});

document.getElementById("nextPage").addEventListener("click", () => {
  const totalPages = Math.ceil(currentVulnerabilities.length / rowsPerPage);

  if (currentPage < totalPages) {
    currentPage++;

    createTable(currentVulnerabilities);
  }
});
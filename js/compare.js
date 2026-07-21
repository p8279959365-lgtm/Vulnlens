// ==========================================
// COMPARE
// ==========================================

let compareList = [];

function toggleCompare(cve) {
  if (compareList.includes(cve)) {
    compareList = compareList.filter((item) => item !== cve);
  } else {
    if (compareList.length >= 2) {
      alert("You can compare only two vulnerabilities.");

      createTable(currentVulnerabilities);

      return;
    }

    compareList.push(cve);
  }
}

document.getElementById("compareBtn").addEventListener("click", openComparison);

document.getElementById("closeCompare").addEventListener("click", () => {
  document.getElementById("compareModal").style.display = "none";
});
function openComparison() {
  if (compareList.length !== 2) {
    alert("Please select exactly two vulnerabilities.");

    return;
  }

  const first = currentVulnerabilities.find((v) => v.cve === compareList[0]);

  const second = currentVulnerabilities.find((v) => v.cve === compareList[1]);

  if (!first || !second) return;

  const comparison = `
        <table class="comparison-table">

            <tr>
                <th>Property</th>
                <th>${first.cve}</th>
                <th>${second.cve}</th>
            </tr>

            <tr>
                <td>CVSS</td>
                <td>${first.cvss}</td>
                <td>${second.cvss}</td>
            </tr>

            <tr>
                <td>EPSS</td>
                <td>${first.epss}%</td>
                <td>${second.epss}%</td>
            </tr>

            <tr>
                <td>Risk Score</td>
                <td>${first.risk}</td>
                <td>${second.risk}</td>
            </tr>

            <tr>
                <td>KEV</td>
                <td>${first.kev ? "YES" : "NO"}</td>
                <td>${second.kev ? "YES" : "NO"}</td>
            </tr>

            <tr>
                <td>Attack Vector</td>
                <td>${first.attackVector}</td>
                <td>${second.attackVector}</td>
            </tr>

            <tr>
                <td>Attack Complexity</td>
                <td>${first.attackComplexity}</td>
                <td>${second.attackComplexity}</td>
            </tr>

            <tr>
                <td>Published</td>
                <td>${first.published.split("T")[0]}</td>
                <td>${second.published.split("T")[0]}</td>
            </tr>

        </table>
    `;

  document.getElementById("comparisonTable").innerHTML = comparison;

  document.getElementById("compareModal").style.display = "block";
}
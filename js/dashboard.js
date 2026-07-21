// ==========================================
// DASHBOARD KPI CARDS
// ==========================================
scatterChart.data.datasets[0].data = scatterData;
console.table(vulnerabilities);
function updateDashboard(vulnerabilities) {
  console.log("Dashboard length:", vulnerabilities.length);
  console.table(vulnerabilities);
  // Total CVEs
  document.getElementById("totalCVEs").textContent = vulnerabilities.length;

const critical = vulnerabilities.filter(
  (v) => v.severity && v.severity.toLowerCase() === "critical",
).length;

  document.getElementById("criticalCVEs").textContent = critical;

  // Known Exploited
  const kev = vulnerabilities.filter((v) => v.kev).length;

  document.getElementById("kevCount").textContent = kev;

  // Average EPSS
  let totalEPSS = 0;

  vulnerabilities.forEach((v) => {
    totalEPSS += parseFloat(v.epss);
  });

  const average = vulnerabilities.length
    ? (totalEPSS / vulnerabilities.length).toFixed(2)
    : "0.00";

  document.getElementById("avgEPSS").textContent = average + "%";
}

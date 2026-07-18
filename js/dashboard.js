// ==========================================
// DASHBOARD KPI CARDS
// ==========================================

function updateDashboard(vulnerabilities) {
  // Total CVEs
  document.getElementById("totalCVEs").textContent = vulnerabilities.length;

  // Critical CVEs
  const critical = vulnerabilities.filter(
    (v) => v.severity === "critical",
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

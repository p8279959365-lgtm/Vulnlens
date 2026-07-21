// ==========================================
// AI PATCH ADVISOR
// ==========================================

// Stores selected CVEs
let selectedCVEs = [];

// ==========================================
// Checkbox Selection
// ==========================================

function toggleCompare(cve) {
  if (selectedCVEs.includes(cve)) {
    selectedCVEs = selectedCVEs.filter((item) => item !== cve);
  } else {
    selectedCVEs.push(cve);
  }
}

// ==========================================
// Event Listeners
// ==========================================

document
  .getElementById("analyzeBtn")
  .addEventListener("click", analyzePriority);

document.getElementById("closeAnalysis").addEventListener("click", () => {
  document.getElementById("analysisModal").style.display = "none";
});

// ==========================================
// Priority Score Calculation
// ==========================================

function calculatePriorityScore(v) {
  let score = 0;

  // CVSS (0-40)
  score += Number(v.cvss) * 4;

  // EPSS (0-40)
  score += Number(v.epss) * 0.4;

  // KEV Bonus
  if (v.kev) score += 25;

  // Attack Vector
  if (v.attackVector === "NETWORK") score += 10;
  else if (v.attackVector === "LOCAL") score += 4;

  // Attack Complexity
  if (v.attackComplexity === "LOW") score += 8;

  // User Interaction
  if (v.userInteraction === "NONE") score += 7;

  return Math.min(Math.round(score), 100);
}

// ==========================================
// Recommendation Generator
// ==========================================

function recommendation(score) {
  if (score >= 90) return "PATCH IMMEDIATELY";

  if (score >= 75) return "PATCH WITHIN 24 HOURS";

  if (score >= 60) return "HIGH PRIORITY";

  if (score >= 40) return "SCHEDULE PATCH";

  return "MONITOR";
}

// ==========================================
// Confidence
// ==========================================

function confidence(score) {
  if (score >= 90) return 98;

  if (score >= 75) return 95;

  if (score >= 60) return 90;

  if (score >= 40) return 82;

  return 75;
}

// ==========================================
// Estimated Risk Reduction
// ==========================================

function riskReduction(score) {
  return Math.round(score * 0.42);
}

// ==========================================
// AI Reason Generator
// ==========================================

function generateReasons(v) {
  let reasons = [];

  if (v.cvss >= 9) reasons.push("Critical CVSS score.");
  else if (v.cvss >= 7) reasons.push("High severity vulnerability.");

  if (v.epss >= 50) reasons.push("High probability of exploitation.");
  else if (v.epss >= 10) reasons.push("Moderate probability of exploitation.");

  if (v.kev) reasons.push("Listed in CISA Known Exploited Vulnerabilities.");

  if (v.attackVector === "NETWORK")
    reasons.push("Remotely exploitable over the network.");

  if (v.attackComplexity === "LOW")
    reasons.push("Requires low attacker effort.");

  if (v.userInteraction === "NONE")
    reasons.push("No user interaction required.");

  return reasons;
}
// ==========================================
// AI PATCH ADVISOR
// ==========================================

function analyzePriority() {
  // Check whether at least one CVE is selected
  if (selectedCVEs.length === 0) {
    alert("Select at least one vulnerability.");

    return;
  }

  // Get selected vulnerabilities
  let selected = currentVulnerabilities.filter((v) =>
    selectedCVEs.includes(v.cve),
  );

  // Calculate AI metrics
  selected.forEach((v) => {
    v.priorityScore = calculatePriorityScore(v);

    v.recommendation = recommendation(v.priorityScore);

    v.confidence = confidence(v.priorityScore);

    v.riskReduction = riskReduction(v.priorityScore);

    v.reasons = generateReasons(v);
  });

  // Sort by priority score
  selected.sort((a, b) => b.priorityScore - a.priorityScore);

  // Highest priority vulnerability
  const top = selected[0];

  // ==========================================
  // Executive Summary Values
  // ==========================================

  const criticalCount = selected.filter((v) => v.cvss >= 9).length;

  const kevCount = selected.filter((v) => v.kev).length;

  const avgScore = Math.round(
    selected.reduce(
      (sum, v) => sum + v.priorityScore,

      0,
    ) / selected.length,
  );

  const totalRiskReduction = Math.min(
    100,

    selected.reduce(
      (sum, v) => sum + v.riskReduction,

      0,
    ),
  );

  let patchWindow = "Within 7 Days";

  if (avgScore >= 90) patchWindow = "Immediately";
  else if (avgScore >= 75) patchWindow = "Within 24 Hours";
  else if (avgScore >= 60) patchWindow = "Within 72 Hours";

  // HTML starts here
  let html = "";

  // ==========================================
  // Header
  // ==========================================

  html += `

<div class="advisor-header">

    <div>

        <h2>

            <i class="fa-solid fa-brain"></i>

            AI Patch Advisor

        </h2>

        <p>

            Intelligent Vulnerability Prioritization

        </p>

    </div>

    <div class="confidence-box">

        <span>Confidence</span>

        <h2>${top.confidence}%</h2>

    </div>

</div>

`;

  // ==========================================
  // Executive Summary
  // ==========================================

  html += `

<div class="summary-card">

<h2>

<i class="fa-solid fa-chart-line"></i>

Executive Summary

</h2>

<div class="summary-grid">

<div class="summary-item">

<h3>${selected.length}</h3>

<span>Selected CVEs</span>

</div>

<div class="summary-item">

<h3>${criticalCount}</h3>

<span>Critical</span>

</div>

<div class="summary-item">

<h3>${kevCount}</h3>

<span>KEV Listed</span>

</div>

<div class="summary-item">

<h3>${avgScore}</h3>

<span>Average Score</span>

</div>

<div class="summary-item">

<h3>${totalRiskReduction}%</h3>

<span>Risk Reduction</span>

</div>

<div class="summary-item">

<h3>${patchWindow}</h3>

<span>Patch Window</span>

</div>

</div>

</div>

`; // ==========================================
  // Hero Section
  // ==========================================

  html += `

<div class="advisor-grid">

    <div class="hero-card">

        <div class="hero-left">

            <span class="recommend-badge">

                PATCH FIRST

            </span>

            <h2>${top.cve}</h2>

            <p>${top.recommendation}</p>

        </div>

        <div class="hero-right">

            <div class="score-circle">

                ${top.priorityScore}

            </div>

            <small>Priority Score</small>

        </div>

    </div>

    <div class="patch-order-card">

        <h3>Recommended Patch Order</h3>

`;

  // ==========================================
  // Patch Order
  // ==========================================

  selected.forEach((v, index) => {
    html += `

<div class="patch-item">

    <span>

        ${index + 1}. ${v.cve}

    </span>

    <span class="patch-score">

        ${v.priorityScore}

    </span>

</div>

`;
  });

  html += `

    </div>

</div>

`;

  // ==========================================
  // Why Patch First
  // ==========================================

  html += `

<div class="reason-section">

    <h3>

        Why Patch This First?

    </h3>

    <div class="reason-tags">

`;

  if (top.cvss >= 9)
    html += `<span class="reason-tag critical">Critical CVSS</span>`;

  if (top.epss >= 50) html += `<span class="reason-tag epss">High EPSS</span>`;

  if (top.kev) html += `<span class="reason-tag kev">KEV Listed</span>`;

  if (top.attackVector === "NETWORK")
    html += `<span class="reason-tag network">Network Attack</span>`;

  if (top.attackComplexity === "LOW")
    html += `<span class="reason-tag low">Low Complexity</span>`;

  if (top.userInteraction === "NONE")
    html += `<span class="reason-tag ui">No User Interaction</span>`;

  html += `

    </div>

</div>

`;

  // ==========================================
  // Recommended Action
  // ==========================================

  html += `

<div class="best-choice">

    <h3>

        🏆 Recommended Action

    </h3>

    <ul>

        <li>

            Patch <strong>${top.cve}</strong> first.

        </li>

        <li>

            Priority Score:
            <strong>${top.priorityScore}</strong>

        </li>

        <li>

            Recommendation:
            <strong>${top.recommendation}</strong>

        </li>

        <li>

            Estimated Risk Reduction:
            <strong>${top.riskReduction}%</strong>

        </li>

        <li>

            Confidence:
            <strong>${top.confidence}%</strong>

        </li>

    </ul>

</div>

`;
  // ==========================================
  // Detailed Analysis
  // ==========================================

  html += `

<div class="analysis-section">

    <h2>

        Detailed Analysis

    </h2>

    <div class="analysis-grid">

`;

  selected.forEach((v, index) => {
    html += `

<div class="advisor-card">

    <div class="card-header">

        <h3>

            #${index + 1}

        </h3>

        <span class="priority-badge">

            ${v.recommendation}

        </span>

    </div>

    <h4>

        ${v.cve}

    </h4>

    <div class="card-stats">

        <p>

            <strong>Priority Score:</strong>
            ${v.priorityScore}

        </p>

        <p>

            <strong>CVSS:</strong>
            ${v.cvss}

        </p>

        <p>

            <strong>EPSS:</strong>
            ${v.epss}%

        </p>

        <p>

            <strong>Attack Vector:</strong>
            ${v.attackVector}

        </p>

        <p>

            <strong>Attack Complexity:</strong>
            ${v.attackComplexity}

        </p>

        <p>

            <strong>User Interaction:</strong>
            ${v.userInteraction}

        </p>

        <p>

            <strong>KEV:</strong>
            ${v.kev ? "Yes" : "No"}

        </p>

    </div>

    <h4>

AI Explanation

</h4>

<ul>

${v.reasons.map((reason) => `<li>${reason}</li>`).join("")}

</ul>

<button
class="remediation-btn"
onclick="showRemediation('${v.cve}')">

<i class="fa-solid fa-screwdriver-wrench"></i>

View Remediation

</button>

</div>

`;
  });

  html += `

    </div>

</div>

`;

  // ==========================================
  // Overall AI Summary
  // ==========================================

  html += `

<div class="best-choice">

    <h3>

        🤖 AI Overall Assessment

    </h3>

    <p>

        Out of <strong>${selected.length}</strong> selected vulnerabilities,
        <strong>${criticalCount}</strong> are Critical and
        <strong>${kevCount}</strong> are present in the CISA Known Exploited
        Vulnerabilities (KEV) catalog.

    </p>

    <p>

        The recommended patch order is based on a combination of
        <strong>CVSS</strong>,
        <strong>EPSS</strong>,
        <strong>KEV status</strong>,
        <strong>Attack Vector</strong>,
        <strong>Attack Complexity</strong>,
        and
        <strong>User Interaction</strong>.

    </p>

    <p>

        Applying the recommended order is estimated to reduce overall
        organizational risk by approximately
        <strong>${totalRiskReduction}%</strong>.

    </p>

</div>

`;

  // ==========================================
  // Render HTML
  // ==========================================

  document.getElementById("analysisResults").innerHTML = html;

  // Show Modal

  document.getElementById("analysisModal").style.display = "block";
}
document.getElementById("closeRemediation").addEventListener("click", () => {
  document.getElementById("remediationModal").style.display = "none";
});

function showRemediation(cve) {
  const vuln = currentVulnerabilities.find((v) => v.cve === cve);

  if (!vuln) return;

  const vendor = vuln.vendor || "Unknown Vendor";

  const product = vuln.cpe || "Affected Software";

  const severity = vuln.severity;

  const patchWindow =
    vuln.cvss >= 9
      ? "Immediately"
      : vuln.cvss >= 7
        ? "Within 24 Hours"
        : "Scheduled";

  const html = `

<h2>

<i class="fa-solid fa-screwdriver-wrench"></i>

AI Remediation Plan

</h2>

<div class="remediation-grid">

<div>

<h3>Vendor</h3>

<p>${vendor}</p>

</div>

<div>

<h3>Product</h3>

<p>${product}</p>

</div>

<div>

<h3>Severity</h3>

<p>${severity}</p>

</div>

<div>

<h3>Patch Window</h3>

<p>${patchWindow}</p>

</div>

</div>

<div class="steps">

<h3>

Recommended Steps

</h3>

<ol>

<li>Backup affected system.</li>

<li>Download latest vendor patch.</li>

<li>Install update.</li>

<li>Restart affected services.</li>

<li>Verify successful installation.</li>

<li>Run vulnerability scan.</li>

</ol>

</div>

<div class="post-check">

<h3>

Post Patch Validation

</h3>

<ul>

<li>Confirm CVE is no longer detected.</li>

<li>Review application logs.</li>

<li>Monitor for abnormal activity.</li>

<li>Document remediation.</li>

</ul>

</div>

`;

  document.getElementById("remediationBody").innerHTML = html;

  document.getElementById("remediationModal").style.display = "block";
}
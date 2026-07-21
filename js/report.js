const pdfBtn = document.getElementById("exportPdfBtn");

if (pdfBtn) {
  pdfBtn.addEventListener("click", generatePDFReport);
}

function generatePDFReport() {
  if (!currentVulnerabilities || currentVulnerabilities.length === 0) {
    alert("No vulnerability data available.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

addFirstPage(doc);

  // Next Parts
  addVulnerabilityTable(doc);
  // addCharts(doc);
  // addMethodology(doc);

  doc.save(`VulnLens_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
}
function addFirstPage(doc) {
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, 210, 297, "F");

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(30, 64, 175);

  doc.text("VULNLENS", 105, 20, { align: "center" });

  doc.setFontSize(16);
  doc.setTextColor(60);

  doc.text("Enterprise Vulnerability Assessment Report", 105, 30, {
    align: "center",
  });

  doc.setDrawColor(220);
  doc.line(15, 38, 195, 38);

  doc.setFontSize(10);

  doc.text("Generated: " + new Date().toLocaleString(), 15, 46);

  doc.text("Data Sources: NVD | EPSS | CISA KEV", 15, 53);

  //------------------------------------------------

  doc.setFontSize(18);
  doc.setTextColor(30, 64, 175);

  doc.text("Executive Summary", 15, 68);

  //------------------------------------------------

  drawCard(doc, 15, 75, "Total", currentVulnerabilities.length);

  drawCard(
    doc,
    65,
    75,
    "Critical",
    currentVulnerabilities.filter((v) => v.cvss >= 9).length,
  );

  drawCard(
    doc,
    115,
    75,
    "High",
    currentVulnerabilities.filter((v) => v.cvss >= 7 && v.cvss < 9).length,
  );

  drawCard(
    doc,
    165,
    75,
    "Medium",
    currentVulnerabilities.filter((v) => v.cvss >= 4 && v.cvss < 7).length,
  );

  //------------------------------------------------

  let avgCVSS =
    currentVulnerabilities.reduce((a, b) => a + b.cvss, 0) /
    currentVulnerabilities.length;

  let avgEPSS =
    currentVulnerabilities.reduce((a, b) => a + parseFloat(b.epss), 0) /
    currentVulnerabilities.length;

  doc.setFont("helvetica", "bold");

  doc.setFontSize(13);

  doc.text("Assessment Statistics", 15, 120);

  doc.setFont("helvetica", "normal");

  doc.setFontSize(11);

  doc.text("Average CVSS : " + avgCVSS.toFixed(2), 20, 132);

  doc.text("Average EPSS : " + avgEPSS.toFixed(2) + "%", 20, 140);

  doc.text(
    "Highest CVSS : " + Math.max(...currentVulnerabilities.map((v) => v.cvss)),
    20,
    148,
  );

  doc.text(
    "Highest EPSS : " +
      Math.max(...currentVulnerabilities.map((v) => parseFloat(v.epss))) +
      "%",
    20,
    156,
  );

  //------------------------------------------------

  doc.setFont("helvetica", "bold");

  doc.text("Assessment Overview", 15, 176);

  doc.setFont("helvetica", "normal");

  doc.text(
    "This report presents a prioritized list of publicly disclosed vulnerabilities identified from the National Vulnerability Database (NVD). Vulnerabilities are ranked using CVSS severity, EPSS exploitation probability and the VulnLens prioritization methodology to support remediation planning.",
    15,
    188,
    { maxWidth: 180 },
  );

  doc.addPage();
}
function drawCard(doc, x, y, title, value) {
  doc.setFillColor(248, 250, 252);

  doc.roundedRect(x, y, 40, 28, 3, 3, "F");

  doc.setDrawColor(210);

  doc.roundedRect(x, y, 40, 28, 3, 3);

  doc.setFont("helvetica", "bold");

  doc.setFontSize(11);

  doc.text(title, x + 20, y + 9, { align: "center" });

  doc.setFontSize(18);

  doc.text(String(value), x + 20, y + 21, { align: "center" });
}
function addVulnerabilityTable(doc) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Vulnerability Inventory", 14, 20);

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");

  doc.text(
    "The following table lists all detected vulnerabilities ordered according to the VulnLens prioritization engine.",
    14,
    30,
    { maxWidth: 180 },
  );

  // Sort by Rank
  const sorted = [...currentVulnerabilities].sort((a, b) => a.rank - b.rank);

  const rows = sorted.map((v) => {
    let recommendation = "Routine";

    if (v.cvss >= 9) recommendation = "Patch Immediately";
    else if (v.cvss >= 7) recommendation = "Patch within 3 Days";
    else if (v.cvss >= 4) recommendation = "Patch within 7 Days";

    return [
      v.rank,

      v.cve,

      v.severity,

      Number(v.cvss).toFixed(1),

      `${v.epss}%`,

      v.kev ? "Yes" : "No",

      recommendation,
    ];
  });

  doc.autoTable({
    startY: 40,

    head: [
      [
        "Priority",
        "CVE ID",
        "Severity",
        "CVSS",
        "EPSS",
        "KEV",
        "Recommendation",
      ],
    ],

    body: rows,

    theme: "grid",

    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },

    headStyles: {
      fillColor: [30, 64, 175],
      textColor: 255,
      halign: "center",
      fontStyle: "bold",
    },

    styles: {
      fontSize: 9,
      cellPadding: 3,
      valign: "middle",
    },

    columnStyles: {
      0: { halign: "center", cellWidth: 18 },

      1: { cellWidth: 45 },

      2: { halign: "center", cellWidth: 24 },

      3: { halign: "center", cellWidth: 18 },

      4: { halign: "center", cellWidth: 20 },

      5: { halign: "center", cellWidth: 16 },

      6: { cellWidth: 45 },
    },
    didParseCell: function (data) {
      if (data.section !== "body") return;

      const severity = data.row.raw[2];

      if (data.column.index === 2) {
        if (severity === "Critical") {
          data.cell.styles.fillColor = [220, 38, 38];
          data.cell.styles.textColor = 255;
        } else if (severity === "High") {
          data.cell.styles.fillColor = [249, 115, 22];
          data.cell.styles.textColor = 255;
        } else if (severity === "Medium") {
          data.cell.styles.fillColor = [234, 179, 8];
        } else {
          data.cell.styles.fillColor = [34, 197, 94];
          data.cell.styles.textColor = 255;
        }
      }
    },
  });
}
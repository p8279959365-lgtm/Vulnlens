// // ==========================================
// // CHARTS
// // ==========================================

// function initializeCharts() {
//   // Risk Distribution
//   const riskCtx = document.getElementById("riskChart");

//   riskChart = new Chart(riskCtx, {
//     type: "doughnut",

//     data: {
//       labels: ["Critical", "High", "Medium", "Low"],

//       datasets: [
//         {
//           data: [0, 0, 0, 0],

//           backgroundColor: ["#EF4444", "#FB923C", "#FACC15", "#22C55E"],

//           borderWidth: 0,

//           hoverOffset: 12,
//         },
//       ],
//     },

//     options: {
//       responsive: true,

//       maintainAspectRatio: true,

//       aspectRatio: 1,

//       cutout: "65%",

//       plugins: {
//         legend: {
//           position: "bottom",

//           labels: {
//             color: textColor,

//             usePointStyle: true,

//             pointStyle: "circle",
//           },
//         },
//       },
//     },
//   });

//   // ===========================
//   // BAR CHART
//   // ===========================

//   const barCtx = document.getElementById("barChart");

//   barChart = new Chart(barCtx, {
//     type: "bar",

//     data: {
//       labels: [],

//       datasets: [
//         {
//           label: "Risk Score",

//           data: [],

//           backgroundColor: "#2563EB",

//           borderRadius: 10,

//           borderSkipped: false,
//         },
//       ],
//     },

//     options: {
//       responsive: true,

//       maintainAspectRatio: false,

//       plugins: {
//         legend: {
//           display: false,
//         },
//       },

//       scales: {
//         x: {
//           ticks: {
//             color: textColor,
//           },

//           grid: {
//             display: false,
//           },
//         },

//         y: {
//           beginAtZero: true,

//           max: 10,

//           ticks: {
//             color: textColor,
//           },

//           grid: {
//             color: gridColor,
//           },
//         },
//       },
//     },
//   });
// }

// // ==========================================
// // UPDATE CHARTS
// // ==========================================

// function updateCharts(data) {
//   const critical = data.filter((v) => v.severity === "critical").length;

//   const high = data.filter((v) => v.severity === "high").length;

//   const medium = data.filter((v) => v.severity === "medium").length;

//   const low = data.filter((v) => v.severity === "low").length;

//   riskChart.data.datasets[0].data = [critical, high, medium, low];

//   riskChart.update();

//   const topFive = [...data].sort((a, b) => b.risk - a.risk).slice(0, 5);

//   barChart.data.labels = topFive.map((v) => v.cve.replace("CVE-", ""));

//   barChart.data.datasets[0].data = topFive.map((v) => v.risk);

//   barChart.update();
// }
// console.log(currentVulnerabilities);
// console.log(currentVulnerabilities.length);
// console.log("Current Vulnerabilities:", currentVulnerabilities);
// console.log("First Vulnerability:", currentVulnerabilities[0]);

// const scatterData = currentVulnerabilities.map((v) => ({
//   x: Number(v.cvss),
//   y: Number(v.epss),
//   cve: v.cve,
//   severity: v.severity,
// }));

// new Chart(document.getElementById("scatterChart"), {
//   type: "scatter",

//   data: {
//     datasets: [
//       {
//         label: "Vulnerabilities",
//         data: scatterData,
//         backgroundColor: scatterData.map((v) => {
//           switch (v.severity) {
//             case "Critical":
//               return "#DC2626";

//             case "High":
//               return "#F97316";

//             case "Medium":
//               return "#EAB308";

//             default:
//               return "#22C55E";
//           }
//         }),
//         pointRadius: 7,
//         pointHoverRadius: 10,
//       },
//     ],
//   },

//   options: {
//     responsive: true,

//     scales: {
//       x: {
//         title: {
//           display: true,
//           text: "CVSS Score",
//         },
//         min: 0,
//         max: 10,
//       },

//       y: {
//         title: {
//           display: true,
//           text: "EPSS (%)",
//         },
//         min: 0,
//       },
//     },

//     plugins: {
//       tooltip: {
//         callbacks: {
//           label: function (context) {
//             const p = context.raw;

//             return [
//               p.cve,
//               "CVSS : " + p.x,
//               "EPSS : " + p.y + "%",
//               "Severity : " + p.severity,
//             ];
//           },
//         },
//       },
//     },
//   },
// });

// ==========================================
// CHARTS
// ==========================================

let scatterChart;

function initializeCharts() {
  // ===========================
  // RISK DISTRIBUTION
  // ===========================

  const riskCtx = document.getElementById("riskChart");

  riskChart = new Chart(riskCtx, {
    type: "doughnut",

    data: {
      labels: ["Critical", "High", "Medium", "Low"],

      datasets: [
        {
          data: [0, 0, 0, 0],

          backgroundColor: ["#EF4444", "#FB923C", "#FACC15", "#22C55E"],

          borderWidth: 0,

          hoverOffset: 12,
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: true,

      aspectRatio: 1,

      cutout: "65%",

      plugins: {
        legend: {
          position: "bottom",

          labels: {
            color: textColor,
            usePointStyle: true,
            pointStyle: "circle",
          },
        },
      },
    },
  });

  // ===========================
  // BAR CHART
  // ===========================

  // ===========================
  // SCATTER CHART
  // ===========================

  const scatterCtx = document.getElementById("scatterChart");

  scatterChart = new Chart(scatterCtx, {
    type: "scatter",

    data: {
      datasets: [
        {
          label: "Vulnerabilities",

          data: [],

          backgroundColor: [],

          pointRadius: 7,

          pointHoverRadius: 10,
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,

      scales: {
        x: {
          min: 0,

          max: 10,

          title: {
            display: true,

            text: "CVSS Score",
          },
        },
        y: {
          min: 0,
          max: 1,
          title: {
            display: true,
            text: "EPSS (%)",
          },
        },
      },

      plugins: {
        tooltip: {
          callbacks: {
            label: function (context) {
              const p = context.raw;

              return [
                p.cve,

                "CVSS : " + p.x,

                "EPSS : " + p.y,

                "Severity : " + p.severity,
              ];
            },
          },
        },
      },
    },
  });
}

// ==========================================
// UPDATE CHARTS
// ==========================================

function updateCharts(data) {
  const critical = data.filter(
    (v) => v.severity.toLowerCase() === "critical",
  ).length;
  const high = data.filter((v) => v.severity.toLowerCase() === "high").length;
  const medium = data.filter(
    (v) => v.severity.toLowerCase() === "medium",
  ).length;
  const low = data.filter((v) => v.severity.toLowerCase() === "low").length;

  riskChart.data.datasets[0].data = [critical, high, medium, low];
  riskChart.update();

  // Scatter Chart

  const scatterData = data.map((v) => ({
    x: Number(v.cvss),
    y: Number(v.epss),
    cve: v.cve,
    severity: v.severity,
  }));

  console.table(scatterData);

  scatterChart.data.datasets[0].data = scatterData;

  scatterChart.data.datasets[0].backgroundColor = scatterData.map((v) => {
    switch (v.severity.toLowerCase()) {
      case "critical":
        return "#EF4444";

      case "high":
        return "#FB923C";

      case "medium":
        return "#FACC15";

      default:
        return "#22C55E";
    }
  });

  scatterChart.update();
}
// ==========================================
// CHARTS
// ==========================================

function initializeCharts() {
  // Risk Distribution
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

  const barCtx = document.getElementById("barChart");

  barChart = new Chart(barCtx, {
    type: "bar",

    data: {
      labels: [],

      datasets: [
        {
          label: "Risk Score",

          data: [],

          backgroundColor: "#2563EB",

          borderRadius: 10,

          borderSkipped: false,
        },
      ],
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },
      },

      scales: {
        x: {
          ticks: {
            color: textColor,
          },

          grid: {
            display: false,
          },
        },

        y: {
          beginAtZero: true,

          max: 10,

          ticks: {
            color: textColor,
          },

          grid: {
            color: gridColor,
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
  const critical = data.filter((v) => v.severity === "critical").length;

  const high = data.filter((v) => v.severity === "high").length;

  const medium = data.filter((v) => v.severity === "medium").length;

  const low = data.filter((v) => v.severity === "low").length;

  riskChart.data.datasets[0].data = [critical, high, medium, low];

  riskChart.update();

  const topFive = [...data].sort((a, b) => b.risk - a.risk).slice(0, 5);

  barChart.data.labels = topFive.map((v) => v.cve.replace("CVE-", ""));

  barChart.data.datasets[0].data = topFive.map((v) => v.risk);

  barChart.update();
}

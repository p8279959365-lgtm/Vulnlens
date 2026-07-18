// ==========================================
// APP INITIALIZATION
// ==========================================

async function loadDashboard() {
  const loader = document.getElementById("loader");

  try {
    if (loader) {
      loader.classList.remove("hide");
    }

    initializeCharts();

    // ==========================================
    // Fetch NVD
    // ==========================================

    const apiData = await fetchVulnerabilities();

    allVulnerabilities = transformNVDData(apiData);

    // ==========================================
    // Fetch EPSS + KEV
    // ==========================================

    const cveIds = allVulnerabilities.map((v) => v.cve);

    const [epssData, kevData] = await Promise.all([
      fetchEPSSScores(cveIds),
      fetchKEV(),
    ]);

    // ==========================================
    // EPSS Lookup
    // ==========================================

    const epssMap = {};

    epssData.forEach((item) => {
      epssMap[item.cve] = item;
    });

    // ==========================================
    // KEV Lookup
    // ==========================================

    const kevMap = {};

    kevData.forEach((item) => {
      kevMap[item.cveID] = item;
    });

    // ==========================================
    // Merge Data
    // ==========================================

    allVulnerabilities.forEach((v) => {
      let probability = 0;

      const epssMatch = epssMap[v.cve];

      if (epssMatch) {
        probability = Number(epssMatch.epss);

        v.epss = (probability * 100).toFixed(2);

        v.epssBar = Math.max(5, Math.min(probability * 2000, 100));
      } else {
        v.epss = "0.00";
        v.epssBar = 5;
      }

      // KEV

      v.kev = Boolean(kevMap[v.cve]);

      // Risk

      let risk = v.cvss * 0.6 + probability * 30;

      if (v.kev) {
        risk += 2;
      }

      v.risk = Math.min(risk, 10).toFixed(1);
    });

    // ==========================================
    // Sort
    // ==========================================

    allVulnerabilities.sort((a, b) => b.risk - a.risk);

    // ==========================================
    // Ranking
    // ==========================================

    allVulnerabilities.forEach((v, index) => {
      v.rank = index + 1;
    });

    // ==========================================
    // Store Data
    // ==========================================

    currentVulnerabilities = [...allVulnerabilities];

    // ==========================================
    // Render Dashboard
    // ==========================================

    createTable(currentVulnerabilities);

    updateCharts(currentVulnerabilities);

    updateDashboard(currentVulnerabilities);

    updateLastUpdated();
  } catch (error) {
    console.error("Dashboard Load Error:", error);
  } finally {
    if (loader) {
      loader.classList.add("hide");
    }
  }
}

// ==========================================
// Last Updated
// ==========================================

function updateLastUpdated() {
  const now = new Date();

  document.getElementById("lastUpdated").textContent = now.toLocaleString();
}

// ==========================================
// Initial Load
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  loadDashboard();
});

// ==========================================
// Refresh Button
// ==========================================

const refreshBtn = document.getElementById("refreshBtn");

if (refreshBtn) {
  refreshBtn.addEventListener("click", async () => {
    refreshBtn.classList.add("loading");

    await loadDashboard();

    refreshBtn.classList.remove("loading");
  });
}

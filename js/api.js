// ==========================================
// NVD API
// ==========================================

const now = new Date();
const last30Days = new Date();
last30Days.setDate(now.getDate() - 30);

const NVD_API = `https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=${last30Days.toISOString()}&pubEndDate=${now.toISOString()}&resultsPerPage=20`;

async function fetchVulnerabilities() {
  try {
    const response = await fetch(NVD_API);

    if (!response.ok) {
      throw new Error("Failed to fetch vulnerabilities");
    }

    const data = await response.json();

    return data.vulnerabilities;
  } catch (error) {
    console.error("NVD API Error:", error);
    return [];
  }
}

// transform api
// ==========================================
// TRANSFORM NVD DATA
// ==========================================

function transformNVDData(apiData) {

    return apiData.map((item, index) => {

        const cve = item.cve;

        // Find the latest available CVSS metric
        const metric =
            cve.metrics?.cvssMetricV40?.[0] ||
            cve.metrics?.cvssMetricV31?.[0] ||
            cve.metrics?.cvssMetricV30?.[0] ||
            cve.metrics?.cvssMetricV2?.[0];

        // CVSS Score
        const cvss =
            metric?.cvssData?.baseScore ??
            metric?.baseScore ??
            0;

        // Severity
        const severity =
            metric?.cvssData?.baseSeverity?.toLowerCase() ||
            metric?.baseSeverity?.toLowerCase() ||
            "unknown";

        // English Description
        const description =
            cve.descriptions?.find(d => d.lang === "en")?.value ||
            "No description available.";

        return {

            rank: index + 1,

            cve: cve.id,

            cvss,

            severity,

            epss: 0,

            kev: false,

            risk: cvss,

            status: "Review",

            description,

            recommendation:
                "Review vendor advisory and apply the latest security updates.",

            // ==========================
            // NEW FIELDS
            // ==========================

            published: cve.published || "N/A",

            lastModified: cve.lastModified || "N/A",

            vector:
                metric?.cvssData?.vectorString || "N/A",

            attackVector:
                metric?.cvssData?.attackVector || "N/A",

            attackComplexity:
                metric?.cvssData?.attackComplexity || "N/A",

            privilegesRequired:
                metric?.cvssData?.privilegesRequired || "N/A",

            userInteraction:
                metric?.cvssData?.userInteraction || "N/A",

            scope:
                metric?.cvssData?.scope || "N/A",

            confidentiality:
                metric?.cvssData?.confidentialityImpact || "N/A",

            integrity:
                metric?.cvssData?.integrityImpact || "N/A",

            availability:
                metric?.cvssData?.availabilityImpact || "N/A",

            cwe:
                cve.weaknesses?.[0]?.description?.[0]?.value || "N/A",

            references:
                cve.references || []

        };

    });

}

// ==========================================
// FETCH EPSS DATA
// ==========================================

async function fetchEPSSScores(cveIds) {

    console.log("Fetching EPSS for:", cveIds);

    const url = `https://api.first.org/data/v1/epss?cve=${cveIds.join(",")}`;

    console.log("EPSS URL:", url);

    try {

        const response = await fetch(url);

        console.log("Status:", response.status);

        const data = await response.json();

        console.log("EPSS Response:", data);

        return data.data || [];

    } catch (err) {

        console.error("EPSS Error:", err);

        return [];

    }

}
// ==========================================
// FETCH CISA KEV
// ==========================================

const KEV_API =
    "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";

async function fetchKEV() {

    try {

        const response = await fetch(KEV_API);

        if (!response.ok) {

            throw new Error("Failed to fetch KEV");

        }

        const data = await response.json();

        return data.vulnerabilities;

    }

    catch(error){

        console.error(error);

        return [];

    }

}


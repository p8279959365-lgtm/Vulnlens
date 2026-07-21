// ==========================================
// DRAWER
// ==========================================

const drawer = document.getElementById("detailsDrawer");
function setText(id, value) {
  const element = document.getElementById(id);

  if (!element) {
    console.error(`Missing element: ${id}`);
    return;
  }

  element.textContent = value;
}

function openDrawer(index) {
  const v = currentVulnerabilities[index];

  if (!v) return;

  setText("drawerTitle", v.cve);
  setText("drawerCVSS", v.cvss);
  setText("drawerEPSS", v.epss + "%");
  setText("drawerKEV", v.kev ? "YES" : "NO");
  setText("drawerRisk", v.risk);
  setText("drawerStatus", v.status);

  setText(
    "drawerPublished",
    v.published !== "N/A" ? v.published.split("T")[0] : "N/A",
  );
  setText(
    "drawerModified",
    v.lastModified !== "N/A" ? v.lastModified.split("T")[0] : "N/A",
  );
  setText("drawerAttackVector", v.attackVector);
  setText("drawerAttackComplexity", v.attackComplexity);
  setText("drawerPrivileges", v.privilegesRequired);
  setText("drawerInteraction", v.userInteraction);
  setText("drawerCWE", v.cwe);
  setText("drawerVector", v.vector);

  setText("drawerDescription", v.description);
  setText("drawerRecommendation", v.recommendation);

  const refs = document.getElementById("drawerReferences");

  if (refs) {
    refs.innerHTML = "";

    if (v.references && v.references.length) {
      v.references.forEach((ref) => {
        refs.innerHTML += `
                    <p>
                        <a href="${ref.url}" target="_blank">
                            ${ref.url}
                        </a>
                    </p>`;
      });
    } else {
      refs.innerHTML = "<p>No references available.</p>";
    }
  }
  // ==========================
  // Analyst Notes
  // ==========================

  const notesBox = document.getElementById("analystNotes");

  notesBox.value = getNote(v.cve);

  document.getElementById("saveNotesBtn").onclick = function () {
    updateNote(v.cve, notesBox.value);

    alert("Notes saved successfully!");
  };
  drawer.classList.add("active");
}

document.getElementById("closeDrawer").addEventListener("click", () => {
  drawer.classList.remove("active");
});
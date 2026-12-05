// SentinelLab — all records are fictional demo data, not live threat intelligence.
"use strict";

const threats = [
  { id: "INC-2048", name: "Suspicious PowerShell execution", indicator: "185.220.101.4", type: "Command & Control", severity: "Critical", source: "Endpoint / WS-014", time: "13:42:08", status: "Investigating" },
  { id: "INC-2047", name: "Repeated authentication failures", indicator: "45.83.64.12", type: "Brute-force attempt", severity: "High", source: "Identity / VPN-GW", time: "13:18:51", status: "Blocked" },
  { id: "INC-2046", name: "Unusual outbound DNS requests", indicator: "sync-node.example", type: "Possible DNS tunneling", severity: "Medium", source: "Network / DNS-02", time: "12:56:33", status: "Monitoring" },
  { id: "INC-2045", name: "Known malicious file hash", indicator: "a3f5...9c21", type: "Malware indicator", severity: "Critical", source: "Endpoint / WS-022", time: "12:31:16", status: "Contained" },
  { id: "INC-2044", name: "Unexpected admin privilege change", indicator: "user: temp-admin", type: "Privilege escalation", severity: "High", source: "Identity / AD-01", time: "11:48:02", status: "Investigating" },
  { id: "INC-2043", name: "Port scan pattern observed", indicator: "91.210.107.33", type: "Network reconnaissance", severity: "Medium", source: "Firewall / FW-01", time: "10:22:45", status: "Blocked" }
];

const tableBody = document.querySelector("#threatTable");
const searchInput = document.querySelector("#threatSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
let activeSeverity = "all";

function renderThreats() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleThreats = threats.filter((threat) => {
    const matchesSeverity = activeSeverity === "all" || threat.severity === activeSeverity;
    const searchable = `${threat.id} ${threat.name} ${threat.indicator} ${threat.type} ${threat.source}`.toLowerCase();
    return matchesSeverity && searchable.includes(query);
  });

  if (visibleThreats.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6" class="empty-cell">No matching events. Try another search or filter.</td></tr>';
  } else {
    // Build rows with DOM nodes/textContent rather than injecting user-entered strings as HTML.
    tableBody.replaceChildren();
    visibleThreats.forEach((threat) => {
      const row = document.createElement("tr");
      const identity = document.createElement("td");
      const name = document.createElement("span");
      name.className = "threat-name";
      name.textContent = threat.name;
      const type = document.createElement("span");
      type.className = "threat-type";
      type.textContent = `${threat.id} · ${threat.type}`;
      identity.append(name, type);

      const severityCell = document.createElement("td");
      const severity = document.createElement("span");
      severity.className = `severity ${threat.severity}`;
      severity.textContent = threat.severity;
      severityCell.append(severity);

      const source = document.createElement("td");
      source.textContent = threat.source;
      const time = document.createElement("td");
      time.className = "mono";
      time.textContent = threat.time;
      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = `status ${threat.status === "Blocked" || threat.status === "Contained" ? "blocked" : ""}`;
      status.textContent = threat.status;
      statusCell.append(status);

      const actionCell = document.createElement("td");
      const action = document.createElement("button");
      action.className = "row-action";
      action.type = "button";
      action.textContent = "↗";
      action.setAttribute("aria-label", `View details for ${threat.id}`);
      action.addEventListener("click", () => {
        alert(`${threat.id}\n${threat.name}\nIndicator: ${threat.indicator}\nSeverity: ${threat.severity}\nStatus: ${threat.status}\n\nSample data only — no live investigation is performed.`);
      });
      actionCell.append(action);
      row.append(identity, severityCell, source, time, statusCell, actionCell);
      tableBody.append(row);
    });
  }
  document.querySelector("#resultCount").textContent = `Showing ${visibleThreats.length} of ${threats.length} simulated events`;
}

searchInput.addEventListener("input", renderThreats);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeSeverity = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderThreats();
  });
});

// IOC lookup searches only the local demonstration dataset.
document.querySelector("#iocForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = document.querySelector("#iocInput").value.trim().toLowerCase();
  const result = document.querySelector("#iocResult");
  if (!value) return;
  const match = threats.find((threat) => threat.indicator.toLowerCase() === value);
  result.className = `tool-result ${match ? "danger" : "success"}`;
  result.textContent = match
    ? `Match found: ${match.id} · ${match.severity} severity · ${match.status}. Demo feed only.`
    : "No exact match in this small sample feed. This does not mean the indicator is safe.";
});

// Password meter evaluates a throwaway sample locally. It does not store or transmit it.
document.querySelector("#passwordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const password = document.querySelector("#passwordInput").value;
  const result = document.querySelector("#passwordResult");
  const bar = document.querySelector("#strengthBar");
  const checks = [
    password.length >= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ];
  const score = checks.filter(Boolean).length;
  const labels = ["Very weak", "Weak", "Fair", "Strong", "Very strong"];
  const widths = ["8%", "25%", "50%", "75%", "100%"];
  const classes = ["danger", "danger", "warning", "success", "success"];
  bar.style.width = widths[score];
  bar.style.background = score < 2 ? "var(--red)" : score < 3 ? "var(--orange)" : "var(--green)";
  result.className = `tool-result ${classes[score]}`;
  result.textContent = `${labels[score]} · ${score}/4 checks passed. Use a unique passphrase and a password manager.`;
});

// Export the currently visible table rows as CSV.
document.querySelector("#exportBtn").addEventListener("click", () => {
  const query = searchInput.value.trim().toLowerCase();
  const rows = threats.filter((threat) => (activeSeverity === "all" || threat.severity === activeSeverity)
    && `${threat.id} ${threat.name} ${threat.indicator} ${threat.type} ${threat.source}`.toLowerCase().includes(query));
  const columns = ["id", "name", "indicator", "type", "severity", "source", "time", "status"];
  const csv = [columns.join(","), ...rows.map((row) => columns.map((key) => `"${String(row[key]).replaceAll('"', '""')}"`).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "sentinellab-demo-threats.csv";
  link.click();
  URL.revokeObjectURL(url);
});

// Theme preference persists in localStorage.
const themeToggle = document.querySelector("#themeToggle");
if (localStorage.getItem("sentinellab-theme") === "light") document.body.classList.add("light-theme");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("sentinellab-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
});

// Small-screen navigation.
const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menuToggle");
menuToggle.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
sidebar.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  sidebar.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

renderThreats();

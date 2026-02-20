/* --- TIER 2: APPLICATION LOGIC --- */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Iloilo Market Application Tier Active.");

    // 1. DYNAMIC NAVIGATION HIGHLIGHTING
    // Automatically adds the 'active' class to the current nav link
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll('nav ul li a');
    
    links.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 2. MOCK DATA STORE (Representing Tier 3: Data Tier)
    const marketVendors = {
        "terminal.html": [
            { name: "Iloilo Agri-Trade", stall: "A-101", status: "Modernized" },
            { name: "Panay Seafoods Hub", stall: "B-205", status: "In-Progress" }
        ],
        "jaro.html": [
            { name: "Jaro Textiles", stall: "L2-14", status: "Operational" },
            { name: "Heritage Batchoy", stall: "Kiosk-05", status: "Operational" }
        ],
        "lapaz.html": [
            { name: "Original La Paz Batchoy", stall: "Sec-1", status: "Heritage" },
            { name: "Netong's", stall: "Sec-1", status: "Heritage" }
        ]
    };

    // 3. DATA INJECTION LOGIC
    const dataContainer = document.getElementById('vendor-data');
    
    if (dataContainer && marketVendors[currentPath]) {
        // Clear the "Loading" message you have in your HTML
        dataContainer.innerHTML = '<h2>Featured Vendors (Live Data)</h2>';
        
        const grid = document.createElement('div');
        grid.style.display = "grid";
        grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(200px, 1fr))";
        grid.style.gap = "20px";
        grid.style.marginTop = "20px";

        marketVendors[currentPath].forEach(vendor => {
            const card = document.createElement('div');
            card.className = 'card'; // Reuses your existing CSS card styles
            card.innerHTML = `
                <h4 style="color: var(--primary-blue, #004a99);">${vendor.name}</h4>
                <p>Stall: ${vendor.stall}</p>
                <small>Status: <strong>${vendor.status}</strong></small>
            `;
            grid.appendChild(card);
        });

        dataContainer.appendChild(grid);
    }
});

// ======================================
// GREEN CAMPUS - JAVASCRIPT
// ======================================

// Demo data storage using browser localStorage

let users = JSON.parse(localStorage.getItem("gcUsers")) || [];

let complaints = JSON.parse(localStorage.getItem("gcComplaints")) || [];

let currentUser = JSON.parse(sessionStorage.getItem("gcCurrentUser")) || null;


// ======================================
// PAGE NAVIGATION
// ======================================

function showPage(pageId) {

    const protectedPages = [
        "student", "report", "myReports", "admin"
    ];

    if (protectedPages.includes(pageId) && !currentUser) {
        alert("Please login first.");
        pageId = "login";
    }

    if (pageId === "admin" && currentUser?.role !== "admin") {
        alert("Only administrators can access this page.");
        pageId = "student";
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    updateNavigation();
}


// ======================================
// NAVIGATION BUTTONS
// ======================================

function updateNavigation() {

    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.hidden = !currentUser;
}


// ======================================
// REGISTRATION
// ======================================

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const role = document.getElementById("regRole").value;

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        document.getElementById("registerMessage").textContent =
            "Email already registered!";
        return;
    }

    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password,
        role: role
    };

    users.push(newUser);

    localStorage.setItem("gcUsers", JSON.stringify(users));

    document.getElementById("registerMessage").textContent =
        "Registration successful! Please login.";

    this.reset();

});


// ======================================
// LOGIN
// ======================================

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    // Demo administrator account

    if (email === "admin@greencampus.com" && password === "admin123") {

        currentUser = {
            id: "admin",
            name: "Administrator",
            email: email,
            role: "admin"
        };

        sessionStorage.setItem("gcCurrentUser", JSON.stringify(currentUser));

        this.reset();

        renderAdminDashboard();

        showPage("admin");

        return;
    }

    // Student or faculty login

    const user = users.find(u =>
        u.email === email && u.password === password
    );

    if (!user) {

        document.getElementById("loginMessage").textContent =
            "Invalid email or password!";

        return;
    }

    currentUser = user;

    sessionStorage.setItem("gcCurrentUser", JSON.stringify(currentUser));

    this.reset();

    document.getElementById("studentName").textContent = currentUser.name;

    renderStudentDashboard();

    showPage("student");

});


// ======================================
// REPORT ENVIRONMENTAL ISSUE
// ======================================

document.getElementById("reportForm").addEventListener("submit", function(e) {

    e.preventDefault();

    if (!currentUser) {
        alert("Please login first.");
        showPage("login");
        return;
    }

    const newComplaint = {

        id: Date.now().toString(),

        title: document.getElementById("issueTitle").value.trim(),

        category: document.getElementById("issueCategory").value,

        location: document.getElementById("issueLocation").value.trim(),

        description: document.getElementById("issueDescription").value.trim(),

        status: "Pending",

        userId: currentUser.id,

        userName: currentUser.name,

        createdAt: new Date().toLocaleString()

    };

    complaints.push(newComplaint);

    localStorage.setItem("gcComplaints", JSON.stringify(complaints));

    document.getElementById("reportMessage").textContent =
        "Your complaint has been submitted successfully!";

    this.reset();

    renderStudentDashboard();

});


// ======================================
// STUDENT DASHBOARD
// ======================================

function renderStudentDashboard() {

    const myComplaints = complaints.filter(
        c => c.userId === currentUser.id
    );

    document.getElementById("myTotal").textContent =
        myComplaints.length;

    document.getElementById("myPending").textContent =
        myComplaints.filter(c => c.status === "Pending").length;

    document.getElementById("myResolved").textContent =
        myComplaints.filter(c => c.status === "Resolved").length;

    document.getElementById("studentName").textContent =
        currentUser.name;

}


// ======================================
// STUDENT VIEW REPORTS
// ======================================

function renderMyReports() {

    const list = document.getElementById("myReportsList");

    const myComplaints = complaints.filter(
        c => c.userId === currentUser.id
    );

    if (myComplaints.length === 0) {

        list.innerHTML = "<p>No complaints submitted yet.</p>";

        return;
    }

    list.innerHTML = myComplaints.map(c => `

        <div class="report-card">

            <h3>${escapeHTML(c.title)}</h3>

            <p><b>Category:</b> ${escapeHTML(c.category)}</p>

            <p><b>Location:</b> ${escapeHTML(c.location)}</p>

            <p><b>Description:</b> ${escapeHTML(c.description)}</p>

            <p><b>Status:</b>
                <span class="status">${escapeHTML(c.status)}</span>
            </p>

            <p><b>Date:</b> ${escapeHTML(c.createdAt)}</p>

        </div>

    `).join("");

}


// ======================================
// ADMIN DASHBOARD
// ======================================

function renderAdminDashboard() {

    const total = complaints.length;

    const pending = complaints.filter(
        c => c.status === "Pending"
    ).length;

    const progress = complaints.filter(
        c => c.status === "In Progress"
    ).length;

    const resolved = complaints.filter(
        c => c.status === "Resolved"
    ).length;

    document.getElementById("totalCount").textContent = total;

    document.getElementById("pendingCount").textContent = pending;

    document.getElementById("progressCount").textContent = progress;

    document.getElementById("resolvedCount").textContent = resolved;

    renderAdminReports();

    renderAnalytics();

}


// ======================================
// DISPLAY ALL COMPLAINTS
// ======================================

function renderAdminReports() {

    const list = document.getElementById("adminReportsList");

    const search = document.getElementById("searchInput").value.toLowerCase();

    const category = document.getElementById("filterCategory").value;

    const status = document.getElementById("filterStatus").value;

    const filtered = complaints.filter(c => {

        const matchesSearch =
            c.title.toLowerCase().includes(search) ||
            c.location.toLowerCase().includes(search);

        const matchesCategory =
            category === "" || c.category === category;

        const matchesStatus =
            status === "" || c.status === status;

        return matchesSearch && matchesCategory && matchesStatus;

    });

    if (filtered.length === 0) {

        list.innerHTML = "<p>No matching complaints found.</p>";

        return;
    }

    list.innerHTML = filtered.map(c => `

        <div class="report-card">

            <h3>${escapeHTML(c.title)}</h3>

            <p><b>Reported by:</b> ${escapeHTML(c.userName)}</p>

            <p><b>Category:</b> ${escapeHTML(c.category)}</p>

            <p><b>Location:</b> ${escapeHTML(c.location)}</p>

            <p><b>Description:</b> ${escapeHTML(c.description)}</p>

            <p><b>Date:</b> ${escapeHTML(c.createdAt)}</p>

            <p><b>Current Status:</b> ${escapeHTML(c.status)}</p>

            <label>Update Status</label>

            <select onchange="updateComplaintStatus('${c.id}', this.value)">

                <option value="Pending" ${c.status === "Pending" ? "selected" : ""}>
                    Pending
                </option>

                <option value="In Progress" ${c.status === "In Progress" ? "selected" : ""}>
                    In Progress
                </option>

                <option value="Resolved" ${c.status === "Resolved" ? "selected" : ""}>
                    Resolved
                </option>

            </select>

        </div>

    `).join("");

}


// ======================================
// UPDATE COMPLAINT STATUS
// ======================================

function updateComplaintStatus(id, newStatus) {

    const complaint = complaints.find(c => c.id === id);

    if (!complaint) return;

    complaint.status = newStatus;

    localStorage.setItem("gcComplaints", JSON.stringify(complaints));

    renderAdminDashboard();

    alert("Complaint status updated successfully!");

}


// ======================================
// SEARCH AND FILTER
// ======================================

document.getElementById("searchInput").addEventListener("input", renderAdminReports);

document.getElementById("filterCategory").addEventListener("change", renderAdminReports);

document.getElementById("filterStatus").addEventListener("change", renderAdminReports);


// ======================================
// CATEGORY-WISE ANALYTICS
// ======================================

function renderAnalytics() {

    const categories = [
        "Water",
        "Electricity",
        "Waste",
        "Green Spaces",
        "Other"
    ];

    const analytics = document.getElementById("analytics");

    analytics.innerHTML = categories.map(category => {

        const count = complaints.filter(
            c => c.category === category
        ).length;

        const percentage = complaints.length > 0
            ? (count / complaints.length) * 100
            : 0;

        return `

            <div class="bar-row">

                <b>${category}: ${count}</b>

                <div class="bar">

                    <div class="bar-fill"
                        style="width: ${percentage}%">
                    </div>

                </div>

            </div>

        `;

    }).join("");

}


// ======================================
// SAFE TEXT DISPLAY
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[char]);

}


// ======================================
// LOGOUT
// ======================================

function logout() {

    currentUser = null;

    sessionStorage.removeItem("gcCurrentUser");

    showPage("home");

    alert("Logged out successfully!");

}


// ======================================
// INITIAL PAGE LOAD
// ======================================

function initializeApp() {

    updateNavigation();

    if (currentUser) {

        if (currentUser.role === "admin") {

            renderAdminDashboard();

            showPage("admin");

        } else {

            renderStudentDashboard();

            showPage("student");

        }

    } else {

        showPage("home");

    }

}


// ======================================
// CONNECT PAGE BUTTONS
// ======================================

document.querySelector('a[onclick="showPage(\'myReports\')"]');

// Override page navigation to refresh reports

const originalShowPage = showPage;

showPage = function(pageId) {

    originalShowPage(pageId);

    if (pageId === "myReports" && currentUser) {
        renderMyReports();
    }

    if (pageId === "student" && currentUser) {
        renderStudentDashboard();
    }

    if (pageId === "admin" && currentUser?.role === "admin") {
        renderAdminDashboard();
    }

};

initializeApp();

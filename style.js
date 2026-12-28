
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background: #f2f8f3;
    color: #263b2d;
}

header {
    background: #176b45;
    color: white;
    padding: 18px 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.logo {
    font-size: 25px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: wrap;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: bold;
}

nav a:hover {
    color: #b8f3c6;
}

.page {
    display: none;
    min-height: 75vh;
    padding: 40px 6%;
}

.page.active {
    display: block;
}

.hero {
    background: linear-gradient(120deg, #176b45, #56a66e);
    color: white;
    text-align: center;
    padding: 90px 20px;
    border-radius: 15px;
    margin-bottom: 40px;
}

.hero h1 {
    font-size: 42px;
    margin-bottom: 18px;
}

.hero p {
    font-size: 18px;
    margin-bottom: 25px;
}

button {
    background: #198754;
    color: white;
    border: none;
    padding: 12px 22px;
    border-radius: 7px;
    cursor: pointer;
    font-size: 15px;
    margin: 8px 4px;
}

button:hover {
    background: #126b40;
}

.secondary {
    background: #2876b8;
}

.logout {
    background: #b83b3b;
}

.center {
    text-align: center;
    margin: 25px 0;
}

h1, h2 {
    margin-bottom: 20px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 20px;
    margin: 30px 0;
}

.card, .stat-card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.08);
    text-align: center;
}

.card h2 {
    font-size: 35px;
}

.card h3 {
    margin-bottom: 12px;
    color: #176b45;
}

.form-container {
    background: white;
    width: 100%;
    max-width: 450px;
    margin: 20px auto;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 3px 15px rgba(0,0,0,0.1);
}

.form-container.wide {
    max-width: 650px;
}

.form-container h2 {
    text-align: center;
    color: #176b45;
}

form label {
    display: block;
    margin-top: 15px;
    margin-bottom: 7px;
    font-weight: bold;
}

input, select, textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 7px;
    margin-bottom: 8px;
    font-size: 15px;
}

form button {
    width: 100%;
    margin: 15px 0;
}

.message {
    text-align: center;
    margin-top: 15px;
    color: #176b45;
    font-weight: bold;
}

.demo-info {
    background: #eaf5ed;
    padding: 15px;
    margin-top: 20px;
    border-radius: 8px;
}

.demo-info p {
    margin-top: 8px;
}

.stats {
    margin-top: 25px;
}

.stat-card h2 {
    color: #198754;
    font-size: 32px;
}

.filters {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 12px;
    margin: 20px 0;
}

.report-card {
    background: white;
    padding: 20px;
    margin: 15px 0;
    border-radius: 10px;
    border-left: 5px solid #198754;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.report-card p {
    margin: 8px 0;
}

.status {
    font-weight: bold;
    color: #176b45;
}

.report-card select {
    max-width: 220px;
    margin-top: 10px;
}

.bar-row {
    margin: 15px 0;
}

.bar {
    background: #d9e9dc;
    height: 16px;
    border-radius: 10px;
    overflow: hidden;
    margin-top: 7px;
}

.bar-fill {
    background: #198754;
    height: 100%;
}

footer {
    background: #176b45;
    color: white;
    text-align: center;
    padding: 22px;
}

footer p {
    margin: 6px;
}

@media (max-width: 600px) {
    header {
        flex-direction: column;
    }

    nav {
        justify-content: center;
    }

    .hero h1 {
        font-size: 30px;
    }

    .page {
        padding: 25px 4%;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    
    // Chart.js Parametrlari
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    Chart.defaults.color = '#64748b';

    const years = ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];

    // 1. Avtomobil Chiqarish Dinamikasi
    const ctxAuto = document.getElementById('autoProductionChart').getContext('2d');
    new Chart(ctxAuto, {
        type: 'bar',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'An\'anaviy Avtomobillar (Mingtada)',
                    data: [158, 217, 280, 236, 327, 395, 410, 425, 440],
                    backgroundColor: '#0284c7',
                    borderRadius: 6
                },
                {
                    label: 'Elektromobil va Gibridlar (Mingtada)',
                    data: [0.1, 0.5, 1.2, 3.5, 12, 25, 45, 70, 110],
                    backgroundColor: '#10b981',
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { borderDash: [4, 4] } },
                x: { grid: { display: false } }
            }
        }
    });

    // 2. OTM Qamrovi
    const ctxEdu = document.getElementById('eduCoverageChart').getContext('2d');
    new Chart(ctxEdu, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Qamrov Darajasi (%)',
                data: [9, 15, 20, 28, 38, 40, 42, 45, 48],
                borderColor: '#16a34a',
                backgroundColor: 'rgba(22, 163, 74, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { min: 0, max: 60, ticks: { callback: v => v + '%' } }
            }
        }
    });

    // 3. Maktablar Soni
    const ctxSchool = document.getElementById('schoolChart').getContext('2d');
    new Chart(ctxSchool, {
        type: 'line',
        data: {
            labels: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
            datasets: [
                {
                    label: 'Ixtisoslashtirilgan Maktablar',
                    data: [12, 45, 110, 168, 204, 230, 250, 270],
                    borderColor: '#9333ea',
                    borderWidth: 2
                },
                {
                    label: 'Prezident Maktablari',
                    data: [4, 4, 10, 14, 14, 14, 14, 14],
                    borderColor: '#f59e0b',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // 4. Sanoat Pie Chart
    const ctxIndustryPie = document.getElementById('industryPieChart').getContext('2d');
    new Chart(ctxIndustryPie, {
        type: 'doughnut',
        data: {
            labels: ['Mog\'orlash', 'Mashinasozlik', 'To\'qimachilik', 'Oziq-ovqat', 'Kimyo', 'Boshqalar'],
            datasets: [{
                data: [28, 22, 18, 14, 11, 7],
                backgroundColor: ['#0284c7', '#0d9488', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // 5. EV Detailed Chart
    const ctxEV = document.getElementById('evDetailedChart').getContext('2d');
    new Chart(ctxEV, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Elektromobillar Soni',
                data: [100, 500, 1200, 3500, 12000, 25000, 48000, 75000, 120000],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // 6. OTM Types Chart
    const ctxOTM = document.getElementById('otmTypeChart').getContext('2d');
    new Chart(ctxOTM, {
        type: 'bar',
        data: {
            labels: ['2018', '2020', '2022', '2024', '2026'],
            datasets: [
                { label: 'Davlat OTMlari', data: [70, 85, 102, 115, 120], backgroundColor: '#0284c7' },
                { label: 'Xususiy OTMlar', data: [1, 10, 35, 65, 75], backgroundColor: '#10b981' },
                { label: 'Xorijiy Filiallar', data: [7, 18, 25, 30, 35], backgroundColor: '#f59e0b' }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { x: { stacked: true }, y: { stacked: true } }
        }
    });

    // 7. School Digital Chart
    const ctxSchoolDigital = document.getElementById('schoolDigitalChart').getContext('2d');
    new Chart(ctxSchoolDigital, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Optik Internet (%)',
                    data: [20, 35, 55, 72, 85, 92, 97, 99, 100],
                    borderColor: '#0284c7'
                },
                {
                    label: 'Kompyuter Sinflari (%)',
                    data: [45, 52, 60, 70, 82, 89, 94, 97, 99],
                    borderColor: '#9333ea'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { max: 100, ticks: { callback: v => v + '%' } } }
        }
    });

    // 8. Industry Growth
    const ctxIndGrowth = document.getElementById('industryGrowthChart').getContext('2d');
    new Chart(ctxIndGrowth, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Sanoat Ishlab Chiqarishi (Trln So\'m)',
                data: [235, 286, 331, 396, 510, 608, 680, 760, 850],
                borderColor: '#d97706',
                backgroundColor: 'rgba(217, 119, 6, 0.15)',
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // Tab Tugmalarini Boshqarish
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');

            // Button active holati
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Content show/hide holati
            tabContents.forEach(content => content.classList.remove('active'));
            if (tabName === 'all') {
                document.getElementById('tab-all').classList.add('active');
            } else {
                document.getElementById('tab-' + tabName).classList.add('active');
            }
        });
    });
});

const steps = document.querySelectorAll(".step");
const chart = document.querySelector("#chart");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const newChart = entry.target.dataset.chart;
            const chartType = entry.target.dataset.type;

            if (chart.dataset.currentChart === newChart) return;

            chart.dataset.currentChart = newChart;
            chart.innerHTML = "";

            if (chartType === "image") {
                const img = document.createElement("img");
                img.src = new URL(newChart, document.baseURI).href;
                img.alt = "Data visualization";
                img.className = "chart-image";

                chart.appendChild(img);

            } else if (chartType === "iframe") {
                const iframe = document.createElement("iframe");
                iframe.src = newChart;
                iframe.title = "Datawrapper chart";
                iframe.className = "chart-iframe";

                chart.appendChild(iframe);
            }

            steps.forEach(step => step.classList.remove("active"));
            entry.target.classList.add("active");
        });
    },
    {
        threshold: 0.6
    }
);

steps.forEach(step => observer.observe(step));

if (steps.length > 0) {
    const firstStep = steps[0];

    const firstChart = firstStep.dataset.chart;
    const firstType = firstStep.dataset.type;

    if (firstType === "image") {
        const img = document.createElement("img");
        img.src = firstChart;
        img.alt = "Data visualization";
        img.className = "chart-image";
        chart.appendChild(img);
    } else if (firstType === "iframe") {
        const iframe = document.createElement("iframe");
        iframe.src = firstChart;
        iframe.title = "Datawrapper chart";
        iframe.className = "chart-iframe";
        chart.appendChild(iframe);
    }

    chart.dataset.currentChart = firstChart;
}

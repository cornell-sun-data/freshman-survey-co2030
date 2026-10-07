const steps = document.querySelectorAll(".step");
const chart = document.querySelector("#chart");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const newChart = entry.target.dataset.chart;

      if (chart.src !== newChart) {
        chart.src = newChart;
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


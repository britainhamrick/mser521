const options = {
  chart: {
    type: 'bar',
  },
   plotOptions: {
          bar: {
            borderRadius: 4,
            borderRadiusApplication: 'end',
            horizontal: true,
          },
        },
        colors:['#F44336', '#E91E63', '#9C27B0'],

  series: [{ name: 'Snow Days 2024', data: [4, 7, 3, 1] }],
  series: [{ name: 'Snow Days 2025', data: [3, 4, 6, 1] }],
  xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr'] },
};

// code that actually creates the chart:
const chart = new ApexCharts(document.querySelector('#chart'), options);
chart.render();

// Documentation: https://apexcharts.com/javascript-chart-demos/bar-charts/basic/

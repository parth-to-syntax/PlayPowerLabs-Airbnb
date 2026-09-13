### how to get SVGs

const container = document.getElementById('amenBody');
const svgs = [...container.querySelectorAll('svg')];
copy(svgs.map(svg => svg.outerHTML).join('\n\n'));
console.log(`Copied ${svgs.length} SVGs.`);


const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function createFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];

  const occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];

  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return { name, occupation, rate };
}

const freelancers = Array.from({ length: NUM_FREELANCERS }, createFreelancer);

function getAverageRate(list) {
  const total = list.reduce((sum, f) => sum + f.rate, 0);

  return total / list.length;
}

let averageRate = getAverageRate(freelancers);

function FreelancerItem(f) {
  return `<li>${f.name} — ${f.occupation} — $${f.rate}/hr</li>`;
}

function FreelancerList(list) {
  return `<ul>${list.map(FreelancerItem).join("")}</ul>`;
}

function AverageRateDisplay(rate) {
  return `<h2>Average Rate: $${rate.toFixed(2)}/hr</h2>`;
}

function render() {
  document.body.innerHTML = `
    <h1>Freelancer Forum</h1>
    ${AverageRateDisplay(averageRate)}
    ${FreelancerList(freelancers)}
  `;
}

render();

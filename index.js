/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;


function getRandomFreelancer() {
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];

    const rate = Math.floor(
        Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1) + PRICE_RANGE.min
    );

    return { name, occupation, rate };
}

const freelancers = Array.from({ length: NUM_FREELANCERS }, getRandomFreelancer);

function getAverageRate(freelancerArray) {
    const total = freelancerArray.reduce((sum, f) => sum + f.rate, 0);
    return (total / freelancerArray.length).toFixed(2);
}

const averageRate = getAverageRate(freelancers)

function FreelancerRow(freelancer) {
    const { name, occupation, rate } = freelancer;
    return `
    <tr>
        <td>${name}</td>
        <td>${occupation}</td>
        <td>${rate}</td>
    </tr>
    `;
}

function FreelancerTable(freelancerArray) {
  const rows = freelancerArray.map(FreelancerRow).join("");
  return `
    <table>
      <thead>
        <tr>
          <th>NAME</th>
          <th>OCCUPATION</th>
          <th>RATE</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;
}

function AverageRateHeader(rate) {
  return `<p>The average rate is $${rate}.</p>`;
}

function render() {
    const app = document.querySelector("#app");

    app.innerHTML = `
        <h1>Freelancer Forum</h1>
        ${AverageRateHeader(getAverageRate(freelancers))}
        ${FreelancerTable(freelancers)}
        `;
}

render()
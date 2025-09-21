import html from "./app.component.html";

document.getElementById("app").innerHTML = html;

window.fetchResult = async function() {
  const regNo = document.getElementById("regNo").value;
  const res = await fetch(`http://localhost:5000/api/results/${regNo}`);
  const data = await res.json();

  let output = "<h2>Results</h2>";
  data.forEach(r => {
    output += `<p>${r.assessmentType}: ${r.score} (${r.grade})</p>`;
  });

  document.getElementById("result").innerHTML = output;
};
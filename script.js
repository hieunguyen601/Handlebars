const source = document.getElementById("grades").innerHTML;
const template = Handlebars.compile(source);

const context = {
  scores: [
    { grade: "math: 90", accuracy: true },
    { grade: "physics: 85", accuracy: true },
    { grade: "english: 96", accuracy: true },
    { grade: 'biology', accuracy: false },
  ],
};

const compiledHtml = template(context);
const displayScores = document.getElementById("display");
displayScores.innerHTML = compiledHtml;

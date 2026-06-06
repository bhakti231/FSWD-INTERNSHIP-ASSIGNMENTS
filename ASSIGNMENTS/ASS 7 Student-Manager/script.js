let students = [
    { name: "Rahul", marks: [80, 90, 85] },
    { name: "Priya", marks: [75, 88, 92] },
    { name: "Bhakti", marks: [95, 89, 93] }
];

let output = document.getElementById("output");
let highestAverage = 0;
let topper = "";

students.forEach(student => {
    let total = 0;

    student.marks.forEach(mark => {
        total += mark;
    });

    let average = total / student.marks.length;

    output.innerHTML += `
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Total Marks:</strong> ${total}</p>
        <p><strong>Average:</strong> ${average.toFixed(2)}</p>
        <hr>
    `;

    if (average > highestAverage) {
        highestAverage = average;
        topper = student.name;
    }
});

output.innerHTML += `
    <h2>Topper Student: ${topper}</h2>
    <h3>Highest Average: ${highestAverage.toFixed(2)}</h3>
`;
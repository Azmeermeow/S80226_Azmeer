function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    // Clear the previous result so it is not left beside a new error
    document.getElementById("result").innerHTML = "";
    document.getElementById("checkedOn").innerHTML = "";

    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }
    // New: check for an empty mark
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }
    // Number() keeps decimals, so a value such as 100.5 is still rejected
    mark = Number(mark);
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    let grade;
    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    let result = document.getElementById("result");
    result.innerHTML = name + " got grade " + grade;

    // New: colour depends on the grade
    if (grade === "A" || grade === "B") {
        result.style.color = "green";
    } else if (grade === "C") {
        result.style.color = "orange";
    } else {
        result.style.color = "red";
    }

    // New: show when the grade was checked
    document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();

    return false; // stay on the page
}

// New: put a random whole number from 0 to 100 into the mark field
function randomMark() {
    document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

// Build the grade table with a loop
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    // New: header row for the table
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}

// Errors found and fixed (line numbers refer to the ORIGINAL given code)
// Error 1  (grade.html, Line 9):  onsubmit="checkMark()" ignores the return value, so the form reloads the page. Changed to "return checkMark()".
// Error 2  (grade.html, Line 17): showtable() does not match showTable() (JavaScript is case-sensitive).
// Error 3  (grade.html, Line 19): wrong file name "grades.js", so no function was loaded. Changed to "grade.js".
// Error 4  (grade.js, Line 5):    name = "" assigns a value instead of comparing. Changed to name === "".
// Error 5  (grade.js, Line 9):    isNan() is not a function. Changed to isNaN().
// Error 6  (grade.js, Line 14):   && can never be true here, so 150 was accepted. Changed to ||.
// Error 7  (grade.js, Line 28):   getElementByID is not a function. Changed to getElementById.
// Error 8  (grade.js, Line 30):   style.colour is not a style property. Changed to style.color.
// Error 9  (grade.js, Line 31):   return true submits the form, so the result disappears. Changed to return false.
// Error 10 (grade.js, Line 38):   loop started at i = 1 and skipped grade A. Changed to i = 0.
// Error 11 (grade.js, Line 42):   innerHtml is the wrong spelling, so the table never appeared. Changed to innerHTML.

// Validate the input, then work out and display the grade
function checkMark(event) {
    if (event) {
        event.preventDefault();
    }

    let name = document.forms["gradeForm"]["name"].value.trim();
    let rawMark = document.forms["gradeForm"]["mark"].value.trim();

    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    if (rawMark === "" || isNaN(rawMark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = Number(rawMark);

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

    let resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;
    resultEl.style.color = "green";
    return false;
}

function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}
function generateID() {
    // Collect Values
    const name = document.getElementById('inName').value;
    const matric = document.getElementById('inMatric').value;
    const gender = document.getElementById('inGender').value;
    const state = document.getElementById('inState').value;
    const level = document.getElementById('inLevel').value;
    const dept = document.getElementById('inDept').value;
    const faculty = document.getElementById('inFaculty').value;

    // Check required fields
    if (!name || !matric || !dept || state || level || faculty || gender ) {
        alert("Please provide Name, Matric Number, State, Faculty, Gender, Level and Department.");
        return;
    }

    // Inject into Card
    document.getElementById('outName').innerText = name.toUpperCase();
    document.getElementById('outMatric').innerText = matric.toUpperCase();
    document.getElementById('outGender').innerText = gender || "N/A";
    document.getElementById('outState').innerText = state || "N/A";
    document.getElementById('outLevel').innerText = level || "N/A";
    document.getElementById('outDept').innerText = dept.toUpperCase();
    document.getElementById('outFaculty').innerText = faculty || "N/A";

    // Reveal Card and Print Button
    document.getElementById('idCard').style.display = "block";
    document.getElementById('printBtn').style.display = "block";
}
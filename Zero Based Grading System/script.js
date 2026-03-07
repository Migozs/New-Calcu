let grades = [];
let units = [];
let products = []; 

const subjectList = document.getElementById("subjectList");
const gwaValueElement = document.getElementById("gwaValue");
const gradeSelect = document.getElementById("gradeSelect");
const unitSelect = document.getElementById("unitSelect");
const honorStatusElement = document.getElementById("honorStatus"); 

document.getElementById("addBtn").addEventListener("click", function() {
    let grade = gradeSelect.value;
    let unit = unitSelect.value;

    if (grade === "" || unit === "") {
        alert("Please select both grade and units.");
        return;
    }

    let parsedGrade = parseFloat(grade);
    let parsedUnit = parseInt(unit);

    grades.push(parsedGrade);
    units.push(parsedUnit);
    products.push(parsedGrade * parsedUnit); 

    calculateGWA();
    renderSubjectList();
    
    gradeSelect.selectedIndex = 0;
    unitSelect.selectedIndex = 0;
});

// --- B. RENDER LIST FUNCTION ---
function renderSubjectList() {
    // Clear the current list content before re-rendering
    subjectList.innerHTML = ''; 

    // Create a new list item for every entry in the grades array
    grades.forEach((grade, index) => {
        const item = document.createElement('div');
        item.classList.add('subject-item');
        
        // Use data-index to link the button to the array index for deletion
        item.innerHTML = `
            <div class="subject-info">
                <span>${grade.toFixed(2)}</span>
                <span>${units[index]} Units</span>
            </div>
            <button class="delete-btn" data-index="${index}">🗑</button>
        `;
        
        subjectList.appendChild(item);
    });
}

// --- C. DELETE EVENT LISTENER (Event Delegation) ---
subjectList.addEventListener('click', function(event) {
    if (event.target.classList.contains('delete-btn')) {
        const indexToDelete = parseInt(event.target.dataset.index);
        
        // Remove the item from all three arrays at the specified index
        grades.splice(indexToDelete, 1);
        units.splice(indexToDelete, 1);
        products.splice(indexToDelete, 1);
        
        // Re-render the list and recalculate GWA
        calculateGWA();
        renderSubjectList();
    }
});


// --- D. GWA CALCULATION FUNCTION ---
function calculateGWA() {
    // Sum the total weighted grades (products) and units using Array.reduce()
    const totalWeighted = products.reduce((acc, val) => acc + val, 0);
    const totalUnits = units.reduce((acc, val) => acc + val, 0);
    
    let gwa = 0;
    let honor = ""; // NEW
    
    // Only calculate if there are units
    if (totalUnits > 0) {
        gwa = totalWeighted / totalUnits;
        
        // HONOR LOGIC START
        // Find the highest numerical grade (lowest GWA)
        const highestGrade = grades.length > 0 ? Math.max(...grades) : 0; 
        
        // Summa Cum Laude: 1.00 - 1.20 AND no grade lower than 2.00 (i.e., highest grade is 2.00 or less)
        if (gwa >= 1.00 && gwa <= 1.20 && highestGrade <= 2.00) {
            honor = "Summa Cum Laude";
        // Magna Cum Laude: 1.21 - 1.45 AND no grade lower than 2.25
        } else if (gwa >= 1.21 && gwa <= 1.45 && highestGrade <= 2.25) {
            honor = "Magna Cum Laude";
        // Cum Laude: 1.46 - 1.75 AND no grade lower than 2.50
        } else if (gwa >= 1.46 && gwa <= 1.75 && highestGrade <= 2.50) {
            honor = "Cum Laude";
        }
        // HONOR LOGIC END
    }

    gwaValueElement.innerText = gwa.toFixed(2);
    honorStatusElement.innerText = honor; // UPDATED
}


/* Theme Switch (Kept unchanged) */
document.getElementById("themeSwitch").addEventListener("change", function() {
    document.body.classList.toggle("light");
});
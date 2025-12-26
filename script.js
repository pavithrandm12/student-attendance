// 1️⃣ STUDENT LIST MANAGEMENT
// storing data in memory as an array of objects
let students = [
    { id: '001', name: 'Kamal', totalClasses: 0, presents: 0 },
    { id: '002', name: 'Nimal', totalClasses: 0, presents: 0 },
    { id: '003', name: 'Saman', totalClasses: 0, presents: 0 }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    renderMarkingTable();
    generateReport();
});

/* 
 * 2️⃣ ATTENDANCE MARKING FUNCTIONS
 * Renders the table where users can select Present/Absent for each student.
 */
function renderMarkingTable() {
    const tbody = document.getElementById('student-list-body');
    tbody.innerHTML = ''; // Clear existing rows

    students.forEach(student => {
        const row = document.createElement('tr');
        
        // Create radio button group names unique to each student ID
        const performName = `attendance-${student.id}`;

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>
                <div class="radio-group">
                    <label class="radio-label">
                        <input type="radio" name="${performName}" value="1" checked> 
                        Present
                    </label>
                    <label class="radio-label">
                        <input type="radio" name="${performName}" value="0"> 
                        Absent
                    </label>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Function called when 'Save Attendance Session' is clicked
function submitSession() {
    // We increment total classes for everyone since the session happened
    // In a more complex app, we might handle "excused" or "no class", but here we keep it simple.
    
    // We update each student based on the selected radio button
    students.forEach(student => {
        const radioName = `attendance-${student.id}`;
        const selectedValue = document.querySelector(`input[name="${radioName}"]:checked`).value;
        
        // Update stats
        student.totalClasses++;
        if (selectedValue === "1") {
            student.presents++;
        }
    });

    // 3️⃣ ATTENDANCE CALCULATION & 4️⃣ OUTPUT/DISPLAY
    // After updating data, regenerate the report
    generateReport();
    
    // Optional: User feedback
    alert("Attendance recorded successfully for today's session!");
    
    // Reset selections to default (Present) for next session? 
    // Or keep as is. Let's re-render to reset visuals if needed, or just leave it.
    // Re-rendering is cleaner to show a "fresh" state, although stats have updated in the background.
    renderMarkingTable();
}

/*
 * GENERATE REPORT
 * Calculates percentage and displays the final table
 */
function generateReport() {
    const reportBody = document.getElementById('report-body');
    reportBody.innerHTML = '';

    students.forEach(student => {
        // Calculate Logic
        const absents = student.totalClasses - student.presents;
        let percentage = 0;
        
        if (student.totalClasses > 0) {
            percentage = (student.presents / student.totalClasses) * 100;
        }

        // Determine Status based on percentage
        let statusBadge = '';
        if (student.totalClasses === 0) {
            statusBadge = '<span class="status-badge">-</span>';
        } else if (percentage < 75) {
            statusBadge = '<span class="status-badge status-low">Low Attendance</span>';
        } else {
            statusBadge = '<span class="status-badge status-good">Good Attendance</span>';
        }

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td><strong>${student.name}</strong></td>
            <td>${student.totalClasses}</td>
            <td>${student.presents}</td>
            <td>${absents}</td>
            <td>${percentage.toFixed(2)}%</td>
            <td>${statusBadge}</td>
        `;
        reportBody.appendChild(row);
    });
}

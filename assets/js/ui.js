function renderEmployees(employeeList) {

    if (!employeeList.length) {

        $("#employeeTable").html(`
            <tr>
                <td colspan="7" class="text-center text-muted">
                    No Employees Found
                </td>
            </tr>
        `);

        return;
    }

    const rows = employeeList.map((employee, index) => `
        <tr data-id="${employee.id}">
            <td>${index + 1}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.department}</td>
            <td>₹${employee.salary.toLocaleString()}</td>
            <td>${employee.joiningDate}</td>
            <td>
                <button class="btn btn-sm btn-danger delete-btn">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");

    $("#employeeTable").html(rows);
}

function updateDashboard(employeeList) {

    const totalEmployees = employeeList.length;

    const totalSalary = employeeList.reduce(
        (sum, employee) => sum + employee.salary,
        0
    );

    const averageSalary = totalEmployees
        ? Math.round(totalSalary / totalEmployees)
        : 0;

    const departments = new Set(
        employeeList.map(employee => employee.department)
    );

    $("#totalEmployees").text(totalEmployees);

    $("#totalSalary").text(
        `₹${totalSalary.toLocaleString()}`
    );

    $("#averageSalary").text(
        `₹${averageSalary.toLocaleString()}`
    );

    $("#departmentCount").text(
        departments.size
    );
}

function resetForm() {
    $("#employeeForm")[0].reset();
}
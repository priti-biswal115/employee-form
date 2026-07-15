$(function () {

    initializeApplication();

    $("#employeeForm").on("submit", handleEmployeeSubmit);

});

function initializeApplication() {

    renderEmployees(getEmployees());

    updateDashboard(getEmployees());

}

function handleEmployeeSubmit(event) {

    event.preventDefault();

    const employee = createEmployee(
        $("#employeeName").val().trim(),
        $("#employeeEmail").val().trim(),
        $("#employeeDepartment").val(),
        $("#employeeSalary").val(),
        $("#joiningDate").val()
    );

    addEmployee(employee);

    renderEmployees(getEmployees());

    updateDashboard(getEmployees());

    resetForm();
}
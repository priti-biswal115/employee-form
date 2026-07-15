let employees = [];

function createEmployee(name, email, department, salary, joiningDate) {
    return {
        id: Date.now(),
        name,
        email,
        department,
        salary: Number(salary),
        joiningDate
    };
}

function addEmployee(employee) {
    employees.push(employee);
}

function getEmployees() {
    return employees;
}
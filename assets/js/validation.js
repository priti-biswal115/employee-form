function validateEmployee(employee) {

    if (!employee.name) {
        return {
            isValid: false,
            message: "Employee name is required."
        };
    }

    if (!isValidEmail(employee.email)) {
        return {
            isValid: false,
            message: "Please enter a valid email."
        };
    }

    if (!employee.department) {
        return {
            isValid: false,
            message: "Please select a department."
        };
    }

    if (!isValidSalary(employee.salary)) {
        return {
            isValid: false,
            message: "Salary must be greater than 0."
        };
    }

    if (!employee.joiningDate) {
        return {
            isValid: false,
            message: "Joining date is required."
        };
    }

    return {
        isValid: true,
        message: ""
    };
}

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}

function isValidSalary(salary) {
    return Number(salary) > 0;
}
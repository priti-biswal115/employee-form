const STORAGE_KEYS = {
    EMPLOYEES: "employees",
    LAST_VISIT: "lastVisit"
};

function saveEmployees() {
    localStorage.setItem(
        STORAGE_KEYS.EMPLOYEES,
        JSON.stringify(employees)
    );
}

function loadEmployees() {

    const storedEmployees =
        localStorage.getItem(
            STORAGE_KEYS.EMPLOYEES
        );

    employees = storedEmployees
        ? JSON.parse(storedEmployees)
        : [];
}

function saveSessionInfo() {

    sessionStorage.setItem(
        STORAGE_KEYS.LAST_VISIT,
        new Date().toLocaleString()
    );
}

function getSessionInfo() {

    return sessionStorage.getItem(
        STORAGE_KEYS.LAST_VISIT
    );
}
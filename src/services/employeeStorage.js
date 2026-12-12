const ADDED_EMPLOYEES_KEY = "employeeManagementAddedEmployees";

export const getAddedEmployees = () => {
    const savedData = localStorage.getItem(ADDED_EMPLOYEES_KEY);

    if (!savedData) {
        return [];
    }

    try {
        const employees = JSON.parse(savedData);

        if (Array.isArray(employees)) {
            return employees;
        }

        return [];
    } catch (error) {
        return [];
    }
};

export const saveAddedEmployee = (employee) => {
    const savedEmployees = getAddedEmployees();

    const duplicateEmployee = savedEmployees.find((savedEmployee) => {
        return savedEmployee.email?.toLowerCase() === employee.email?.toLowerCase();
    });

    if (duplicateEmployee) {
        return savedEmployees;
    }

    const updatedEmployees = [...savedEmployees, employee];
    localStorage.setItem(
        ADDED_EMPLOYEES_KEY,
        JSON.stringify(updatedEmployees)
    );

    return updatedEmployees;
};

export const mergeEmployeesWithAdded = (apiEmployees = []) => {
    const savedEmployees = getAddedEmployees();
    const mergedEmployees = [...apiEmployees];

    savedEmployees.forEach((savedEmployee) => {
        const alreadyExists = mergedEmployees.find((employee) => {
            return employee.id === savedEmployee.id;
        });

        if (!alreadyExists) {
            mergedEmployees.push(savedEmployee);
        }
    });

    return mergedEmployees;
};

export const employeeExists = (employee, employees = []) => {
    return employees.some((existingEmployee) => {
        const existingEmail = existingEmployee.email?.trim().toLowerCase();
        const newEmail = employee.email?.trim().toLowerCase();

        return existingEmail === newEmail;
    });
};

export const clearAddedEmployees = () => {
    localStorage.removeItem(ADDED_EMPLOYEES_KEY);
};

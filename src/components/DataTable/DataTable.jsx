import React from "react";

function DataTable({
    employees = [],
    currentEmployees = [],
    sortConfig = { key: "id", direction: "asc" },
    onSort = () => {},
    idFilter,
    setIdFilter,
    firstNameFilter,
    setFirstNameFilter,
    lastNameFilter,
    setLastNameFilter,
    emailFilter,
    setEmailFilter,
    genderFilter,
    setGenderFilter,
    ageFilter,
    setAgeFilter,
    phoneFilter,
    setPhoneFilter,
    departmentFilter,
    setDepartmentFilter
}) {
    const departments = Array.from(new Set(
        employees
            .map((employee) => employee.company?.department)
            .filter(Boolean)
    )).sort();

    const sortIndicator = (key, label) => (
        <button type="button" onClick={() => onSort(key)}>
            {label} {sortConfig.key === key
                ? (sortConfig.direction === "asc" ? "▲" : "▼")
                : "↕"}
        </button>
    );

    return (
        <div className="table-container">
            <table className="employee-table">
                <thead>
                    <tr>
                        <th>{sortIndicator("id", "ID")}</th>
                        <th>{sortIndicator("firstName", "First Name")}</th>
                        <th>{sortIndicator("lastName", "Last Name")}</th>
                        <th>{sortIndicator("email", "Email")}</th>
                        <th>{sortIndicator("gender", "Gender")}</th>
                        <th>{sortIndicator("age", "Age")}</th>
                        <th>{sortIndicator("phone", "Phone")}</th>
                        <th>{sortIndicator("department", "Department")}</th>
                    </tr>

                    <tr>
                        <th>
                            <input placeholder="ID" value={idFilter} onChange={(event) => setIdFilter(event.target.value)} />
                        </th>
                        <th>
                            <input placeholder="First name" value={firstNameFilter} onChange={(event) => setFirstNameFilter(event.target.value)} />
                        </th>
                        <th>
                            <input placeholder="Last name" value={lastNameFilter} onChange={(event) => setLastNameFilter(event.target.value)} />
                        </th>
                        <th>
                            <input placeholder="Email" value={emailFilter} onChange={(event) => setEmailFilter(event.target.value)} />
                        </th>
                        <th>
                            <select value={genderFilter} onChange={(event) => setGenderFilter(event.target.value)}>
                                <option value="all">All</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </th>
                        <th>
                            <input type="number" placeholder="Age" value={ageFilter} onChange={(event) => setAgeFilter(event.target.value)} />
                        </th>
                        <th>
                            <input placeholder="Phone" value={phoneFilter} onChange={(event) => setPhoneFilter(event.target.value)} />
                        </th>
                        <th>
                            <select value={departmentFilter} onChange={(event) => setDepartmentFilter(event.target.value)}>
                                <option value="all">All Departments</option>
                                {departments.map((department) => (
                                    <option key={department} value={department}>{department}</option>
                                ))}
                            </select>
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {currentEmployees.length > 0 ? (
                        currentEmployees.map((employee) => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.email}</td>
                                <td>{employee.gender}</td>
                                <td>{employee.age}</td>
                                <td>{employee.phone}</td>
                                <td>{employee.company?.department || "N/A"}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="8">No employees found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;

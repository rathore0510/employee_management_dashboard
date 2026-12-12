import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../features/employees/employeeThunks";
import { Link } from "react-router-dom";
import "./EmployeeList.css";
import Loader from "../components/Loader/Loader.jsx";
import SearchBar from "../components/SearchBar/SearchBar.jsx";
import DataTable from "../components/DataTable/DataTable.jsx";


function EmployeeList() {
    const dispatch = useDispatch();
    const [searchText, setSearchText] = useState("");
    const [debouncedSearchText, setDebouncedSearchText] = useState("");

    const {
        employees,
        getLoading,
        getError,
        lastRefreshed
    } = useSelector((state) => state.employees);

    const [genderFilter, setGenderFilter] = useState("all");
    const [firstNameFilter, setFirstNameFilter] = useState("");
    const [idFilter, setIdFilter] = useState("");
    const [lastNameFilter, setLastNameFilter] = useState("");
    const [emailFilter, setEmailFilter] = useState("");
    const [ageFilter, setAgeFilter] = useState("");
    const [phoneFilter, setPhoneFilter] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("all");
    const [sortConfig, setSortConfig] = useState({
        key: "id",
        direction: "asc"
    });
    const [currentPage, setCurrentPage] = useState(1);
    const employeesPerPage = 10;


    useEffect(() => {

        dispatch(fetchEmployees());

        const intervalId = setInterval(() => {
            dispatch(fetchEmployees());
        }, 60000);

        return () => {
            clearInterval(intervalId);
        };

    }, [dispatch]);

    useEffect(() => {
        setCurrentPage(1);
    }, [
        debouncedSearchText,
        idFilter,
        firstNameFilter,
        lastNameFilter,
        emailFilter,
        genderFilter,
        ageFilter,
        phoneFilter,
        departmentFilter
    ]);

    useEffect(() => {
        const searchTimer = setTimeout(() => {
            setDebouncedSearchText(searchText);
        }, 400);

        return () => {
            clearTimeout(searchTimer);
        };
    }, [searchText]);


    if ((getLoading && employees.length === 0)) {
        return <Loader message="Loading employees..." />;
    }
    if (getError) {
        return <h2>Error: {getError}</h2>;
    }



    const filteredEmployees = employees.filter((employee) => {
        const search = debouncedSearchText.toLowerCase();

        const matchesSearch =
            employee.firstName.toLowerCase().includes(search) ||
            employee.lastName.toLowerCase().includes(search) ||
            employee.email.toLowerCase().includes(search) ||
            employee.phone.toLowerCase().includes(search) ||
            employee.gender.toLowerCase().includes(search) ||
            employee.company?.department?.toLowerCase().includes(search);

        return (
            matchesSearch &&
            String(employee.id).includes(idFilter) &&
            employee.firstName.toLowerCase().includes(firstNameFilter.toLowerCase()) &&
            employee.lastName.toLowerCase().includes(lastNameFilter.toLowerCase()) &&
            employee.email.toLowerCase().includes(emailFilter.toLowerCase()) &&
            (ageFilter === "" || String(employee.age).includes(ageFilter)) &&
            employee.phone.toLowerCase().includes(phoneFilter.toLowerCase()) &&
            (genderFilter === "all" || employee.gender.toLowerCase() === genderFilter) &&
            (departmentFilter === "all" ||
                employee.company?.department === departmentFilter)
        );
    });


    const clearFilters = () => {
        setSearchText("");
        setDebouncedSearchText("");
        setIdFilter("");
        setFirstNameFilter("");
        setLastNameFilter("");
        setEmailFilter("");
        setGenderFilter("all");
        setAgeFilter("");
        setPhoneFilter("");
        setDepartmentFilter("all");
        setCurrentPage(1);
    };

    const handleSort = (key) => {
        if (sortConfig.key === key) {
            if (sortConfig.direction === "asc") {
                setSortConfig({
                    key: key,
                    direction: "desc"
                });
            } else {
                setSortConfig({
                    key: key,
                    direction: "asc"
                });
            }
        } else {
            setSortConfig({
                key: key,
                direction: "asc"
            });
        }
    };

    const sortedEmployees = [...filteredEmployees].sort((a, b) => {
        let valueA;
        let valueB;

        if (sortConfig.key === "department") {
            valueA = a.company?.department || "";
            valueB = b.company?.department || "";
        } else {
            valueA = a[sortConfig.key];
            valueB = b[sortConfig.key];
        }

        let result;

        if (typeof valueA === "number" && typeof valueB === "number") {
            result = valueA - valueB;
        } else {
            result = String(valueA).localeCompare(String(valueB));
        }

        if (sortConfig.direction === "asc") {
            return result;
        } else {
            return -result;
        }
    });

    const totalPages = Math.ceil(
        sortedEmployees.length / employeesPerPage
    );

    const startIndex = (currentPage - 1) * employeesPerPage;

    const currentEmployees = sortedEmployees.slice(
        startIndex,
        startIndex + employeesPerPage
    );

    
return (
    <div className="employee-page">
       <div className="employee-header">
            <h1>Employee Management Dashboard</h1>

            <div className="employee-header-actions">
                <Link to="/employees/add">
                    <button type="button">Add Employee</button>
                </Link>
            </div>
        </div>

        <p>Total Employees: {employees.length}</p>

        {lastRefreshed && (
            <p>
                Last Refreshed: {new Date(lastRefreshed).toLocaleTimeString()}
            </p>
        )}

        <div className="search-bar-container">
            <SearchBar
                value={searchText}
                onChange={setSearchText}
                placeholder="Search employees..."
            />

            <button onClick={clearFilters}>
                Clear Filters
            </button>
        </div>

        <div className="table-container">
            <DataTable
                employees={employees}
                currentEmployees={currentEmployees}
                onSort={handleSort}
                idFilter={idFilter}
                setIdFilter={setIdFilter}
                firstNameFilter={firstNameFilter}
                setFirstNameFilter={setFirstNameFilter}
                lastNameFilter={lastNameFilter}
                setLastNameFilter={setLastNameFilter}
                emailFilter={emailFilter}
                setEmailFilter={setEmailFilter}
                genderFilter={genderFilter}
                setGenderFilter={setGenderFilter}
                ageFilter={ageFilter}
                setAgeFilter={setAgeFilter}
                phoneFilter={phoneFilter}
                setPhoneFilter={setPhoneFilter}
                departmentFilter={departmentFilter}
                setDepartmentFilter={setDepartmentFilter}
                sortConfig={sortConfig}
            />
        </div>

        <div className="pagination">
            <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
            >
                Previous
            </button>

            <span>
                Page {currentPage} of {totalPages}
            </span>

            <button
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage(currentPage + 1)}
            >
                Next
            </button>
        </div>
    </div>
);


}


export default EmployeeList;
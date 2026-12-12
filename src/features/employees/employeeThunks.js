import { createAsyncThunk } from "@reduxjs/toolkit";
import { getEmployees, addEmployee } from "../../services/employeeService";
import {
    mergeEmployeesWithAdded,
    saveAddedEmployee
} from "../../services/employeeStorage";

export const fetchEmployees = createAsyncThunk(
    "employees/fetchEmployees",
    async () => {
        const response = await getEmployees();
        return mergeEmployeesWithAdded(response.users);
    },
    {
        condition: (argument, { getState }) => {
            return !getState().employees.getLoading;
        }
    }
);

export const createEmployee = createAsyncThunk(
    "employees/createEmployee",
    async (employeeData, { rejectWithValue }) => {
        try {
            const response = await addEmployee(employeeData);
            saveAddedEmployee(response);
            return response;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Failed to add employee."
            );
        }
    },
    {
        condition: (argument, { getState }) => {
            return !getState().employees.postLoading;
        }
    }
);
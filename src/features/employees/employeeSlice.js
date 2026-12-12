import { createSlice } from "@reduxjs/toolkit";
import { fetchEmployees, createEmployee } from "./employeeThunks";

const initialState = {
    employees: [],
    getLoading: false,
    getError: null,
    postLoading: false,
    postError: null,
    lastRefreshed: null,
    newEmployee: null
};

const employeeSlice = createSlice({
    name: "employees",
    initialState,

    reducers: {
        setEmployees: (state, action) => {
            state.employees = action.payload;
        },

        setGetLoading: (state, action) => {
            state.getLoading = action.payload;
        },

        clearErrors: (state) => {
            state.getError = null;
            state.postError = null;
        }
    },

    extraReducers: (builder) => {
        builder
            
            .addCase(fetchEmployees.pending, (state) => {
                state.getLoading = true;
                state.getError = null;
            })
            .addCase(fetchEmployees.fulfilled, (state, action) => {
                state.getLoading = false;
                state.employees = action.payload;
                state.lastRefreshed = new Date().toISOString();
            })
            .addCase(fetchEmployees.rejected, (state, action) => {
                state.getLoading = false;
                state.getError = action.error.message;
            })

            .addCase(createEmployee.pending, (state) => {
                state.postLoading = true;
                state.postError = null;
            })
            .addCase(createEmployee.fulfilled, (state, action) => {
                state.postLoading = false;
                state.postError = null;
                state.newEmployee = action.payload;
            })
            .addCase(createEmployee.rejected, (state, action) => {
                state.postLoading = false;
                state.postError = action.payload || action.error.message;
            });
    }
});

export const { setEmployees, setGetLoading, clearErrors } =
    employeeSlice.actions;

export default employeeSlice.reducer;

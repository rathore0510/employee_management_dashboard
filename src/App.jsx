import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/employees" replace />}
        />

        <Route
          path="/employees"
          element={<EmployeeList />}
        />

        <Route
          path="/employees/add"
          element={<AddEmployee />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

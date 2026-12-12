import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createEmployee } from "../features/employees/employeeThunks";
import { employeeExists, getAddedEmployees } from "../services/employeeStorage";
import "./AddEmployee.css";

const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    gender: "",
    phone: "",
    department: ""
};

const validationSchema = Yup.object({
    firstName: Yup.string().trim().required("First name is required"),
    lastName: Yup.string().trim().required("Last name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    age: Yup.number()
        .typeError("Age must be a number")
        .positive("Age must be greater than zero")
        .integer("Age must be a whole number")
        .required("Age is required"),
    gender: Yup.string().required("Gender is required"),
    phone: Yup.string()
        .trim()
        .required("Phone number is required")
        .matches(/^[0-9()+\-\s]+$/, "Enter a valid phone number"),
    department: Yup.string().trim().required("Department is required")
});

function AddEmployee() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { employees, postLoading, postError } = useSelector((state) => state.employees);
    const [successMessage, setSuccessMessage] = useState("");
    const [duplicateMessage, setDuplicateMessage] = useState("");

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        setSuccessMessage("");
        setDuplicateMessage("");

        const employeeData = {
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
            email: values.email.trim(),
            age: Number(values.age),
            gender: values.gender.toLowerCase(),
            phone: values.phone.trim(),
            company: {
                department: values.department.trim()
            }
        };

        const existingEmployees = [...employees, ...getAddedEmployees()];

        if (employeeExists(employeeData, existingEmployees)) {
            setDuplicateMessage("An employee with this email already exists.");
            setSubmitting(false);
            return;
        }

        try {
            await dispatch(createEmployee(employeeData)).unwrap();
            resetForm();
            setSuccessMessage("Employee added successfully!");

            setTimeout(() => {
                navigate("/employees");
            }, 1000);
        } catch (error) {
            console.error("Failed to add employee:", error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="formik-form-page">
            <section className="formik-form-card">
                <button
                    type="button"
                    className="formik-back-button"
                    onClick={() => navigate("/employees")}
                >
                    ← Back to employees
                </button>

                <h1>Add Employee</h1>

                {successMessage && (
                    <p className="formik-message success">{successMessage}</p>
                )}
                {postError && (
                    <p className="formik-message error">Error: {postError}</p>
                )}
                {duplicateMessage && (
                    <p className="formik-message error">{duplicateMessage}</p>
                )}

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting, dirty, resetForm }) => (
                        <Form className="formik-form">
                            <div className="formik-field">
                                <label>First Name</label>
                                <Field id="firstName" name="firstName" placeholder="Enter first name" />
                                <ErrorMessage className="formik-error" name="firstName" component="span" />
                            </div>

                            <div className="formik-field">
                                <label>Last Name</label>
                                <Field id="lastName" name="lastName" placeholder="Enter last name" />
                                <ErrorMessage className="formik-error" name="lastName" component="span" />
                            </div>

                            <div className="formik-field formik-field-full">
                                <label>Email</label>
                                <Field id="email" name="email" type="email" placeholder="name@example.com" />
                                <ErrorMessage className="formik-error" name="email" component="span" />
                            </div>

                            <div className="formik-field">
                                <label>Age</label>
                                <Field id="age" name="age" type="number" min="1" placeholder="Enter age" />
                                <ErrorMessage className="formik-error" name="age" component="span" />
                            </div>

                            <div className="formik-field">
                                <label>Gender</label>
                                <Field id="gender" name="gender" as="select">
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </Field>
                                <ErrorMessage className="formik-error" name="gender" component="span" />
                            </div>

                            <div className="formik-field">
                                <label>Phone</label>
                                <Field id="phone" name="phone" placeholder="Enter phone number" />
                                <ErrorMessage className="formik-error" name="phone" component="span" />
                            </div>

                            <div className="formik-field">
                                <label>Department</label>
                                <Field id="department" name="department" placeholder="Enter department" />
                                <ErrorMessage className="formik-error" name="department" component="span" />
                            </div>

                            <button
                                className="formik-submit-button formik-field-full"
                                type="submit"
                                disabled={postLoading || isSubmitting}
                            >
                                {postLoading ? "Adding..." : "Add Employee"}
                            </button>

                            <button
                                className="formik-reset-button formik-field-full"
                                type="button"
                                disabled={postLoading || isSubmitting || !dirty}
                                onClick={() => {
                                    if (window.confirm("Reset all entered employee details?")) {
                                        resetForm();
                                        setSuccessMessage("");
                                        setDuplicateMessage("");
                                    }
                                }}
                            >
                                Reset Form
                            </button>
                        </Form>
                    )}
                </Formik>
            </section>
        </main>
    );
}

export default AddEmployee;

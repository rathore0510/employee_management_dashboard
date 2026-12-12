# Employee Management Dashboard

# 1. Project Overview
This project is an Employee Management Dashboard developed using React and Redux Toolkit.

The application allows users to view employee records, search and filter employee details, sort records, navigate through pages, and add new employees.

I have used the DummyJSON Users API for fetching and adding employee records. Redux Toolkit is used to manage application state and API operations.

The main focus of the implementation is to keep the code organized, use reusable components, and handle API operations and UI states properly.

# 2. Technologies Used
The following technologies are used in this project:

- React (Functional Components and Hooks)
- Redux Toolkit and React-Redux
- Redux Thunk
- JavaScript (ES6+)
- Axios
- React Router
- Formik and Yup
- HTML and CSS

# 3. Employee Listing (GET API)
**API:** `https://dummyjson.com/users`
When the employee listing page loads, the application calls the GET API and displays the returned employee records in a table.
The following employee details are displayed:

- Employee ID
- First Name
- Last Name
- Email
- Gender
- Age
- Phone
- Department

# Table Functionality
I have implemented the following functionality in the employee listing page:

- **Global Search:** Allows users to search across employee details using a common search field.
- **Column Filtering:** Each column has its own filter to find specific employee records.
- **Sorting:** Users can sort the table columns in ascending or descending order.
- **Pagination:** Employee records are displayed 10 per page.
- **Clear Filters:** Resets the applied search and column filters.
- **Loading State:** Displays a loader while employee data is being fetched.
- **Error Handling:** Displays an error message if the API request fails.
- **No Records Found:** Displays an appropriate message when no employees match the applied search or filters.

The table, search bar, and loader have been kept as reusable components.

# 4. Automatic Polling (1-Minute Interval)
The application automatically refreshes employee data every 60 seconds.
I have implemented polling in 'EmployeeList.jsx' using React's 'useEffect' hook and JavaScript's setInterval.

useEffect(() => {
    dispatch(fetchEmployees());

    const intervalId = setInterval(() => {
        dispatch(fetchEmployees());
    }, 60000);

    return () => {
        clearInterval(intervalId);
    };
}, [dispatch]);


# How Polling Works
1. When the employee listing page opens, the application makes an initial GET request.
2. A timer is started using setInterval.
3. Every 60 seconds, the application dispatches the fetchEmployees thunk again.
4. The latest API response is updated in the Redux store.
5. The dashboard displays the time of the last successful refresh.
6. When the user navigates away from the employee listing page, the cleanup function clears the interval.

This makes sure that polling runs only while the employee listing page is mounted.
To avoid overlapping GET requests, I have used the condition option of createAsyncThunk:

condition: (_, { getState }) => {
    return !getState().employees.getLoading;
}

Before starting a new request, it checks whether another GET request is already running. If one is in progress, the new request is skipped.
The search, filters, sorting, and pagination are maintained separately in the component, so refreshing the employee data does not reset the user's applied filters.

# 5. Add Employee (POST API)
**API:** `https://dummyjson.com/users/add`

I have created a separate Add Employee page with a form to enter employee details.
The form contains the following fields:
- First Name
- Last Name
- Email
- Age
- Gender
- Phone
- Department

# Form Validation
I have used Formik and Yup for form handling and validation.
- First Name and Last Name are required.
- Email is required and must have a valid format.
- Age is required.
- Gender is selected from a dropdown.
- Phone number is required.
- Department is a input field.

Validation messages are displayed below the respective fields.

# Form Submission
When the user submits the form:
1. Formik validates the entered details.
2. If the validation succeeds, the application dispatches the 'createEmployee' thunk.
3. The thunk calls the POST API through Axios.
4. The submit button remains disabled while the request is in progress.
5. A success or error message is displayed based on the API response.
6. After successful submission, the form is reset and the user is redirected to the employee listing page.

I have also added a duplicate email check to prevent adding an employee with an email address that already exists.

# Handling Newly Added Employees
DummyJSON simulates POST requests and does not permanently save newly added employees on its server.
Because of this, the newly created employee would otherwise disappear when the next GET request is made.
To handle this, I have added LocalStorage support.

After a successful POST request, the returned employee record is saved in LocalStorage. During the next GET request, the API records are combined with the locally saved employee records.
Duplicate records are checked using the employee's email address.
This allows newly added employees to remain visible after automatic refreshes in the same browser.

# 6. Redux State Management
Redux Toolkit is used to manage employee records and the GET and POST API states.
I have divided the Redux-related code into three main files.

# Store Configuration
File: `src/app/store.js`
The Redux store is configured using 'configureStore' from Redux Toolkit.

export const store = configureStore({
    reducer: {
        employees: employeeReducer
    }
});
The store is connected to the application through the Redux Provider in 'index.js'.

# Employee State Structure
The employee slice maintains the following state:
{
    employees: [],
    getLoading: false,
    getError: null,
    postLoading: false,
    postError: null,
    lastRefreshed: null,
    newEmployee: null
}
The purpose of each property is:

- `employees`: Stores the employee records displayed in the dashboard.
- `getLoading`: Indicates whether the GET request is in progress.
- `getError`: Stores any error received while fetching employee records.
- `postLoading`: Indicates whether the POST request is in progress.
- `postError`: Stores any error received while adding an employee.
- `lastRefreshed`: Stores the time of the last successful GET request.
- `newEmployee`: Stores the latest employee returned by a successful POST request.

# Employee Thunks
File: `src/features/employees/employeeThunks.js`
I have used 'createAsyncThunk' to handle asynchronous API operations.
There are two main thunks:

- `fetchEmployees`: Fetches employee records from the GET API and combines them with locally saved employee records.
- `createEmployee`: Checks for duplicate email addresses, calls the POST API, and saves the returned employee in LocalStorage.
Both operations are handled through Redux rather than making API calls directly from the UI components.

# Employee Slice
File: `src/features/employees/employeeSlice.js`
The employee slice is created using 'createSlice'.
It handles the three states of both API operations:

- `pending`: When an API request starts.
- `fulfilled`: When an API request completes successfully.
- `rejected`: When an API request fails.

Based on these states, the Redux store updates the employee records, loading indicators, and error messages.
This keeps the API-related state in one place and makes it easier to manage from different components.

# API Service
File: `src/services/employeeService.js`
I have kept the Axios API methods in a separate service file:

- `getEmployees()`
- `addEmployee(employeeData)`

This avoids writing API URLs and Axios calls directly inside React components.

# Search, Filters, Sorting and Pagination State
I have maintained search, filtering, sorting, and pagination locally in `EmployeeList.jsx` using React's `useState`.

These values are mainly related to how the user views the employee records. They do not need to be shared across the application, so I kept them outside Redux.

# 7. Routing and Navigation
I have used React Router to navigate between the employee listing and Add Employee pages.
The application has three routes:

`/employees` : Employee listing dashboard 
`/employees/add` : Add Employee form
`/` : Redirects to `/employees`

The Add Employee page provides navigation back to the employee listing page.
Polling is implemented inside `EmployeeList.jsx`, so the interval is cleared when the user navigates to another route.

# 8. Additional Improvements
Apart from the main requirements, I have also implemented some additional features.

- **Reusable Components:** Separate components for DataTable, SearchBar, and Loader.
- **Form Validation:** Formik and Yup for handling and validating form values.
- **Duplicate Submission Protection:** Prevents multiple POST requests while one submission is already in progress.
- **Duplicate Email Check:** Checks existing employee records before adding a new employee.
- **LocalStorage:** Keeps newly added employees available after subsequent GET requests.
- **Responsive UI:** CSS adjustments for desktop and mobile screens.

# 9. Project Structure
src/
├── app/
│   └── store.js
├── components/
│   ├── DataTable.jsx
│   ├── Loader.jsx
│   └── SearchBar.jsx
├── features/
│   └── employees/
│       ├── employeeSlice.js
│       ├── employeeSlice.test.js
│       ├── employeeThunks.js
│       └── employeeThunks.test.js
├── pages/
│   ├── EmployeeList.jsx
│   ├── EmployeeList.css
│   ├── AddEmployee.jsx
│   └── AddEmployee.css
├── services/
│   ├── employeeService.js
│   └── employeeStorage.js
├── App.jsx
└── index.js


# 10. Running the Application
# Prerequisites
- Node.js
- npm

# Install Dependencies
Open the terminal in the project directory and run:
npm install

# Start the Application
npm start

Open the following URL in your browser:
http://localhost:3000

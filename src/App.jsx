import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";
import DashboardLayout from "./layouts/Dashboard_Layout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import SignUp from "./pages/SignUp";
import "./App.css";
import { Navigate, Routes, Route } from "react-router-dom";
import ThemeContext from "./context/ThemeContext";
import { useContext } from "react";
import LoginContext from "./context/LoginContext";
import StudentContext from "./context/StudentContext";

function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function PublicRoute({ isLoggedIn, children }) {
  if (isLoggedIn) {
    return <Navigate to="/students" replace />;
  }

  return children;
}

function App(){
  const { darkMode } = useContext(ThemeContext);
  const { isLoggedIn } = useContext(LoginContext);
  const {
    name,
    age,
    course,
    editingId,
    search,
    debouncedSearch,
    isFormVisible,
    loading,
    error,
    studentsToShow,
    toggleForm,
    setName,
    setAge,
    setCourse,
    setSearch,
    clearSearch,
    saveStudent,
    deleteStudent,
    startEditStudent,
    cancelEdit,
  } = useContext(StudentContext);

  const studentsPage = (
    <>
      <div className="welcome-message route-card">
        <div>
          <h2>Welcome back!</h2>
          <p>Use this page to manage your student records.</p>
        </div>
        <button className="toggle-form-button primary-button" type="button" onClick={toggleForm}>
          {isFormVisible ? "Hide Form" : "Add Student"}
        </button>
      </div>

      {isFormVisible && (
        <StudentForm
          name={name}
          age={age}
          course={course}
          setName={setName}
          setAge={setAge}
          setCourse={setCourse}
          saveStudent={saveStudent}
          editingId={editingId}
          cancelEdit={cancelEdit}
        />
      )}

      {loading && <p className="status-message">Loading students...</p>}
      {error && <p className="status-message error-message">{error}</p>}
      {!loading && !error && (
        <>
          <SearchBar 
            search={search} 
            debouncedSearch={debouncedSearch}
            setSearch={setSearch} 
            clearSearch={clearSearch}
          />
          <StudentList
            students={studentsToShow}
            startEditStudent={startEditStudent}
            deleteStudent={deleteStudent}
          />
        </>
      )}
    </>
  );

  return(
      <div className={darkMode ? "app dark-mode" : "app light-mode"}>
        <Routes>
          <Route
            element={
              <DashboardLayout/>
            }
          >
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/students"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  {studentsPage}
                </ProtectedRoute>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoute isLoggedIn={isLoggedIn}>
                  <Login />
                </PublicRoute>
              }
            />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
  );
}
export default App;

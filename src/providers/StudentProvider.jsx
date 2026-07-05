import { useContext, useEffect, useReducer } from "react";
import LoginContext from "../context/LoginContext";
import StudentContext from "../context/StudentContext";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import useLocalStorage from "../hooks/useLocalStorage";
import studentReducer, {
    initialStudentState,
    studentActionTypes,
} from "../reducers/studentReducer";

function StudentProvider({ children }) {
    const { isLoggedIn } = useContext(LoginContext);
    const [savedStudents, setSavedStudents] = useLocalStorage("students", []);
    const [state, dispatch] = useReducer(
        studentReducer,
        initialStudentState,
        (initialState) => ({
            ...initialState,
            students: savedStudents,
            loading: false,
        })
    );
    const debouncedSearch = useDebounce(state.search, 400);
    const hasSavedStudents = savedStudents.length > 0;
    const shouldFetchStarterStudents = isLoggedIn && !hasSavedStudents;
    const {
        data: fetchedStudents,
        isLoading: isFetchingStudents,
        error: fetchError,
    } = useFetch(shouldFetchStarterStudents ? "/students.json" : null);

    useEffect(() => {
        if (!isLoggedIn) {
            dispatch({ type: studentActionTypes.RESET_STUDENTS });
        }
    }, [isLoggedIn]);

    useEffect(() => {
        if (!isLoggedIn) {
            return;
        }

        if (hasSavedStudents) {
            dispatch({ type: studentActionTypes.LOAD_SUCCESS, payload: savedStudents });
            return;
        }

        if (isFetchingStudents) {
            dispatch({ type: studentActionTypes.LOAD_START });
            return;
        }

        if (fetchError) {
            dispatch({
                type: studentActionTypes.LOAD_ERROR,
                payload: "Failed to fetch students. Please try again later.",
            });
            return;
        }

        if (fetchedStudents) {
            dispatch({ type: studentActionTypes.LOAD_SUCCESS, payload: fetchedStudents });
        }
    }, [fetchError, fetchedStudents, hasSavedStudents, isFetchingStudents, isLoggedIn, savedStudents]);

    useEffect(() => {
        if (isLoggedIn && !state.loading && !state.error) {
            setSavedStudents(state.students);
        }
    }, [isLoggedIn, setSavedStudents, state.error, state.loading, state.students]);

    const filteredStudents = state.students.filter((student) =>
        student.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    const value = {
        ...state,
        debouncedSearch,
        studentsToShow: debouncedSearch ? filteredStudents : state.students,
        toggleForm: () => dispatch({ type: studentActionTypes.TOGGLE_FORM }),
        setName: (value) => dispatch({ type: studentActionTypes.SET_FIELD, field: "name", value }),
        setAge: (value) => dispatch({ type: studentActionTypes.SET_FIELD, field: "age", value }),
        setCourse: (value) => dispatch({ type: studentActionTypes.SET_FIELD, field: "course", value }),
        setSearch: (value) => dispatch({ type: studentActionTypes.SET_SEARCH, payload: value }),
        saveStudent: () => dispatch({ type: studentActionTypes.SAVE_STUDENT }),
        deleteStudent: (id) => dispatch({ type: studentActionTypes.DELETE_STUDENT, payload: id }),
        startEditStudent: (student) => dispatch({ type: studentActionTypes.START_EDIT, payload: student }),
        cancelEdit: () => dispatch({ type: studentActionTypes.CANCEL_EDIT }),
        clearSearch: () => dispatch({ type: studentActionTypes.CLEAR_SEARCH })
    };

    return (
        <StudentContext.Provider value={value}>
            {children}
        </StudentContext.Provider>
    );
}

export default StudentProvider;

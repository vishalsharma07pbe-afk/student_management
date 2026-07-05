export const initialStudentState = {
    students: [],
    name: "",
    age: "",
    course: "",
    editingId: null,
    search: "",
    isFormVisible: false,
    loading: true,
    error: null,
};

export const studentActionTypes = {
    LOAD_START: "LOAD_START",
    LOAD_SUCCESS: "LOAD_SUCCESS",
    LOAD_ERROR: "LOAD_ERROR",
    RESET_STUDENTS: "RESET_STUDENTS",
    TOGGLE_FORM: "TOGGLE_FORM",
    SET_FIELD: "SET_FIELD",
    SET_SEARCH: "SET_SEARCH",
    SAVE_STUDENT: "SAVE_STUDENT",
    DELETE_STUDENT: "DELETE_STUDENT",
    START_EDIT: "START_EDIT",
    CANCEL_EDIT: "CANCEL_EDIT",
    CLEAR_SEARCH: "CLEAR_SEARCH",
};

function studentReducer(state, action) {
    switch (action.type) {
        case studentActionTypes.LOAD_START:
            return { ...state, loading: true, error: null };

        case studentActionTypes.LOAD_SUCCESS:
            return { ...state, students: action.payload, loading: false };

        case studentActionTypes.LOAD_ERROR:
            return { ...state, error: action.payload, loading: false };

        case studentActionTypes.RESET_STUDENTS:
            return {
                ...state,
                students: [],
                isFormVisible: false,
                loading: false,
                error: null,
            };

        case studentActionTypes.TOGGLE_FORM:
            return { ...state, isFormVisible: !state.isFormVisible };

        case studentActionTypes.SET_FIELD:
            return { ...state, [action.field]: action.value };

        case studentActionTypes.SET_SEARCH:
            return { ...state, search: action.payload };

        case studentActionTypes.SAVE_STUDENT: {
            if (state.editingId !== null) {
                return {
                    ...state,
                    students: state.students.map((student) =>
                        student.id === state.editingId
                            ? { ...student, name: state.name, age: state.age, course: state.course }
                            : student
                    ),
                    name: "",
                    age: "",
                    course: "",
                    editingId: null,
                };
            }

            return {
                ...state,
                students: [
                    ...state.students,
                    { id: Date.now(), name: state.name, age: state.age, course: state.course },
                ],
                name: "",
                age: "",
                course: "",
            };
        }

        case studentActionTypes.DELETE_STUDENT: {
            const isEditingDeletedStudent = state.editingId === action.payload;

            return {
                ...state,
                students: state.students.filter((student) => student.id !== action.payload),
                name: isEditingDeletedStudent ? "" : state.name,
                age: isEditingDeletedStudent ? "" : state.age,
                course: isEditingDeletedStudent ? "" : state.course,
                editingId: isEditingDeletedStudent ? null : state.editingId,
            };
        }

        case studentActionTypes.START_EDIT:
            return {
                ...state,
                editingId: action.payload.id,
                name: action.payload.name,
                age: action.payload.age,
                course: action.payload.course,
                isFormVisible: true,
            };

        case studentActionTypes.CANCEL_EDIT:
            return {
                ...state,
                name: "",
                age: "",
                course: "",
                editingId: null,
            };

        case studentActionTypes.CLEAR_SEARCH:
            return {
                ...state,
                search: "",
            };

        default:
            return state;
    }
}

export default studentReducer;

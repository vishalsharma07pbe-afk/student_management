import StudentCard from "./StudentCard";

function StudentList({ students, startEditStudent, deleteStudent }) {
    return(
        <div className="student-list">
            <div className="list-heading">
                <h2>Student List</h2>
                <h4>Total Students: {students.length}</h4>
            </div>
            <div className="card-grid">
                {students.map((student) => (
                    <StudentCard
                        key={student.id}
                        student={student}
                        startEditStudent={startEditStudent}
                        deleteStudent={deleteStudent}
                    />
                ))}
                {students.length === 0 && <p className="empty-message">No students found.</p>}
            </div>
        </div>
    );
}
export default StudentList;

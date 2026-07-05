function StudentCard({ student, startEditStudent, deleteStudent }) {
    return(
        <div className="student-card">
            <h3>{student.name}</h3>
            <p><span>Age:</span> {student.age}</p>
            <p><span>Course:</span> {student.course}</p>
            <div className="card-actions">
                <button className="edit-button" onClick={() => startEditStudent(student)}>Edit</button>
                <button className="delete-button" onClick={() => deleteStudent(student.id)}>Delete</button>
            </div>
        </div>
    );
}
export default StudentCard;

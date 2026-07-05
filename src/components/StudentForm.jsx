function StudentForm({ name, age, course, setName, setAge, setCourse, saveStudent, editingId, cancelEdit }) {
    return(
        <div className="student-form">
            <h2>{editingId !== null ? 'Edit Student' : 'Add Student'}</h2>
            <div className="form-row">
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
                <input type="text" placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
            </div>
            <div className="form-actions">
                <button className="primary-button" onClick={saveStudent} disabled={!name || !age || !course}>{editingId !== null ? 'Update Student' : 'Add Student'}</button>
                {editingId !== null && <button className="secondary-button" onClick={cancelEdit} >Cancel</button>}
            </div>
        </div>
    );
}
export default StudentForm;

import CustomInput from './CustomInput';
import { useRef, useEffect, use } from 'react';

function StudentForm({ name, age, course, setName, setAge, setCourse, saveStudent, editingId, cancelEdit }) {
    const nameRef = useRef(null);
    const ageRef = useRef(null);
    const courseRef = useRef(null);

    useEffect(() => {
        if (editingId !== null) {
            nameRef.current.focus();
        } else {
            nameRef.current.focus();
        }
        if (!ageRef.current) {
            ageRef.current.focus();
        }
        if (!courseRef.current) {
            courseRef.current.focus();
        }
    }, [editingId]);

    return(
        <div className="student-form">
            <h2>{editingId !== null ? 'Edit Student' : 'Add Student'}</h2>
            <div className="form-row">
                <CustomInput ref={nameRef} type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <CustomInput ref={ageRef} type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
                <CustomInput ref={courseRef} type="text" placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
            </div>
            <div className="form-actions">
                <button className="primary-button" onClick={saveStudent} disabled={!name || !age || !course}>{editingId !== null ? 'Update Student' : 'Add Student'}</button>
                {editingId !== null && <button className="secondary-button" onClick={cancelEdit} >Cancel</button>}
            </div>
        </div>
    );
}
export default StudentForm;

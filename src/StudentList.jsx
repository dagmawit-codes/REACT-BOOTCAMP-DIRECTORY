import StudentCard from "./StudentCard";

function StudentList(props) {
  return (
    <div className="student-list">
      {props.students.length === 0 ? (
        <p>Student not found.</p>
      ) : (
        props.students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            email={student.email}
            course={student.course}
            id={student.id}
            image={student.image}
          />
        ))
      )}
    </div>
  );
}

export default StudentList;

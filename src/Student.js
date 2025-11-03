import './Student.css';

function Student(props) {
  return (
    <div className="student-card">
      <h2>Student Name: {props.name}</h2>
      <p>Course: {props.course}</p>
      <p>Status: {props.status}</p>
    </div>
  );
}

export default Student;

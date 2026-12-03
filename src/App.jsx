import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import "./App.css";
import students from "./data/students";
import Footer from "./components/Footer";
import { useState } from "react";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [showform, setShowForm] = useState(false);
  const [studentList, setStudentList] = useState(students);
  const [editStudent, setEditStudent] = useState(null);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");
  const [mob, setMob] = useState("");
  const [city, setCity] = useState("");
  const [img, setImg] = useState("");


  // const filteredStudents = students.filter((student) => {
  //   return student.name.toLowerCase().includes(search.toLowerCase());
  // });

  const filteredStudents = studentList.filter((student)=>{
    return (student.name || "").toLowerCase().includes(search.toLowerCase());
  });

  const handleView = (id) => {
    console.log("Clicked Student Id:", id);
    console.log("All Students:", students);
    const student = students.find((item) => item.id === id);
    // console.log("Selected Student:", student);
    setSelectedStudent(student);
  };

  const handleEdit = (id) => {
    const student = studentList.find((item) => item.id === id);
    setEditStudent(student);
  }

  const handleUpdateStudent =() =>{
    const updateStudents = studentList .map((student) => {
      if(student.id === editStudent.id){
        return editStudent;
      }
      return student
    });
    setStudentList(updateStudents)
    setEditStudent(null);

    alert("Student Update Successfully")

  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      const updatedStudents = studentList.filter(
        (student) => student.id !==id
      );

      setStudentList(updatedStudents);

      // Close profile if deleted student was selected
      if (selectedStudent && selectedStudent.id === id){
        setSelectedStudent(null);
      }

      alert("Student deleted successfully");
    }
  };


  const handleClose = () => {
    setSelectedStudent(null);
  };

  const handleAddStudent = () =>{
    const newStudent={
      id: Date.now,
      name: name,
      course: course,
      email: email,
      mob: mob,
      city: city,
      img: img ? URL.createObjectURL(img) : "/images/default.png"

    };

    setStudentList([...studentList, newStudent]);
    setName("");
    setCourse("");
    setEmail("");
    setMob("");
    setCity("");
    setImg("");

    setShowForm(false);
  }

  return(
    <>
    <div>
      <Header /> 
      
      <div className="add-button">
        <button className="add-student-btn" onClick={() => {console.log("add student"); setShowForm(true)}}>
          Add new student
        </button><br /><br />
      </div>


      {showform && (
        <div className="student-form">
          <h2>Add New Student</h2><br />
          <input type="text" 
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}/><br /><br />

          <input type="text" 
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)} /><br /><br />

          <input type="email"
          placeholder="Enter email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}/><br /><br />

          <input type="number"
          placeholder="Enter mobile no" 
          value={mob}
          onChange={(e) => setMob(e.target.value)}/><br /><br />

          <input type="text" 
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}/><br /><br />

          <div className="image">
            <input type="file"
            accept="image/*" 
            onChange={(e) => setImg(e.target.files[0])}/>
          </div>

          <div className="button-group">
            <button onClick={handleAddStudent}>Add student</button>
            <button onClick={() => setShowForm(false)}>Cancel</button>
          </div>

        </div>
      )}

      {editStudent && (
        <div className="student-form">
          <h2>Edit Student Details</h2><br />

          <input type="text" placeholder="Student name"
          value={editStudent.name}
          onChange={(e)=> setEditStudent({...editStudent,name:e.target.value})} />

          <input type="text"  placeholder="Course"
          value={editStudent.course}
          onChange={(e)=> setEditStudent({...editStudent,course:e.target.value})}/>

          <input type="email"  placeholder="Email"
          value={editStudent.email}
          onChange={(e)=> setEditStudent({...editStudent,email:e.target.value})}/>

          <input type="number"  placeholder="Mobile no"
          value={editStudent.mob}
          onChange={(e)=> setEditStudent({...editStudent,mob:e.target.value})}/>

          <input type="text"  placeholder="City"
          value={editStudent.city}
          onChange={(e)=> setEditStudent({...editStudent,city:e.target.value})}/>
          
          <input type="text"  placeholder="Image"
          value={editStudent.img}
          onChange={(e)=> setEditStudent({...editStudent,img:e.target.value})}/><br /><br />

          <label>Update Student Image</label><br />

          <div className="file-upload">
            <input type="file"
            accept="image/*"
            onChange={(e)=>setEditStudent({...editStudent,img:e.target.files[0] ? URL.createObjectURL(e.target.files[0]):editStudent.img})} />
          </div>
          
          <img src={editStudent.img} alt={editStudent.name}
          width="100" /><br /><br />
          
          <div className="update-cancel">
            <button onClick={handleUpdateStudent}>Update Student</button>

            <button onClick={() => setEditStudent(null)}>Cancel</button>
          </div>

        </div>
      )}

      <input type="search" 
      className="search-input"
      placeholder="Search student"
      value={(search)}
      onChange = {(e) => setSearch(e.target.value)} />

      <div className="Student-container">
        {filteredStudents.map((student) => (
          
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            course={student.course}
            email={student.email}
            mob={student.mob}
            city={student.city}
            img={student.img}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        ))}
      </div>
        
      {filteredStudents.length === 0 && (
        <h3>No student found</h3>
      )}

      {selectedStudent && (
        <div className="Profile-details">
          <h2>Student Full Details</h2>

          <img src={selectedStudent.img} alt={selectedStudent.name} />
        
          <h3>{selectedStudent.name}</h3><br />
          <p>Student Id: {selectedStudent.id}</p>
          <p>Course: {selectedStudent.course}</p>
          <p>Email: {selectedStudent.email}</p>
          <p>Mob No: {selectedStudent.mob}</p>
          <p>City: {selectedStudent.city}</p><br />

          <button onClick={handleClose}>Close Profile</button>

        </div>
      )}

    </div> 
    <Footer />
    </>
  );
}
export default App;


          
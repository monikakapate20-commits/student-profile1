
function StudentCard(props){
    return(
        <div className="student-card">
           <img src={props.img} alt={props.name} />
           <h2>{props.name}</h2>
           <p>Course: {props.course}</p>
           <p>Email: {props.email}</p>
           <p>Mob No: {props.mob}</p>
           <p>City: {props.city}</p>
            
            <div className="space">
             <button onClick={()=>props.onView(props.id)}>View Profile</button>
             <button onClick={()=>props.onEdit(props.id)}>Edit Student</button>
             <button onClick={()=>props.onDelete(props.id)}>Delete Student</button>
            </div>
            
        </div>
    );
}
export default StudentCard;
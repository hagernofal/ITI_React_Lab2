import  { useState } from 'react';
const Child1 = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState("");

  const handleSubmit = () => {
    if (taskText.trim() === "") return; 
    onAddTask(taskText); 
    setTaskText("");
  };

  return (
    <div style={{ maxWidth: "800px", backgroundColor:"blueviolet", 
                  color: "white", padding: "25px", paddingRight: "50px",
                  borderRadius: "10px" , margin: "20px", textAlign: "right",
                  marginTop: "0px"}
                }>
                  
      <h1 style={{marginBottom: "20px",fontSize: "44px",fontWeight: "bold"}}>To-Do App!</h1>
      <h3 style={{fontWeight:'bold'}}>Add New To-Do</h3>
      <input type="text" placeholder="Enter New Task..." value={taskText} onChange={(e) => setTaskText(e.target.value)}
      style={
        {
          width: "100%",
          marginTop: "20px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          padding: "10px",
          backgroundColor: "#f9f9f9",
          color: "#333",
        }
          }/><br/><br/>
      <button style={
        { 
          fontWeight: "bold",
          border: "1px solid #ccc",
          borderRadius: "5px",
          padding: "10px",
          cursor: "pointer",
        }
      } onClick={handleSubmit}>Add</button>
    </div>
  )
}
export default Child1;

const Child2 = ({ todos, onDeleteTask, onToggleTask }) => {
    return (
        <div style={{
            maxWidth: "800px", backgroundColor: "grey",
            color: "white", padding: "20px", borderRadius: "10px",
            margin: "20px", textAlign: "center"
        }
        }>
            <h1 style={{ marginBottom: "20px", fontSize: "24px" }}>Let's Get Some Work Done!</h1>
            <ul style={{ listStyleType: "none", padding: 0 }}>
                {todos.map(todo => (
                    <li key={todo.id} style={{
                        color: "#464444",
                        fontSize: "18px",
                        fontWeight: "bold",
                        fontFamily: "Arial, sans-serif",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "10px",
                        padding: "10px",
                        backgroundColor: todo.completed ? "#d4edda" : "#ffffff",
                        borderRadius: "5px",
                        textDecoration: todo.completed ? "line-through" : "none"
                    }}>
                        <span>{todo.text}</span>
                        <div>
                            <button onClick={() => onToggleTask(todo.id)} style={{
                                
                                marginRight: "10px",
                                padding: "5px 10px",
                                border: "none",
                                borderRadius: "5px",
                                backgroundColor: todo.completed ? "#eff232" : "#0dc832",
                                color: "white",
                                cursor: "pointer"
                            }}>
                                {todo.completed ? "Undo" : "Complete"}
                            </button>
                            <button onClick={() => onDeleteTask(todo.id)} style={{
                                padding: "5px 10px",
                                border: "none",
                                borderRadius: "5px",
                                backgroundColor: "#e72626",
                                color: "white",
                                cursor: "pointer"
                            }}>
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default Child2;
import Child1 from "./Child1"
import Child2 from "./Child2"
import { useState } from "react"
const Parent = () => {

  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build a To-Do App", completed: true }
  ]);

  const addTodo = (taskText) => {
    const newTodo = {
      id: Date.now(), 
      text: taskText,
      completed: false
    };
    setTodos(todos => [...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
  };

  const toggleComplete = (id) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100 p-4 mt-0">
      <div className="w-full max-w-[800px]">
        <Child1 onAddTask={addTodo}/>
        <Child2 
          todos={todos} 
          onDeleteTask={deleteTodo} 
          onToggleTask={toggleComplete}
        />
      </div>
    </div>
  )
}
export default Parent

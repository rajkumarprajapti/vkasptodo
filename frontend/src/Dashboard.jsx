import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Dashboard = () => {

      const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // for edit our stateee
    const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState('');

  const navigate = useNavigate();

   const token = localStorage.getItem('token');
  const config = { headers: { Authorization: token } };


   useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      fetchTodos();
    }
  }, [token, navigate]);
    // Fetch Todos backend se jo aa rhii hai 
 const fetchTodos = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/todos', config);
      setTodos(res.data);
    } catch (err) {
      console.error("Fetch Error", err);
 
    }
  };

  // Add Todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) {
        alert("Input khali hai!");
        return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/todos', { text: newTodo }, config);
      setTodos([res.data, ...todos]);
      setNewTodo('');
         alert(" Task Added Successfully!"); // Success message (Optional)
    } catch (err) {
      console.error(err);
      alert(" Task Add Nahi Hua! Console check karein.");
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    // Confirm box taaki galti se delete na ho
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`, config);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      console.error(err);
      alert(" Delete Failed!");
    }
  };

  // Toggle Complete 
  const toggleComplete = async (id, currentStatus) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/todos/${id}`, 
        { isCompleted: !currentStatus }, 
        config
      );
      setTodos(todos.map(todo => todo._id === id ? res.data : todo));
    } catch (err) {
      console.error(err);
      alert(" Update Failed!");
    }
  };

  // Start Editing
  const startEditing = (id, currentText) => {
    setEditingId(id);
    setEditedText(currentText);
  };

  // Save Edit ke liye
  const saveEdit = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/todos/${id}`, 
        { text: editedText }, 
        config
      );
      setTodos(todos.map(todo => todo._id === id ? res.data : todo));
      setEditingId(null); 
    } catch (err) {
      console.error(err);
      alert(" Edit Save Failed!");
    }
  };

  // Cancel Edit krne ke lieu
  const cancelEdit = () => {
    setEditingId(null);
    setEditedText('');
  };

  // Logout krerne ke luie
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
  
  
    return (
        <div>
            <div>
                <div>
                    <h2>My Todo Dashboard  task
                    
                    </h2>
                    <button onClick={logout}>Logout </button>
                </div>
                <form onSubmit={addTodo}>
                    <input type='text' placeholder="enterr your new task " value={newTodo}    onChange={(e) => setNewTodo(e.target.value)} />
                      <button type="submit" >Add Task</button>
                </form>

          <ul>
          {todos.length === 0 ? <p >no task</p> : null}
          
          {todos.map(todo => (
            <li key={todo._id} >
              {editingId === todo._id ? (
                // --- EDIT MODE ---
                <div >
                  <input 
                    type="text" 
                    value={editedText} 
                    onChange={(e) => setEditedText(e.target.value)}
                                     />
                  <div >
                    <button onClick={() => saveEdit(todo._id)} >Save</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                // --- NORMAL MODE ---
                <>
                  <div>
                    <input 
                      type="checkbox" 
                      checked={todo.isCompleted} 
                      onChange={() => toggleComplete(todo._id, todo.isCompleted)}
                      
                    />
                    <span >
                      {todo.text}
                    </span>
                  </div>

                  <div >
                    <button onClick={() => startEditing(todo._id, todo.text)} >Edit</button>
                    <button onClick={() => deleteTodo(todo._id)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
        
            </div>
        </div>
    )

}

export default Dashboard;
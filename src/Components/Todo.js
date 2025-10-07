import React, { useEffect, useState } from "react";

function List() {
  const [todoList, setTodoList] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [todosPerPage, setTodoPerpage] = useState(10);

  useEffect(() => {
    fetchTodosList();
  }, []);

  const fetchTodosList = () => {
    fetch(" https://dummyjson.com/todos ")
    
      // https://dummyjson.com/todos?limit=30&skip=0
      // fetch("http://192.168.1.12/catalogue/api/user/getAllProfile")
      .then((result) => result.json())
      .then((resp) => {
        console.log("Fetched todos:", resp.todos);
        setTodoList(resp.todos);
      });
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTask.trim() === "") return;

    const newTodo = {
      id: todoList.length + 1,
      todo: newTask,
      completed: false,
    };
    setTodoList([...todoList, newTodo]);
    setNewTask("");
  };

  const toggleComplete = (id) => {
    const updatedList = todoList.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setTodoList(updatedList);
  };

  const deleteTask = (id) => {
    const updatedList = todoList.filter((item) => item.id !== id);
    setTodoList(updatedList);
  };

  // Pagination logic
  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = todoList.slice(indexOfFirstTodo, indexOfLastTodo);
  const totalPages = Math.ceil(todoList.length / todosPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleOptionValue = (e) => {
    const value = parseInt(e.target.value);
    setTodoPerpage(value);
    setCurrentPage(1);
  };

  return (
    <section className="vh-100 bg-light">
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col-lg-9 col-xl-7">
            <div className="card rounded-3 shadow-sm">
              <div className="card-body p-4">
                <h4 className="text-center my-3 pb-3 fw-bold">To Do App</h4>

                {/* Add Task Form */}
                <form
                  className="row g-3 justify-content-center align-items-center mb-4"
                  onSubmit={handleAddTask}
                >
                  <div className="col-12">
                    <input
                      type="text"
                      id="form1"
                      className="form-control"
                      placeholder="Enter a task here"
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                    />
                  </div>

                  <div className="col-6 text-end">
                    <button type="submit" className="btn btn-primary w-100">
                      Save
                    </button>
                  </div>

                  <div className="col-6 text-start">
                    <button
                      type="button"
                      className="btn btn-warning w-100"
                      onClick={fetchTodosList}
                    >
                      Get tasks
                    </button>
                  </div>
                </form>

                {/* Todo Table */}
                <div className="table-responsive">
                  <table className="table table-bordered table-hover">
                    <thead className="table-light">
                      <tr>
                        <th scope="col">No.</th>
                        <th scope="col">Todo item</th>
                        <th scope="col">Status</th>
                        <th scope="col" className="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTodos.map((item) => (
                        <tr key={item.id}>
                          <th scope="row">{item.id}</th>
                          <td>{item.todo}</td>
                          <td>
                            {item.completed ? "Completed" : "Not completed"}
                          </td>
                          <td className="d-flex gap-2 justify-content-center">
                            <div className="form-check form-switch">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                checked={item.completed}
                                onChange={() => toggleComplete(item.id)}
                              />
                            </div>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => deleteTask(item.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination + Select */}
                <div className="d-flex justify-content-between align-items-center mt-4">
                  {/* Pagination */}
                  <nav>
                    <ul className="pagination mb-0">
                      {[...Array(totalPages)].map((_, index) => (
                        <li
                          key={index}
                          className={`page-item ${currentPage === index + 1 ? "active" : ""
                            }`}
                        >
                          <button
                            className="page-link"
                            onClick={() => paginate(index + 1)}
                          >
                            {index + 1}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {/* Select per page */}
                  <div>
                    <select
                      className="form-select w-auto"
                      name="todoperpage"
                      id="todoperpage"
                      onChange={handleOptionValue}
                      value={todosPerPage}
                    >
                      <option value={10}>10</option>
                      <option value={15}>15</option>
                      <option value={20}>20</option>
                      <option value={25}>25</option>
                      <option value={30}>30</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default List;








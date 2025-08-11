import React, { useState, useEffect } from "react";
import { fetchTodos } from "../api/todoApi";
import "./TodoList.css";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(5);

  // 할 일 목록을 가져오는 함수
  const loadTodos = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchTodos(limit);
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 컴포넌트 마운트 시 데이터 로드
  useEffect(() => {
    loadTodos();
  }, [limit]);

  // 새로고침 버튼 핸들러
  const handleRefresh = () => {
    loadTodos();
  };

  // 개수 변경 핸들러
  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
  };

  // 할 일 완료 상태 토글
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  if (loading) {
    return (
      <div className="todo-container">
        <div className="loading-spinner" data-testid="loading-spinner">
          <div className="spinner"></div>
          <p>Loading todos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="todo-container">
        <div className="error-message" data-testid="error-message">
          <h3>❌ Error occurred</h3>
          <p>{error}</p>
          <button onClick={handleRefresh} className="retry-btn">
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h2 className="todo-title">📝 Todo List</h2>
        <p className="todo-subtitle">From JSONPlaceholder API</p>

        <div className="todo-controls">
          <div className="limit-controls">
            <label>Show: </label>
            {[3, 5, 8, 10].map((num) => (
              <button
                key={num}
                onClick={() => handleLimitChange(num)}
                className={`limit-btn ${limit === num ? "active" : ""}`}
                data-testid={`limit-${num}`}
              >
                {num}
              </button>
            ))}
          </div>

          <button
            onClick={handleRefresh}
            className="refresh-btn"
            data-testid="refresh-btn"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="todo-list" data-testid="todo-list">
        {todos.length === 0 ? (
          <div className="empty-state" data-testid="empty-state">
            <p>No todos found</p>
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
              data-testid={`todo-item-${todo.id}`}
            >
              <div className="todo-content">
                <div className="todo-header-info">
                  <span className="todo-id">#{todo.id}</span>
                  <span className="todo-user">User {todo.userId}</span>
                </div>

                <h4 className="todo-title-text">{todo.title}</h4>

                <div className="todo-status">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`status-btn ${
                      todo.completed ? "completed" : "pending"
                    }`}
                    data-testid={`toggle-${todo.id}`}
                  >
                    {todo.completed ? "✅ Completed" : "⏳ Pending"}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="todo-footer">
        <p className="todo-count" data-testid="todo-count">
          Showing {todos.length} todo{todos.length !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}

export default TodoList;

import React from "react";
import Count from "./count/Count";
import TodoList from "./api/TodoList";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Hello World</h1>
        <p>React + Vitest 테스트 환경</p>
        <button onClick={() => alert("Hello!")}>클릭해보세요</button>
      </header>

      {/* 무지개 카운터 컴포넌트 */}
      <Count />

      {/* API 데이터 가져오기 컴포넌트 */}
      <TodoList />
    </div>
  );
}

export default App;

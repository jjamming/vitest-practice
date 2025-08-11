// API 호출 함수들
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * 할 일 목록을 가져오는 API 함수
 * @param {number} limit - 가져올 할 일의 개수 (기본값: 5)
 * @returns {Promise<Array>} 할 일 목록
 */
export const fetchTodos = async (limit = 5) => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos?_limit=${limit}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching todos:", error);
    throw error;
  }
};

/**
 * 특정 할 일을 가져오는 API 함수
 * @param {number} id - 할 일 ID
 * @returns {Promise<Object>} 할 일 객체
 */
export const fetchTodoById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching todo ${id}:`, error);
    throw error;
  }
};

/**
 * 사용자 정보를 가져오는 API 함수
 * @param {number} userId - 사용자 ID
 * @returns {Promise<Object>} 사용자 객체
 */
export const fetchUserById = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching user ${userId}:`, error);
    throw error;
  }
};

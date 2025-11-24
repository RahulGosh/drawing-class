import axios from "axios";

// Correct Base URL (NO trailing slash)
const BASE_URL = "https://drawing-class-def35-default-rtdb.firebaseio.com";

// ---------------- USERS CRUD ----------------

// Add User
export const addUser = async (user) => {
  try {
    await axios.post(`${BASE_URL}/users.json`, user);
    console.log("User added successfully!");
  } catch (error) {
    console.error("Error adding user:", error);
  }
};

// Fetch Users
export const getUsers = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/users.json`);
    return response.data
      ? Object.entries(response.data).map(([id, user]) => ({ id, ...user }))
      : [];
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

// Delete User
export const deleteUser = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/users/${id}.json`);
    console.log("User deleted successfully!");
  } catch (error) {
    console.error("Error deleting user:", error);
  }
};

// Update User
export const updateUser = async (id, newUserData) => {
  try {
    await axios.put(`${BASE_URL}/users/${id}.json`, newUserData);
    console.log("User updated successfully!");
  } catch (error) {
    console.error("Error updating user:", error);
  }
};

// ---------------- JOINED STUDENTS CRUD ----------------

// Add Joined Student
export const addJoinedStudent = async (student) => {
  try {
    await axios.post(`${BASE_URL}/joined_students.json`, student);
    console.log("Student joined successfully!");
  } catch (error) {
    console.error("Error joining student:", error);
  }
};

// Fetch Joined Students
export const getJoinedStudents = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/joined_students.json`);
    return response.data
      ? Object.entries(response.data).map(([id, student]) => ({
          id,
          ...student,
        }))
      : [];
  } catch (error) {
    console.error("Error fetching joined students:", error);
    return [];
  }
};

// Delete Joined Student
export const deleteJoinedStudent = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/joined_students/${id}.json`);
    console.log("Student deleted successfully!");
  } catch (error) {
    console.error("Error deleting student:", error);
  }
};

// Update Joined Student
export const updateJoinedStudent = async (id, updatedStudent) => {
  try {
    await axios.put(
      `${BASE_URL}/joined_students/${id}.json`,
      updatedStudent
    );
    console.log("Student updated successfully!");
  } catch (error) {
    console.error("Error updating student:", error);
  }
};
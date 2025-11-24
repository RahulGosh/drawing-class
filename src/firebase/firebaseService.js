import axios from "axios";

const BASE_URL = "https://drawing-class-def35-default-rtdb.firebaseio.com";

// ---------------- USERS CRUD ----------------
export const addUser = async (user) => {
  try {
    await axios.post(`${BASE_URL}/users.json`, user);
    console.log("User added successfully!");
  } catch (error) {
    console.error("Error adding user:", error);
  }
};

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

export const deleteUser = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/users/${id}.json`);
    console.log("User deleted successfully!");
  } catch (error) {
    console.error("Error deleting user:", error);
  }
};

export const updateUser = async (id, newUserData) => {
  try {
    await axios.put(`${BASE_URL}/users/${id}.json`, newUserData);
    console.log("User updated successfully!");
  } catch (error) {
    console.error("Error updating user:", error);
  }
};

// ---------------- JOINED STUDENTS CRUD ----------------
export const addJoinedStudent = async (student, originalUserId = null) => {
  try {
    const studentWithReference = {
      ...student,
      originalUserId: originalUserId // Link to original user
    };
    await axios.post(`${BASE_URL}/joined_students.json`, studentWithReference);
    console.log("Student joined successfully!");
  } catch (error) {
    console.error("Error joining student:", error);
  }
};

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

export const deleteJoinedStudent = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/joined_students/${id}.json`);
    console.log("Student deleted successfully!");
  } catch (error) {
    console.error("Error deleting student:", error);
  }
};

export const updateJoinedStudent = async (id, updatedStudent) => {
  try {
    await axios.put(`${BASE_URL}/joined_students/${id}.json`, updatedStudent);
    console.log("Student updated successfully!");
  } catch (error) {
    console.error("Error updating student:", error);
  }
};

// New function to sync user updates to joined students
export const syncUserToJoinedStudents = async (userId, userData) => {
  try {
    const joinedStudents = await getJoinedStudents();
    const correspondingJoinedStudent = joinedStudents.find(
      student => student.originalUserId === userId
    );
    
    if (correspondingJoinedStudent) {
      const updatedJoinedStudent = {
        ...correspondingJoinedStudent,
        studentName: userData.studentName,
        age: userData.age,
        // Sync other relevant fields
        grade: userData.grade || correspondingJoinedStudent.grade,
        parentsName: userData.parentsName || correspondingJoinedStudent.parentsName,
        contactNo: userData.contactNo || correspondingJoinedStudent.contactNo,
      };
      await updateJoinedStudent(correspondingJoinedStudent.id, updatedJoinedStudent);
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error syncing user to joined students:", error);
    return false;
  }
};

// Function to find joined student by original user ID
export const findJoinedStudentByUserId = async (userId) => {
  try {
    const joinedStudents = await getJoinedStudents();
    return joinedStudents.find(student => student.originalUserId === userId);
  } catch (error) {
    console.error("Error finding joined student:", error);
    return null;
  }
};
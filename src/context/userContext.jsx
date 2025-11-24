import { createContext, useState, useEffect } from "react";
import PropTypes from "prop-types"; // Import PropTypes
import { addUser, getUsers, deleteUser, updateUser } from "../firebase/firebaseService";

// Create UserContext
export const UserContext = createContext();

// Provider Component
export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  const handleAddUser = async (user) => {
    try {
      // Add user to Firebase
      await addUser(user);
      
      // Optionally update local state
      setUsers((prevUsers) => [...prevUsers, user]);
      
      console.log("User registered successfully in Firebase!");
      return true;
    } catch (error) {
      console.error("Error in handleAddUser:", error);
      return false;
    }
  };

  const handleDeleteUser = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };

  const handleUpdateUser = async (id, newUserData) => {
    await updateUser(id, newUserData);
    fetchUsers();
  };

  return (
    <UserContext.Provider value={{ users, handleAddUser, handleDeleteUser, handleUpdateUser }}>
      {children}
    </UserContext.Provider>
  );
};

// Validate the 'children' prop using PropTypes
UserProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

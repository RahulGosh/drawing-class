import { useState, useEffect } from "react";
import {
  getUsers,
  deleteUser,
  updateUser,
  syncUserToJoinedStudents,
  getJoinedStudents,
  addJoinedStudent
} from "../firebase/firebaseService";
import JoinedStudent from "../components/joinedStudent";
import { Users, Edit2, Trash2, UserPlus, X, Search, Phone, Calendar, User, Eye } from "lucide-react";

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [joinedStudents, setJoinedStudents] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedStudentDetails, setSelectedStudentDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch users and joined students when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      const [usersData, joinedStudentsData] = await Promise.all([
        getUsers(),
        getJoinedStudents()
      ]);
      setUsers(usersData);
      setJoinedStudents(joinedStudentsData);
    };
    fetchData();
  }, []);

  // Check if a student is already in joined students
  const isStudentAdded = (studentName, userId = null) => {
    return joinedStudents.some(student => 
      student.studentName?.toLowerCase() === studentName?.toLowerCase() ||
      student.originalUserId === userId
    );
  };

  const handleAddStudentFromUserTable = async (user) => {
    if (!isStudentAdded(user.studentName, user.id)) {
      // Add to joined students with reference to original user
      await addJoinedStudent({
        studentName: user.studentName,
        age: user.age,
        grade: "", // You can set default values or leave empty
        joinedDate: new Date().toISOString().split('T')[0], // Today's date
        fees: "", // Default fee
        parentsName: user.parentsName,
        contactNo: user.contactNo,
      }, user.id); // Pass the original user ID
      
      // Refresh joined students
      const updatedJoinedStudents = await getJoinedStudents();
      setJoinedStudents(updatedJoinedStudents);
    }
    
    // Set as selected student (this will trigger the form in JoinedStudents)
    setSelectedStudent(user);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await deleteUser(id);
      setUsers(users.filter((user) => user.id !== id));
      
      // Also remove from joined students if exists
      const joinedStudent = joinedStudents.find(student => student.originalUserId === id);
      if (joinedStudent) {
        await deleteJoinedStudent(joinedStudent.id);
        const updatedJoinedStudents = await getJoinedStudents();
        setJoinedStudents(updatedJoinedStudents);
      }
    }
  };

  const handleEdit = (user) => {
    setIsEditing(true);
    setEditingUser(user);
  };

  const handleUpdate = async () => {
    await updateUser(editingUser.id, editingUser);
    
    // Sync the changes to joined students
    await syncUserToJoinedStudents(editingUser.id, editingUser);
    
    // Update local state
    setUsers(users.map((user) => (user.id === editingUser.id ? editingUser : user)));
    
    // Refresh joined students data
    const updatedJoinedStudents = await getJoinedStudents();
    setJoinedStudents(updatedJoinedStudents);
    
    setIsEditing(false);
    setEditingUser(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingUser({ ...editingUser, [name]: value });
  };

  const handleViewDetails = (user) => {
    setSelectedStudentDetails(user);
    setIsDetailsModalOpen(true);
  };

  const filteredUsers = users.filter(user =>
    user.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.parentsName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.contactNo?.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Student Registry
              </h1>
              <p className="text-gray-600 text-sm mt-1">Manage all registered students</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide">Total Students</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">{users.length}</p>
                </div>
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Users className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide">Active</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">{users.length}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <UserPlus className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, parent, or contact..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Edit Modal */}
        {isEditing && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <Edit2 className="w-6 h-6 text-white" />
                  <h2 className="text-xl font-bold text-white">Edit Student</h2>
                </div>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditingUser(null);
                  }}
                  className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Student Name
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={editingUser?.studentName || ""}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Age
                  </label>
                  <input
                    type="text"
                    name="age"
                    value={editingUser?.age || ""}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Parent's Name
                  </label>
                  <input
                    type="text"
                    name="parentsName"
                    value={editingUser?.parentsName || ""}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Contact Number
                  </label>
                  <input
                    type="text"
                    name="contactNo"
                    value={editingUser?.contactNo || ""}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <button
                  onClick={handleUpdate}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all"
                >
                  Update Student
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Table View */}
        <div className="hidden md:block bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Student Name</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Age</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Parent Name</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Contact No</th>
                  <th className="py-4 px-6 text-center text-sm font-semibold uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 text-center text-sm font-semibold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user, index) => {
                  const isAdded = isStudentAdded(user.studentName, user.id);
                  return (
                    <tr
                      key={user.id}
                      className="hover:bg-indigo-50 transition-colors cursor-pointer"
                      onClick={() => handleViewDetails(user)}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                            {user.studentName?.charAt(0)?.toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900">{user.studentName}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                          {user.age}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-700">{user.parentsName}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Phone className="w-4 h-4 text-gray-400" />
                          {user.contactNo}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                          isAdded 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {isAdded ? 'Active' : 'Not Joined'}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEdit(user);
                            }}
                            className="p-2 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-all hover:scale-110"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(user.id);
                            }}
                            className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-all hover:scale-110"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          {!isAdded && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddStudentFromUserTable(user);
                              }}
                              className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-all hover:scale-110"
                              title="Add to Joined Students"
                            >
                              <UserPlus className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-4">
          {filteredUsers.map((user, index) => {
            const isAdded = isStudentAdded(user.studentName, user.id);
            return (
              <div
                key={user.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer"
                onClick={() => handleViewDetails(user)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-lg">
                      {user.studentName?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{user.studentName}</h3>
                      <p className="text-indigo-100 text-sm">Age: {user.age}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-medium text-gray-500">Parent:</span>
                    <span className="text-sm">{user.parentsName}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-700">
                    <Phone className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-medium text-gray-500">Contact:</span>
                    <span className="text-sm">{user.contactNo}</span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      isAdded 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {isAdded ? 'Active' : 'Not Joined'}
                    </span>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(user);
                        }}
                        className="p-2 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-all"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(user.id);
                        }}
                        className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {!isAdded && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddStudentFromUserTable(user);
                          }}
                          className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-all"
                          title="Add to Joined Students"
                        >
                          <UserPlus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <JoinedStudent selectedStudent={selectedStudent} />
        </div>
      </div>
    </div>
  );
};

export default UsersTable;
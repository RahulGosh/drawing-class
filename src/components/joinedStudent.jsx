import { useState, useEffect } from "react";
import {
  addJoinedStudent,
  getJoinedStudents,
  updateJoinedStudent,
  deleteJoinedStudent,
  findJoinedStudentByUserId
} from "../firebase/firebaseService";
import PropTypes from "prop-types";
import { GraduationCap, Edit2, Trash2, Save, X, Calendar, IndianRupee, Award, User, Search, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import StudentDetailModal from "./studentDetailModal";

const JoinedStudents = ({ selectedStudent }) => {
  const [newStudent, setNewStudent] = useState({
    studentName: "",
    age: "",
    grade: "",
    joinedDate: "",
    fees: "",
  });

  const [students, setStudents] = useState([]);
  const [editingStudents, setEditingStudents] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudentDetails, setSelectedStudentDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const studentsPerPage = 5;

  // Fetch students - enhanced to refresh when selectedStudent changes
  useEffect(() => {
    const fetchStudents = async () => {
      const fetchedStudents = await getJoinedStudents();
      setStudents(fetchedStudents);
    };
    fetchStudents();
  }, [selectedStudent]); // Add selectedStudent as dependency

  // Enhanced auto-fill that also checks for updates
  useEffect(() => {
    const autoFillForm = async () => {
      if (selectedStudent) {
        // Check if this student already exists in joined students
        const existingStudent = await findJoinedStudentByUserId(selectedStudent.id);
        
        if (existingStudent) {
          // If exists, populate form for editing
          setEditingStudents(existingStudent);
          setNewStudent(existingStudent);
        } else {
          // If new, populate with basic info
          setNewStudent((prev) => ({
            ...prev,
            studentName: selectedStudent.studentName || "",
            age: selectedStudent.age || "",
            grade: "",
            joinedDate: new Date().toISOString().split('T')[0], // Default to today
            fees: "",
            parentsName: selectedStudent.parentsName || "",
            contactNo: selectedStudent.contactNo || "",
          }));
          setEditingStudents(null);
        }
        setShowForm(true);
      }
    };

    autoFillForm();
  }, [selectedStudent]);

  // Input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStudent({ ...newStudent, [name]: value });
  };

  // Add student
  const handleAddStudent = async () => {
    const studentToAdd = {
      ...newStudent,
      originalUserId: selectedStudent?.id || null
    };
    
    await addJoinedStudent(studentToAdd, selectedStudent?.id);
    setNewStudent({
      studentName: "",
      age: "",
      grade: "",
      joinedDate: "",
      fees: "",
    });
    setShowForm(false);

    const fetchedStudents = await getJoinedStudents();
    setStudents(fetchedStudents);
  };

  // Edit
  const handleEdit = (student) => {
    setEditingStudents(student);
    setNewStudent(student);
    setShowForm(true);
  };

  // Update
  const handleUpdate = async () => {
    if (editingStudents) {
      const updatedStudent = { 
        ...newStudent, 
        id: editingStudents.id,
        originalUserId: editingStudents.originalUserId // Preserve the original user ID
      };

      await updateJoinedStudent(editingStudents.id, updatedStudent);

      setStudents(
        students.map((student) =>
          student.id === editingStudents.id ? updatedStudent : student
        )
      );

      setEditingStudents(null);

      setNewStudent({
        studentName: "",
        age: "",
        grade: "",
        joinedDate: "",
        fees: "",
      });
      setShowForm(false);
    }
  };

  // Delete Student
  const handleDeleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to remove this student?")) {
      await deleteJoinedStudent(id);

      const fetchedStudents = await getJoinedStudents();
      setStudents(fetchedStudents);
    }
  };

  // View Student Details
  const handleViewDetails = (student) => {
    setSelectedStudentDetails(student);
    setIsDetailsModalOpen(true);
  };

  // Filter students based on search term
  const filteredStudents = students.filter(student =>
    student.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.grade?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.age?.toString().includes(searchTerm)
  );

  // Pagination logic
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const totalFees = students.reduce((sum, student) => sum + (parseInt(student.fees) || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Active Students
                </h1>
                <p className="text-gray-600 text-sm mt-1">Manage enrolled students</p>
              </div>
            </div>
            
            <button
              onClick={() => {
                setShowForm(!showForm);
                if (showForm) {
                  setEditingStudents(null);
                  setNewStudent({
                    studentName: "",
                    age: "",
                    grade: "",
                    joinedDate: "",
                    fees: "",
                  });
                }
              }}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2"
            >
              {showForm ? <X className="w-5 h-5" /> : <Save className="w-5 h-5" />}
              {showForm ? "Cancel" : "Add Student"}
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-6">
            <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide font-semibold">Total Students</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{students.length}</p>
                </div>
                <div className="p-4 bg-emerald-100 rounded-xl">
                  <GraduationCap className="w-7 h-7 text-emerald-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide font-semibold">Total Revenue</p>
                  <p className="text-3xl font-bold text-emerald-600 mt-2">₹{totalFees.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-emerald-100 rounded-xl">
                  <IndianRupee className="w-7 h-7 text-emerald-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide font-semibold">Avg Fees</p>
                  <p className="text-3xl font-bold text-teal-600 mt-2">
                    ₹{students.length > 0 ? Math.round(totalFees / students.length).toLocaleString() : 0}
                  </p>
                </div>
                <div className="p-4 bg-teal-100 rounded-xl">
                  <Award className="w-7 h-7 text-teal-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // Reset to first page when searching
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Form Modal/Section */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
                {editingStudents ? <Edit2 className="w-5 h-5 text-white" /> : <Save className="w-5 h-5 text-white" />}
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {editingStudents ? "Update Student Details" : "Add New Student"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-2 text-emerald-600" />
                  Student Name
                </label>
                <input
                  type="text"
                  name="studentName"
                  value={newStudent.studentName}
                  onChange={handleInputChange}
                  placeholder="Enter student name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2 text-emerald-600" />
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={newStudent.age}
                  onChange={handleInputChange}
                  placeholder="Enter age"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Award className="w-4 h-4 inline mr-2 text-emerald-600" />
                  Grade
                </label>
                <input
                  type="text"
                  name="grade"
                  value={newStudent.grade}
                  onChange={handleInputChange}
                  placeholder="e.g., 5th, 8th"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2 text-emerald-600" />
                  Joined Date
                </label>
                <input
                  type="date"
                  name="joinedDate"
                  value={newStudent.joinedDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <IndianRupee className="w-4 h-4 inline mr-2 text-emerald-600" />
                  Fees (₹)
                </label>
                <input
                  type="number"
                  name="fees"
                  value={newStudent.fees}
                  onChange={handleInputChange}
                  placeholder="Enter fees amount"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <button
              onClick={editingStudents ? handleUpdate : handleAddStudent}
              className="mt-6 w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              {editingStudents ? (
                <>
                  <Edit2 className="w-5 h-5" />
                  Update Student
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Add Student
                </>
              )}
            </button>
          </div>
        )}

        {/* Student Details Modal */}
        <StudentDetailModal
          student={selectedStudentDetails}
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
        />

        {/* Mobile Card View */}
        <div className="lg:hidden space-y-4">
          {currentStudents.map((student, index) => (
            <div
              key={student.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xl">
                      {student.studentName?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{student.studentName}</h3>
                      <p className="text-emerald-100 text-sm">Grade {student.grade}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/80 text-xs">Fees</p>
                    <p className="text-white font-bold text-lg">₹{student.fees}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-5 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Age</p>
                      <p className="text-sm font-semibold text-gray-800">{student.age} years</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-teal-100 rounded-lg">
                      <Calendar className="w-4 h-4 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Joined</p>
                      <p className="text-sm font-semibold text-gray-800">{student.joinedDate}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    onClick={() => handleEdit(student)}
                    className="flex-1 bg-amber-100 text-amber-700 px-4 py-3 rounded-xl font-semibold hover:bg-amber-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteStudent(student.id)}
                    className="flex-1 bg-red-100 text-red-700 px-4 py-3 rounded-xl font-semibold hover:bg-red-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Pagination for Mobile */}
          {filteredStudents.length > studentsPerPage && (
            <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center justify-between">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                
                <span className="text-sm text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex justify-center gap-1 mt-3">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => paginate(page)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                      currentPage === page
                        ? 'bg-emerald-600 text-white'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Student</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Age</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Grade</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Joined Date</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold uppercase tracking-wider">Fees (₹)</th>
                  <th className="py-4 px-6 text-center text-sm font-semibold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {currentStudents.map((student, index) => (
                  <tr
                    key={student.id}
                    className="hover:bg-emerald-50 transition-colors"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-lg">
                          {student.studentName?.charAt(0)?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{student.studentName}</p>
                          <p className="text-sm text-gray-500">Student ID: {student.id?.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-700">
                        {student.age} years
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-teal-100 text-teal-700">
                        Grade {student.grade}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{student.joinedDate}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1 font-semibold text-emerald-600">
                        <IndianRupee className="w-4 h-4" />
                        <span>{student.fees}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(student)}
                          className="p-2 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-all hover:scale-110"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-all hover:scale-110"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination for Desktop */}
          {filteredStudents.length > studentsPerPage && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-700">
                Showing {indexOfFirstStudent + 1} to {Math.min(indexOfLastStudent, filteredStudents.length)} of {filteredStudents.length} students
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => paginate(page)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                      currentPage === page
                        ? 'bg-emerald-600 text-white'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {students.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center">
              <GraduationCap className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Students Yet</h3>
            <p className="text-gray-600 mb-6">Start adding students to manage your enrolled students</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Add First Student
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

JoinedStudents.propTypes = {
  selectedStudent: PropTypes.object,
};

export default JoinedStudents;
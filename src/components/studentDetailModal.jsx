import { X, User, Phone, MapPin, Mail, BookOpen, GraduationCap, IndianRupee } from "lucide-react";
import PropTypes from "prop-types";

const StudentDetailModal = ({ student, isOpen, onClose }) => {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xl">
              {student.studentName?.charAt(0)?.toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{student.studentName}</h2>
              <p className="text-indigo-100 text-sm">Complete Student Profile</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Personal Information */}
          <div className="bg-gray-50 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-600" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600 font-medium">Full Name:</span>
                  <span className="text-gray-800 font-semibold">{student.studentName || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600 font-medium">Age:</span>
                  <span className="text-gray-800 font-semibold">{student.age || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600 font-medium">Grade:</span>
                  <span className="text-gray-800 font-semibold">{student.grade || "N/A"}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600 font-medium">Joined Date:</span>
                  <span className="text-gray-800 font-semibold">{student.joinedDate || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600 font-medium">Fees:</span>
                  <span className="text-gray-800 font-semibold flex items-center gap-1">
                    <IndianRupee className="w-4 h-4" />
                    {student.fees || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600 font-medium">Status:</span>
                  <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5 text-indigo-600" />
              Contact Information
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600 font-medium">Parent&apos;s Name:</span>
                <span className="text-gray-800 font-semibold">{student.parentsName || "N/A"}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600 font-medium">Contact Number:</span>
                <span className="text-gray-800 font-semibold flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  {student.contactNo || "N/A"}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600 font-medium">Email:</span>
                <span className="text-gray-800 font-semibold flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  {student.email || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600 font-medium">Address:</span>
                <span className="text-gray-800 font-semibold flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  {student.address || "Not provided"}
                </span>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          {/* <div className="bg-gray-50 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Academic Information
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600 font-medium">School:</span>
                <span className="text-gray-800 font-semibold">{student.school || "Not provided"}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600 font-medium">Subjects:</span>
                <span className="text-gray-800 font-semibold">{student.subjects || "All subjects"}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600 font-medium">Performance:</span>
                <span className="text-gray-800 font-semibold">{student.performance || "Good"}</span>
              </div>
            </div>
          </div> */}

          {/* Additional Notes */}
          {(student.notes || student.remarks) && (
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-600" />
                Additional Notes
              </h3>
              <div className="space-y-3">
                {student.notes && (
                  <div>
                    <span className="text-gray-600 font-medium block mb-2">Notes:</span>
                    <p className="text-gray-800 bg-white p-3 rounded-lg border border-gray-200">
                      {student.notes}
                    </p>
                  </div>
                )}
                {student.remarks && (
                  <div>
                    <span className="text-gray-600 font-medium block mb-2">Remarks:</span>
                    <p className="text-gray-800 bg-white p-3 rounded-lg border border-gray-200">
                      {student.remarks}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3 rounded-b-2xl border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

StudentDetailModal.propTypes = {
  student: PropTypes.object,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default StudentDetailModal;
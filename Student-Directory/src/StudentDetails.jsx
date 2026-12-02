 
 function StudentDetails({ student, onClose}) {
if (!student) return null;

   return (
     <div className="border border-gray-300 rounded-lg p-4 bg-white shadow-md"> 
    <div className="flex justify-between items-center mb-4">
<div>
    <h2 className="text-xl font-bold">{student.name}</h2>
    <p className="text-gray-600">{student.email}</p>
</div>
<button onClick={onClose} className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">Close
</button>
</div>
 <p className="text-sm text-gray-700 mb-1">
<strong>Email:</strong> {student.email}
 </p>
  <p className="text-sm text-gray-700 mb-1">
    <strong>Phone:</strong> {student.phone}
  </p>
   <p className="text-sm text-gray-700 mb-1">
    <strong>Address:</strong> {student.address}
    </p>
 
</div>
   )
 }
 
 export default StudentDetails
 
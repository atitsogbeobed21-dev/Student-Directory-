 

function StudentCard({ student, OnSelectStudent }) {
  return (
    <div onClick={() => OnSelectStudent(student)} className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow duration-300">
        <h2 className="text-xl font-semibold mb-2">{student.name}</h2>
        <p className="text-gray-600">Email: {student.email}</p>
        <p className="text-gray-600">Phone: {student.phone}</p>
        <p className="text-gray-600">Address: {student.address.city}</p>


    </div>
  )
}

export default StudentCard
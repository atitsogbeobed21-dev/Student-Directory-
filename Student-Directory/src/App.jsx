import  { useState, useEffect, lazy, Suspense } from 'react'
import StudentCard from './StudentCard'
import SearchBar from './SearchBar'
import axios from 'axios'
 
const StudentDetails = lazy(() => import("./StudentDetails"));

function App() {
 const [students, setStudents] = useState([])
 const [selectStudent, setSelectStudent] = useState(null)
 const [searchQuery, setSearchQuery] = useState('')

 useEffect(() => {
  async function fetchStudents() {
    try {
      const response = await axios.get( "https://jsonplaceholder.typicode.com/users");
      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  fetchStudents();
  }, []);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
   
    <div className=" p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    <Suspense fallback={<p className="text-sm text-gray-500 mb-4">Loading student details...</p>}>
        {selectStudent && (
        <StudentDetails
        student={selectStudent}
        onClose={() => setSelectStudent(null)}
        />
      )}
    </Suspense>
   
    <SearchBar
  searchQuery={searchQuery}
  onSearchChange={setSearchQuery}
/>
 

      {filteredStudents.map(student => (
        <StudentCard 
        key={student.id} 
        student={student} 
        OnSelectStudent={setSelectStudent} 
        />
      )) }
    </div>
  )
}

export default App;

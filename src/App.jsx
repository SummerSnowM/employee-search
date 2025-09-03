import { useState, useEffect } from 'react'
import { Container, Form } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.css';

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  //get items from api
  async function fetchEmployees(searchTerm) {
    const response = await fetch(`https://employees-three.vercel.app/employees/search/${searchTerm}`)
    const data = await response.json();
    return data;
  }

  //useEffect to manage side effects
  useEffect(() => {
    if (searchTerm) { //this line is necessary, cuz its gonna keep on searching even if its empty, so block tht wif this line
      fetchEmployees(searchTerm)
        .then((data) => setResults(data))
        .catch((error) => console.log(error))
    }

  }, [searchTerm])

  //Matching employees list (formatted)
  function Employees({ results }) { //results could be multiple
    console.log(results);
    return (
      <ul>
        {results.map((employee) => {
          return <li key={employee}>{employee.name} - {employee.department}</li>
        })}
      </ul>
    )
  }

  return (
    <Container className="mt-5">

      <div>
        <h1>🔍 Employee Search</h1>
        <input
          value={searchTerm}
          type="text"
          placeholder="Type a name..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* employees list */}
      {results.length === 0 ? 'No Employees Found' : <Employees results={results} />}
    </Container>
  )
}
import { useState, type ChangeEvent, type FormEvent } from 'react';
import './App.css';

interface StudentResult {
  id: number;
  name: string;
  marks: number[];
  average: number;
  grade: string;
  isPass: boolean;
}

function App() {
  const [studentName, setStudentName] = useState('');
  const [marks, setMarks] = useState<string[]>(['', '', '']);
  const [results, setResults] = useState<StudentResult[]>([]);
  const [error, setError] = useState('');

  const handleMarkChange = (index: number, value: string) => {
    // Only allow numbers and decimal point
    if (value !== '' && !/^\d*\.?\d*$/.test(value)) return;
    
    const newMarks = [...marks];
    newMarks[index] = value;
    setMarks(newMarks);
    setError('');
  };

  const calculateGrade = (average: number): string => {
    if (average >= 75) return 'A';
    if (average >= 60) return 'B';
    if (average >= 40) return 'C';
    return 'F';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!studentName.trim()) {
      setError('Please enter student name');
      return;
    }

    if (studentName.trim().toUpperCase() === 'EXIT') {
      handleExit();
      return;
    }

    const numericMarks = marks.map(m => parseFloat(m));
    if (numericMarks.some(m => isNaN(m) || m < 0 || m > 100)) {
      setError('Marks must be between 0 and 100 for all subjects');
      return;
    }

    const sum = numericMarks.reduce((acc, curr) => acc + curr, 0);
    const average = sum / numericMarks.length;
    const grade = calculateGrade(average);
    const isPass = average >= 40; // Pass mark is 40 based on grade C being 40-59

    const newResult: StudentResult = {
      id: Date.now(),
      name: studentName,
      marks: numericMarks,
      average: parseFloat(average.toFixed(2)),
      grade,
      isPass,
    };

    setResults([newResult, ...results]);
    setStudentName('');
    setMarks(['', '', '']);
    setError('');
  };

  const handleExit = () => {
    setResults([]);
    setStudentName('');
    setMarks(['', '', '']);
    setError('Session reset. Results cleared.');
    setTimeout(() => setError(''), 3000);
  };

  return (
    <div className="container">
      <header>
        <h1>Student Grade Calculator</h1>
        <p className="instruction">Enter details below to calculate grades. Type <strong>EXIT</strong> in the name field to clear all data.</p>
      </header>

      <div className="main-content">
        <section className="form-section">
          <form onSubmit={handleSubmit} className="grade-form">
            <div className="form-group">
              <label htmlFor="studentName">Student Name:</label>
              <input
                type="text"
                id="studentName"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Name or EXIT"
                autoComplete="off"
              />
            </div>

            <div className="marks-grid">
              {marks.map((mark, index) => (
                <div className="form-group" key={index}>
                  <label htmlFor={`mark-${index}`}>Subject {index + 1} Mark:</label>
                  <input
                    type="text"
                    id={`mark-${index}`}
                    value={mark}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => handleMarkChange(index, e.target.value)}
                    placeholder="0-100"
                  />
                </div>
              ))}
            </div>

            {error && <p className={`error-message ${error.includes('reset') ? 'info' : ''}`}>{error}</p>}

            <div className="button-group">
              <button type="submit" className="submit-btn">Calculate Average & Grade</button>
              <button type="button" onClick={handleExit} className="exit-btn">Clear All (EXIT)</button>
            </div>
          </form>
        </section>

        <section className="results-section">
          <h2>Results History</h2>
          {results.length === 0 ? (
            <div className="no-data">
              <p>No results yet.</p>
              <p className="sub-text">Enter student information on the left to begin.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Average</th>
                    <th>Grade</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res) => (
                    <tr key={res.id}>
                      <td>{res.name}</td>
                      <td>{res.average}%</td>
                      <td><span className={`grade-badge grade-${res.grade}`}>{res.grade}</span></td>
                      <td>
                        <span className={`status-badge ${res.isPass ? 'pass' : 'fail'}`}>
                          {res.isPass ? 'PASS' : 'FAIL'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;

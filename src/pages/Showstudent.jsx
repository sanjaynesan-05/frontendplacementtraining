import React from 'react';
import Sidebar from '../components/Sidebar.jsx';
import { students } from '../data/studentdata.js';
function Showstudent() {
    return (
        <main className="page-shell">
            <Sidebar />
            <section className="page-content">
                <div className="page-card">
                    <p className="page-kicker">Student records</p>
                    <h1>Show Student</h1>
                    <p className="page-copy">A simple list or table can live here.</p>
                    <div className="table-wrap">
                        <table className="student-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>City</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student) => (
                                    <tr key={student.id}>
                                        <td>{student.id}</td>
                                        <td>{student.name}</td>
                                        <td>{student.email}</td>
                                        <td>{student.phone}</td>
                                        <td>{student.city}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Showstudent;

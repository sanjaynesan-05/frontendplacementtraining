import React from 'react';
import Sidebar from '../components/Sidebar';

function Deletestudent() {
    return (
        <main className="page-shell">
            <Sidebar />
            <section className="page-content">
                <div className="page-card">
                    <p className="page-kicker">Student records</p>
                    <h1>Delete Student</h1>
                    <p className="page-copy">Use this page for removing a student record.</p>
                </div>
            </section>
        </main>
    );
}

export default Deletestudent;
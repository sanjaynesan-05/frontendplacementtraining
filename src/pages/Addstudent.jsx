import React from 'react';
import Sidebar from '../components/Sidebar';

function Addstudent() {
    return (
        <main className="page-shell">
            <Sidebar />
            <section className="page-content">
                <div className="page-card">
                    <p className="page-kicker">Student records</p>
                    <h1>Add Student</h1>
                    <p className="page-copy">This page is ready for a simple add-student form.</p>
                    <div className="placeholder-box">Form area</div>
                </div>
            </section>
        </main>
    );
}

export default Addstudent;
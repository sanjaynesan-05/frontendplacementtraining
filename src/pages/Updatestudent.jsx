import React from 'react';
import Sidebar from '../components/Sidebar';

function Updatestudent() {
    return (
        <main className="page-shell">
            <Sidebar />
            <section className="page-content">
                <div className="page-card">
                    <p className="page-kicker">Student records</p>
                    <h1>Update Student</h1>
                    <p className="page-copy">Use this page to edit an existing student entry.</p>
                </div>
            </section>
        </main>
    );
}

export default Updatestudent;

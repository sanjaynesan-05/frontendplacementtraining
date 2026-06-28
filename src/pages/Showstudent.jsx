import React from 'react';
import Sidebar from '../components/Sidebar';
function Showstudent() {
    return ( 
        <main className="page-shell">
            <Sidebar />
            <section className="page-content">
                <div className="page-card">
                    <p className="page-kicker">Student records</p>
                    <h1>Show Student</h1>
                    <p className="page-copy">A simple list or table can live here.</p>
                </div>
            </section>
        </main>
     );
}

export default Showstudent;

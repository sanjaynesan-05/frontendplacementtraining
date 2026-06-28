import React from 'react';
import Sidebar from '../components/Sidebar';

function Home() {
    return (
        <main className="page-shell">
            <Sidebar />
            <section className="page-content">
                <div className="page-card">
                    <p className="page-kicker">Overview</p>
                    <h1>Welcome</h1>
                    <p className="page-copy">Use the sidebar to move between the student pages.</p>
                </div>
            </section>
        </main>
    );
}

export default Home;
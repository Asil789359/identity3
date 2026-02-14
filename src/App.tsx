import { useState, useEffect } from 'react';
import Navigation from './components/UI/Navigation';
import LoadingScreen from './components/UI/LoadingScreen';
import AntiGravityEffect from './components/UI/AntiGravityEffect';
import CursorGlow from './components/UI/CursorGlow';
import Footer from './components/UI/Footer';
import Landing from './components/Sections/Landing';
import About from './components/Sections/About';
import Education from './components/Sections/Education';
import Resume from './components/Sections/Resume';
import Projects from './components/Sections/Projects';
import Contact from './components/Sections/Contact';

export default function App() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time for 3D assets
        const timer = setTimeout(() => setIsLoading(false), 2200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="noise-bg">
            <LoadingScreen isLoading={isLoading} />
            <CursorGlow />
            <AntiGravityEffect />
            <Navigation />

            <main>
                <Landing />
                <About />
                <Education />
                <Resume />
                <Projects />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

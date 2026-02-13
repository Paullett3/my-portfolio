import Navbar from '../components/Navbar';
import Image from 'next/image';

export default function Projects() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: '50px' }}>
        <h2>My Projects</h2>
        <div className="project-grid">
          {/* Example of Next.js Image Component */}
          <Image 
            src="/weather-app-screenshot.png" 
            alt="Weather App" 
            width={300} 
            height={200} 
          />
          <h3>Weatherly App</h3>
        </div>
      </div>
    </div>
  );
}

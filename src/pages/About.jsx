import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Target, Zap, Coffee, Music, Palette, Globe, MonitorPlay, Code } from 'lucide-react';

const About = () => {
  return (
    <div className="page-container container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>About Me</h2>
      </motion.div>

      <div className="grid-about" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Quick Facts */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="card" style={{ padding: '2rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Zap className="text-primary" /> Quick Facts
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <MapPin className="text-primary" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Base Camp:</strong> LPU, Punjab (Originally from Tadepalligudem, Andhra Pradesh—where the roots of my logic began!)</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Target className="text-secondary" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Mission:</strong> B.Tech CSE (3rd Year) & mastering the art of the 24-hour hackathon grind.</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Zap className="text-accent" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Superpower:</strong> Transforming messy spreadsheets into interactive Power BI dashboards and predictive ML models.</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Coffee className="text-primary" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Fuel:</strong> Problem-solving, innovation, and a constant stream of curiosity.</span>
              </li>
            </ul>
          </motion.div>

          {/* When I'm Not Coding */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="card" style={{ padding: '2rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
              When I'm Not Coding
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Target className="text-secondary" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Cricket Analytics:</strong> Decoding player stats and match trends rather than just watching the game.</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Zap className="text-primary" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Logic Sprints:</strong> Sharpening my mental edge with quantitative and logical reasoning puzzles.</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <Coffee className="text-accent" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Culinary Algorithms:</strong> Mastering the precision of traditional Andhra-style recipes, like Tomato Rasam.</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <MonitorPlay className="text-primary" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>GenAI Scouting:</strong> Exploring the latest no-code AI tools to automate and optimize my daily workflows.</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                <MapPin className="text-secondary" style={{ shrink: 0, marginTop: '2px' }} size={20} />
                <span><strong>Vibe Check:</strong> Managing projects and leading teams to turn "chaos" into structured, actionable plans.</span>
              </li>
            </ul>
          </motion.div>

        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* My Journey */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="card" style={{ padding: '2rem', height: '100%' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
              My Journey
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              My path in technology didn't start with just syntax; it started with a fascination for patterns. I quickly realized that while code runs applications, data runs the world. I transitioned from core programming into the Data Science ecosystem, driven by the challenge of making sense of 'big data'.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              I spend my time exploring Python libraries like Pandas and Scikit-Learn, figuring out how to architect reliable predictive systems. My philosophy is simple: extract the truth from data, automate the discovery process, and let the insights lead the way.
            </p>
          </motion.div>

          {/* My Approach */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
            className="card" style={{ padding: '2rem', height: '100%' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
              My Approach (The Data Architect Mindset)
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              I believe in a 'data-first, model-later' philosophy. Before training any algorithm, I zoom out and focus on data integrity and exploratory analysis. My goal is to connect the right analytical tools—whether it's SQL databases, Excel dashboards, or Generative AI tools—to build solutions that are accurate, interpretable, and impactful.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              I don't just want to build models that pass a validation test; I focus on end-to-end data products that solve real-world problems. It's about integrating the right pieces of the data puzzle to drive efficiency and innovation.
            </p>
          </motion.div>

        </div>

      </div>
    </div>
  );
};

export default About;

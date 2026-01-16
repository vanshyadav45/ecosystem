import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Problem from './pages/Problem';
import HowItWorks from './pages/HowItWorks';
import Dashboard from './pages/Dashboard';
import Suggestions from './pages/Suggestions';
import CaseStudy from './pages/CaseStudy';
import TechStack from './pages/TechStack';
import Contact from './pages/Contact';
import KnowledgeBase from './pages/KnowledgeBase';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/problem" element={<Problem />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route path="/case-study" element={<CaseStudy />} />
          <Route path="/tech" element={<TechStack />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/knowledge" element={<KnowledgeBase />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

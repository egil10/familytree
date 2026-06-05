import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GraphPage from './pages/GraphPage';
import EditPage from './pages/EditPage';
import DataPage from './pages/DataPage';
import AboutPage from './pages/AboutPage';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<GraphPage />} />
            <Route path="/edit" element={<EditPage />} />
            <Route path="/data" element={<DataPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

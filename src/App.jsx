import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BoardsPage from './pages/BoardsPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<BoardsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

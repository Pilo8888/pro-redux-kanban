import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BoardsPage from './pages/BoardsPage';
import BoardPage from './pages/BoardPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<BoardsPage />} />
          <Route path="/board/:boardId" element={<BoardPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

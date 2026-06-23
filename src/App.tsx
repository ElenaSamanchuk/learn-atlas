import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ChapterPage } from './pages/ChapterPage';
import { HomePage } from './pages/HomePage';
import { TrackPage } from './pages/TrackPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path=":trackId" element={<TrackPage />} />
        <Route path=":trackId/:chapterId" element={<ChapterPage />} />
      </Route>
    </Routes>
  );
}

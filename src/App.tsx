/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Personal from './pages/Personal';
import Fotografias from './pages/Fotografias';
import Proyectos from './pages/Proyectos';
import Editorial from './pages/Editorial';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personal" element={<Personal />} />
        <Route path="/fotografias" element={<Fotografias />} />
        <Route path="/proyectos" element={<Proyectos />} />
        <Route path="/editorial" element={<Editorial />} />
      </Routes>
    </Router>
  );
}

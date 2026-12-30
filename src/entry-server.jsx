import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './App';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export function render(url) {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';
  const fullLocation = basePath === '/' ? url : `${basePath}${url === '/' ? '/' : url}`;

  return renderToString(
    <StaticRouter basename={basePath} location={fullLocation}>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AppLayout>
    </StaticRouter>
  );
}

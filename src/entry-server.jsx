import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import GrowthPage from './pages/GrowthPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import CaseStudyPage from './pages/CaseStudyPage';
import CaseStudyDetailPage from './pages/CaseStudyDetailPage';

const SSR_PAGES = {
  GrowthPage,
  BlogPage,
  BlogPostPage,
  CaseStudyPage,
  CaseStudyDetailPage,
};

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App pages={SSR_PAGES} />
      </StaticRouter>
    </React.StrictMode>
  );
}


import { HashRouter, Route, Routes } from 'react-router-dom';
import { ContentProvider } from './store/ContentContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Cabinet from './pages/Cabinet';
import Expertises from './pages/Expertises';
import Approche from './pages/Approche';
import Questions from './pages/Questions';
import Contact from './pages/Contact';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import NotFound from './pages/NotFound';
import { Confidentialite, Mentions } from './pages/Legal';
import { AdminLogin, RequireAdmin } from './admin/AdminAuth';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminArticles from './admin/AdminArticles';
import AdminExpertises from './admin/AdminExpertises';
import AdminFaq from './admin/AdminFaq';
import AdminContent from './admin/AdminContent';
import AdminMessages from './admin/AdminMessages';
import AdminSettings from './admin/AdminSettings';
import { LanguageProvider } from './i18n/Language';
import './index.css';
import './pages.css';
import './admin/admin.css';

export default function App() {
  return <LanguageProvider><ContentProvider>
    {import.meta.env.VITE_PREVIEW_MODE === 'true' && <div role="status" style={{ background: '#f5dfaa', color: '#172719', textAlign: 'center', padding: '10px 20px', fontSize: '13px' }}>Aperçu client — formulaire et administration désactivés. Ne transmettez aucune donnée personnelle.</div>}
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/le-cabinet" element={<Cabinet />} />
          <Route path="/expertises" element={<Expertises />} />
          <Route path="/notre-approche" element={<Approche />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<Mentions />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
          <Route index element={<AdminDashboard />} />
          <Route path="articles" element={<AdminArticles />} />
          <Route path="expertises" element={<AdminExpertises />} />
          <Route path="faq" element={<AdminFaq />} />
          <Route path="contenus" element={<AdminContent />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="parametres" element={<AdminSettings />} />
        </Route>
      </Routes>
    </HashRouter>
  </ContentProvider></LanguageProvider>;
}

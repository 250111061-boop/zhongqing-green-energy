import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Home } from './pages/Home';
import { SofcPage } from './pages/products/SofcPage';
import { SoecPage } from './pages/products/SoecPage';
import { MethanolHydrogenPage } from './pages/products/MethanolHydrogenPage';
import { IndustrialPage } from './pages/solutions/IndustrialPage';
import { GasBlendingEmcPage } from './pages/solutions/GasBlendingEmcPage';
import { PowerStoragePage } from './pages/solutions/PowerStoragePage';
import { MarineTransportPage } from './pages/solutions/MarineTransportPage';
import { ProfilePage } from './pages/about/ProfilePage';
import { EcosystemPage } from './pages/about/EcosystemPage';
import { InvestorsPage } from './pages/InvestorsPage';
import { CareersPage } from './pages/CareersPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/legal/PrivacyPolicyPage';
import { TermsPage } from './pages/legal/TermsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          
          {/* 产品中心 */}
          <Route path="products" element={<Navigate to="/products/sofc" replace />} />
          <Route path="products/sofc" element={<SofcPage />} />
          <Route path="products/soec" element={<SoecPage />} />
          <Route path="products/methanol-hydrogen" element={<MethanolHydrogenPage />} />
          
          {/* 解决方案 */}
          <Route path="solutions" element={<Navigate to="/solutions/industrial" replace />} />
          <Route path="solutions/industrial" element={<IndustrialPage />} />
          <Route path="solutions/gas-blending-emc" element={<GasBlendingEmcPage />} />
          <Route path="solutions/power-storage" element={<PowerStoragePage />} />
          <Route path="solutions/marine-transport" element={<MarineTransportPage />} />
          
          {/* 关于我们 */}
          <Route path="about" element={<Navigate to="/about/profile" replace />} />
          <Route path="about/profile" element={<ProfilePage />} />
          <Route path="about/ecosystem" element={<EcosystemPage />} />
          
          {/* 其他独立页面 */}
          <Route path="investors" element={<InvestorsPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="contact" element={<ContactPage />} />

          {/* 法律条款 */}
          <Route path="privacy" element={<PrivacyPolicyPage />} />
          <Route path="terms" element={<TermsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
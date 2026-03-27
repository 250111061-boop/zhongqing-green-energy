import { Linkedin, Twitter, Youtube, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = 2026;

const SocialLinks = () => {
  const socials = [
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
    { name: 'Facebook', icon: Facebook, href: '#' },
  ];

  return (
    <div className="flex gap-4">
      {socials.map((social) => {
        const IconComponent = social.icon;
        return (
           <a
            key={social.name}
            href={social.href}
            aria-label={`关注我们的${social.name}`}
            className="text-slate-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950 rounded p-1"
          >
            <IconComponent size={20} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          
          <div className="col-span-1 md:col-span-2 pr-8">
            <Link to="/">
              <img src="/公司svg.svg" alt="中氢绿能" className="h-[60px] w-auto mb-6 brightness-0 invert transform scale-[2.5] origin-left" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mt-4 mb-6 max-w-sm">
              专注清洁能源技术研发与商业化应用。立足湖北，辐射全球，深度打通“制、储、运、加、用”氢能全产业链，致力于为世界提供永远在线的清洁能源。
            </p>
            <SocialLinks />
          </div>

          <nav aria-label="产品与解决方案导航">
            <h4 className="text-white font-semibold mb-6">产品与方案</h4>
            <ul className="space-y-4">
              {[
                { name: 'SOFC 燃料电池', path: '/products/sofc' },
                { name: 'SOEC 电解池', path: '/products/soec' },
                { name: '甲醇制氢设备', path: '/products/methanol-hydrogen' },
                { name: '工业降碳升级', path: '/solutions/industrial' },
                { name: '天然气掺氢EMC', path: '/solutions/gas-blending-emc' },
                { name: '零碳微电网', path: '/solutions/power-storage' },
                { name: '清洁船舶动力', path: '/solutions/marine-transport' }
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-400 hover:text-white transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950 rounded">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="关于我们导航">
            <h4 className="text-white font-semibold mb-6">快速链接</h4>
            <ul className="space-y-4">
              {[
                { name: '公司简介', path: '/about/profile' },
                { name: '合作生态', path: '/about/ecosystem' },
                { name: '投资者关系', path: '/investors' },
                { name: '加入我们', path: '/careers' },
                { name: '资源中心', path: '/resources' }
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-400 hover:text-white transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950 rounded">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="text-white font-semibold mb-6">联系方式</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>热线：<span className="text-white">400-027-0063</span></li>
              <li>邮箱：<span className="text-white">contact@zhongqyu.com</span></li>
              <li>地址：<span className="text-white">湖北省武汉市江夏区<br/>阳光创谷7号楼7楼</span></li>
            </ul>
            <div className="mt-6">
              <Link to="/contact" className="inline-block text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors border border-blue-400 hover:border-blue-300 rounded-full px-4 py-2">
                我要留言合作
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {CURRENT_YEAR} 中氢绿能（湖北）科技有限公司 保留所有权利。
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <a href="http://www.shge.net" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950 rounded">访问官网 (shge.net)</a>
            <Link to="/privacy" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950 rounded">隐私政策</Link>
            <Link to="/terms" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950 rounded">使用条款</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

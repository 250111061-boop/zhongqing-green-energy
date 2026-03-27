import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const navLinks = [
    { 
      title: '产品中心', 
      path: '/products',
      dropdown: [
        { label: 'SOFC 固体氧化物燃料电池', path: '/products/sofc' },
        { label: 'SOEC 固体氧化物电解池', path: '/products/soec' },
        { label: '甲醇制氢撬装设备', path: '/products/methanol-hydrogen' }
      ]
    },
    { 
      title: '解决方案', 
      path: '/solutions',
      dropdown: [
        { label: '工业降碳与零碳升级', path: '/solutions/industrial' },
        { label: '天然气掺氢改造EMC合同能源', path: '/solutions/gas-blending-emc' },
        { label: '零碳微电网与数据中心', path: '/solutions/power-storage' },
        { label: '船舶与轨道交通清洁动力', path: '/solutions/marine-transport' }
      ]
    },
    { 
      title: '关于我们', 
      path: '/about',
      dropdown: [
        { label: '公司简介', path: '/about/profile' },
        { label: '合作生态', path: '/about/ecosystem' }
      ]
    },
    { title: '投资者关系', path: '/investors' },
    { title: '加入我们', path: '/careers' },
    { title: '资源中心', path: '/resources' }
  ];

  const isHomePage = location.pathname === '/';
  const navBgClass = (scrolled || !isHomePage) ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-4' : 'bg-transparent py-6';
  const logoClass = (!scrolled && isHomePage) ? 'brightness-0 invert' : '';
  const textClass = (scrolled || !isHomePage) ? 'text-slate-700 hover:text-blue-600' : 'text-slate-100 hover:text-white text-shadow-sm';
  const iconClass = (scrolled || !isHomePage) ? 'text-slate-900' : 'text-white drop-shadow';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src="/公司svg.svg" alt="中氢绿能" className={`h-10 md:h-[60px] w-auto transition-all transform scale-[2.5] origin-left ${logoClass}`} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-6 items-center flex-wrap justify-end pl-8">
            {navLinks.map((item) => (
              <div 
                key={item.title} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.title)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <Link to={item.path} className={`cursor-pointer flex items-center text-sm xl:text-base font-medium transition-colors py-2 ${textClass}`}>
                    {item.title}
                    <ChevronDown size={16} className={`ml-1 transition-transform ${activeDropdown === item.title ? 'rotate-180' : ''}`} />
                  </Link>
                ) : (
                  <Link to={item.path} className={`text-sm xl:text-base font-medium transition-colors p-2 block ${textClass}`}>
                    {item.title}
                  </Link>
                )}
                
                {item.dropdown && activeDropdown === item.title && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                    <div className="w-64 bg-white shadow-lg rounded-xl overflow-hidden py-2 border border-slate-100">
                      {item.dropdown.map(subItem => (
                        <Link 
                          key={subItem.label} 
                          to={subItem.path} 
                          className="block px-6 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link to="/contact" className="ml-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm">
              联系我们
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${iconClass}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-slate-100 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-6 space-y-2">
            {navLinks.map((item) => (
              <div key={item.title} className="border-b border-slate-100 last:border-0 pb-2">
                {item.dropdown ? (
                  <>
                    <Link to={item.path} className="block px-2 py-3 text-base font-bold text-slate-900 border-l-4 border-blue-600 pl-4 hover:text-blue-600 transition-colors cursor-pointer">{item.title}</Link>
                    <div className="pl-6 space-y-1 mt-2">
                      {item.dropdown.map(subItem => (
                        <Link 
                          key={subItem.label} 
                          to={subItem.path} 
                          className="block px-4 py-3 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link to={item.path} className="block px-2 py-3 text-base font-bold text-slate-900 border-l-4 border-transparent pl-4 hover:text-blue-600">
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-6 pb-4">
              <Link to="/contact" className="block text-center w-full bg-blue-600 text-white px-6 py-4 rounded-xl text-base font-bold hover:bg-blue-700 transition-colors">
                联系我们
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

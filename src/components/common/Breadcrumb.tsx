import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

const routeMap: Record<string, BreadcrumbItem> = {
  // 产品中心
  products: { label: '产品中心', path: '/products/sofc' },
  'products/sofc': { label: 'SOFC 燃料电池' },
  'products/soec': { label: 'SOEC 电解槽' },
  'products/methanol-hydrogen': { label: '甲醇制氢设备' },

  // 解决方案
  solutions: { label: '解决方案', path: '/solutions/industrial' },
  'solutions/industrial': { label: '工业降碳' },
  'solutions/gas-blending-emc': { label: '天然气掺氢 EMC' },
  'solutions/power-storage': { label: '零碳微电网' },
  'solutions/marine-transport': { label: '船舶与轨交' },

  // 关于我们
  about: { label: '关于我们', path: '/about/profile' },
  'about/profile': { label: '公司简介' },
  'about/ecosystem': { label: '生态圈' },

  // 独立页面
  investors: { label: '投资者关系' },
  careers: { label: '加入我们' },
  resources: { label: '资源中心' },
  contact: { label: '联系我们' },
};

export const Breadcrumb = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  // 首页不显示面包屑
  if (pathSegments.length === 0) return null;

  const items: BreadcrumbItem[] = [{ label: '首页', path: '/' }];

  let currentPath = '';
  pathSegments.forEach((segment, index) => {
    currentPath = currentPath ? `${currentPath}/${segment}` : segment;

    // 检查是否有父级分类的映射
    const parentKey = pathSegments[0];
    if (index === 1 && routeMap[parentKey] && !items.some(item => item.label === routeMap[parentKey].label)) {
      items.push(routeMap[parentKey]);
    }

    // 添加当前页面
    if (routeMap[currentPath]) {
      items.push(routeMap[currentPath]);
    }
  });

  return (
    <nav aria-label="面包屑导航" className="bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center flex-wrap gap-1 text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const isFirst = index === 0;

            return (
              <li key={index} className="flex items-center">
                {!isFirst && (
                  <ChevronRight
                    className="w-4 h-4 text-slate-300 mx-1 flex-shrink-0"
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    className="text-slate-900 font-medium truncate max-w-[200px]"
                    aria-current="page"
                  >
                    {isFirst && <Home className="w-4 h-4 inline mr-1" />}
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.path || '#'}
                    className="text-slate-500 hover:text-blue-600 transition-colors flex items-center truncate max-w-[150px]"
                  >
                    {isFirst && <Home className="w-4 h-4 mr-1" />}
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};
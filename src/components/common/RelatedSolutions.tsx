import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Factory, Zap, Ship, Battery, Flame, Leaf } from 'lucide-react';

interface RelatedItem {
  title: string;
  description: string;
  path: string;
  icon: React.ReactNode;
  color: string;
}

const relatedMap: Record<string, RelatedItem[]> = {
  // 产品页面
  '/products/sofc': [
    {
      title: 'SOEC 高温电解槽',
      description: '高效绿氢生产，利用工业废热实现超高效率',
      path: '/products/soec',
      icon: <Zap className="w-6 h-6" />,
      color: 'teal',
    },
    {
      title: '零碳微电网解决方案',
      description: '为数据中心提供 24/7 不间断的绿色电力',
      path: '/solutions/power-storage',
      icon: <Battery className="w-6 h-6" />,
      color: 'blue',
    },
    {
      title: '船舶与轨道交通',
      description: '为重型交通工具提供大功率零碳动力',
      path: '/solutions/marine-transport',
      icon: <Ship className="w-6 h-6" />,
      color: 'cyan',
    },
  ],
  '/products/soec': [
    {
      title: 'SOFC 燃料电池',
      description: '高效、零碳、始终在线的分布式发电平台',
      path: '/products/sofc',
      icon: <Factory className="w-6 h-6" />,
      color: 'emerald',
    },
    {
      title: '工业降碳解决方案',
      description: '打造"绿电—绿氢—绿甲醇"零碳闭环',
      path: '/solutions/industrial',
      icon: <Leaf className="w-6 h-6" />,
      color: 'emerald',
    },
    {
      title: '甲醇制氢设备',
      description: '高效、安全、即开即用的现场供氢先锋',
      path: '/products/methanol-hydrogen',
      icon: <Flame className="w-6 h-6" />,
      color: 'blue',
    },
  ],
  '/products/methanol-hydrogen': [
    {
      title: '天然气掺氢 EMC',
      description: '零投资、享收益的合同能源管理方案',
      path: '/solutions/gas-blending-emc',
      icon: <Flame className="w-6 h-6" />,
      color: 'emerald',
    },
    {
      title: '工业降碳解决方案',
      description: '覆盖"制、储、运、加、用"的全栈式方案',
      path: '/solutions/industrial',
      icon: <Factory className="w-6 h-6" />,
      color: 'emerald',
    },
    {
      title: 'SOEC 高温电解槽',
      description: '面向未来的高温电解制氢技术',
      path: '/products/soec',
      icon: <Zap className="w-6 h-6" />,
      color: 'teal',
    },
  ],
  // 解决方案页面
  '/solutions/industrial': [
    {
      title: 'SOEC 高温电解槽',
      description: '重工业脱碳利器，工业级规模化制氢',
      path: '/products/soec',
      icon: <Zap className="w-6 h-6" />,
      color: 'teal',
    },
    {
      title: '甲醇制氢设备',
      description: '现场制氢，即开即用，无需报备',
      path: '/products/methanol-hydrogen',
      icon: <Flame className="w-6 h-6" />,
      color: 'blue',
    },
    {
      title: '天然气掺氢 EMC',
      description: '零投资开启低碳转型之路',
      path: '/solutions/gas-blending-emc',
      icon: <Leaf className="w-6 h-6" />,
      color: 'emerald',
    },
  ],
  '/solutions/gas-blending-emc': [
    {
      title: '甲醇制氢设备',
      description: 'BC-QN 系列智能醇水制氢设备',
      path: '/products/methanol-hydrogen',
      icon: <Flame className="w-6 h-6" />,
      color: 'blue',
    },
    {
      title: '工业降碳解决方案',
      description: '全栈式工业脱碳方案',
      path: '/solutions/industrial',
      icon: <Factory className="w-6 h-6" />,
      color: 'emerald',
    },
    {
      title: 'SOFC 燃料电池',
      description: '分布式发电，能源自主',
      path: '/products/sofc',
      icon: <Factory className="w-6 h-6" />,
      color: 'emerald',
    },
  ],
  '/solutions/power-storage': [
    {
      title: 'SOFC 燃料电池',
      description: '24/7 永不掉线的分布式发电平台',
      path: '/products/sofc',
      icon: <Factory className="w-6 h-6" />,
      color: 'emerald',
    },
    {
      title: '船舶与轨道交通',
      description: '大国重器的绿色心脏',
      path: '/solutions/marine-transport',
      icon: <Ship className="w-6 h-6" />,
      color: 'cyan',
    },
    {
      title: 'SOEC 高温电解槽',
      description: '长时储能中枢，跨季节能源储备',
      path: '/products/soec',
      icon: <Zap className="w-6 h-6" />,
      color: 'teal',
    },
  ],
  '/solutions/marine-transport': [
    {
      title: 'SOFC 燃料电池',
      description: '船用兆瓦级动力模块的核心技术',
      path: '/products/sofc',
      icon: <Factory className="w-6 h-6" />,
      color: 'emerald',
    },
    {
      title: '零碳微电网',
      description: '绿色港口"冷热电联供"微网',
      path: '/solutions/power-storage',
      icon: <Battery className="w-6 h-6" />,
      color: 'blue',
    },
    {
      title: '工业降碳解决方案',
      description: '全栈式工业脱碳方案',
      path: '/solutions/industrial',
      icon: <Factory className="w-6 h-6" />,
      color: 'emerald',
    },
  ],
};

const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    border: 'border-emerald-100',
  },
  teal: {
    bg: 'bg-teal-50',
    text: 'text-teal-600',
    border: 'border-teal-100',
  },
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    border: 'border-blue-100',
  },
  cyan: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-600',
    border: 'border-cyan-100',
  },
  indigo: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-600',
    border: 'border-indigo-100',
  },
};

interface RelatedSolutionsProps {
  currentPath?: string;
}

export const RelatedSolutions = ({ currentPath: propPath }: RelatedSolutionsProps = {}) => {
  const location = useLocation();
  const currentPath = propPath || location.pathname;
  const items = relatedMap[currentPath];

  if (!items || items.length === 0) return null;

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">相关推荐</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item) => {
            const colors = colorClasses[item.color] || colorClasses.blue;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group block p-6 rounded-2xl border ${colors.border} ${colors.bg} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-xl ${colors.text} flex items-center justify-center mb-4 bg-white shadow-sm group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">
                  {item.description}
                </p>
                <span className={`inline-flex items-center text-sm font-medium ${colors.text} group-hover:gap-2 transition-all`}>
                  了解更多
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
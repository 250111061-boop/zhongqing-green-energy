import { Zap, Leaf, Globe, ShieldCheck } from 'lucide-react';

export const Stats = () => {
  const stats = [
    { id: 1, name: '已部署装机容量', value: '1.2 GW+', icon: Zap, color: 'text-blue-400' },
    { id: 2, name: '避免的二氧化碳排放', value: '3M+ 吨', icon: Leaf, color: 'text-green-400' },
    { id: 3, name: '服务的全球客户', value: '500+', icon: Globe, color: 'text-indigo-400' },
    { id: 4, name: '系统正常运行时间', value: '99.99%', icon: ShieldCheck, color: 'text-teal-400' },
  ];

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800" aria-label="核心数据指标">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div key={stat.id} className="text-center sm:text-left">
                <div className="flex justify-center sm:justify-start mb-4">
                  <IconComponent className={`w-8 h-8 ${stat.color}`} aria-hidden="true" />
                </div>
                <p className="text-4xl font-bold text-white mb-2 tracking-tight">{stat.value}</p>
                <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{stat.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

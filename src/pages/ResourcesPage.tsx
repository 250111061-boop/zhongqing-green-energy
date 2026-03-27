import { useEffect } from 'react';
import { Download, FileText, PlayCircle } from 'lucide-react';

export const ResourcesPage = () => {
  useEffect(() => {
    document.title = '资源中心 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">资源中心</h1>
          <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
            深入了解中氢绿能的技术实力与行业洞察
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
              <FileText className="text-blue-600 mr-3" size={32} /> 技术白皮书
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex-grow">《SOFC固体氧化物燃料电池技术白皮书》</h3>
                <ul className="text-sm text-slate-600 mb-6 space-y-2">
                  <li>• 技术原理与核心优势</li>
                  <li>• 热电联供系统架构</li>
                  <li>• 应用场景与经济性分析</li>
                </ul>
                <button className="flex items-center justify-center w-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors py-3 rounded-lg font-medium">
                  <Download size={18} className="mr-2" /> 填写表单下载
                </button>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex-grow">《甲醇制氢：破解氢能储运瓶颈的钥匙》</h3>
                <ul className="text-sm text-slate-600 mb-6 space-y-2">
                  <li>• 甲醇制氢工艺路线对比</li>
                  <li>• 成本结构深度解析</li>
                  <li>• 安全设计与运维规范</li>
                </ul>
                <button className="flex items-center justify-center w-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors py-3 rounded-lg font-medium">
                  <Download size={18} className="mr-2" /> 填写表单下载
                </button>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex-grow">《工业窑炉天然气掺氢改造指南》</h3>
                <ul className="text-sm text-slate-600 mb-6 space-y-2">
                  <li>• 技术可行性评估</li>
                  <li>• 改造方案设计</li>
                  <li>• 投资回报测算模型</li>
                </ul>
                <button className="flex items-center justify-center w-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors py-3 rounded-lg font-medium">
                  <Download size={18} className="mr-2" /> 填写表单下载
                </button>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
              <FileText className="text-blue-600 mr-3" size={32} /> 案例集
            </h2>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <div className="md:flex justify-between items-center">
                <div className="mb-6 md:mb-0">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">《零碳工业：武汉重工锻造炉掺氢改造项目实录》</h3>
                  <p className="text-slate-600">包含项目背景与挑战、技术方案详解、运行数据与效益分析、以及真实的客户证言。</p>
                </div>
                <button className="flex-shrink-0 flex items-center justify-center bg-blue-600 text-white hover:bg-blue-700 transition-colors px-6 py-3 rounded-lg font-medium">
                  <Download size={18} className="mr-2" /> 立即下载
                </button>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
              <PlayCircle className="text-blue-600 mr-3" size={32} /> 视频资料
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group cursor-pointer">
                <div className="aspect-video bg-slate-200 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors"></div>
                  <PlayCircle className="text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all z-10" size={48} />
                </div>
                <h3 className="font-bold text-slate-900">中氢绿能企业宣传片（3分钟）</h3>
              </div>
              <div className="group cursor-pointer">
                <div className="aspect-video bg-slate-200 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors"></div>
                  <PlayCircle className="text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all z-10" size={48} />
                </div>
                <h3 className="font-bold text-slate-900">SOFC技术原理动画（90秒）</h3>
              </div>
              <div className="group cursor-pointer">
                <div className="aspect-video bg-slate-200 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors"></div>
                  <PlayCircle className="text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all z-10" size={48} />
                </div>
                <h3 className="font-bold text-slate-900">武汉重工项目实地探访（5分钟）</h3>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

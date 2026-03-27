import { useEffect } from 'react';

export const EcosystemPage = () => {
  useEffect(() => {
    document.title = '合作生态 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">合作生态</h1>
          <p className="text-xl text-slate-300 font-light">与全球伙伴共建零碳未来产业链</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">合作模式</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="border border-slate-200 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">技术授权</h3>
              <p className="text-slate-600">提供甲醇制氢、SOFC、SOEC核心技术授权，助力合作伙伴快速构建本地化应用能力。</p>
            </div>
            <div className="border border-slate-200 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">供应链合作</h3>
              <p className="text-slate-600">全球供应商伙伴招募，共建高标准、低成本、强韧性的氢能产业供应链生态。</p>
            </div>
            <div className="border border-slate-200 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">产学研联合开发</h3>
              <p className="text-slate-600">与国内外顶尖高校、科研院所深度绑定，共建联合实验室，加速前沿技术商业化。</p>
            </div>
            <div className="border border-slate-200 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">EMC能源服务</h3>
              <p className="text-slate-600">为工业客户和园区提供零首付投资的节能降碳综合服务，实现互利共赢的分成模式。</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">我们的合作伙伴</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-slate-50 h-32 rounded-xl flex items-center justify-center text-xl font-bold text-slate-400">中船重工712研究所</div>
            <div className="bg-slate-50 h-32 rounded-xl flex items-center justify-center text-xl font-bold text-slate-400">华中科技大学</div>
            <div className="bg-slate-50 h-32 rounded-xl flex items-center justify-center text-xl font-bold text-slate-400">南方电网</div>
            <div className="bg-slate-50 h-32 rounded-xl flex items-center justify-center text-xl font-bold text-slate-400">武汉重工</div>
          </div>
        </div>
      </section>
    </div>
  );
};

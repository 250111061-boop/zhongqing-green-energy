import { ScrollReveal } from '../../components/common/ScrollReveal';

export const TermsPage = () => {
  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal animation="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">使用条款</h1>
            <p className="text-lg text-slate-400">生效日期：2026年03月27日</p>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal animation="fade-up" delay={0.2}>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. 接受条款</h2>
              <p className="text-slate-600 leading-relaxed">
                欢迎访问中氢绿能（湖北）科技有限公司（以下简称“中氢绿能”或“我们”）的官方网站。在您访问、浏览或使用本网站所提供的服务时，即视为您已无条件阅读、理解并同意接受本《使用条款》及相关法律法规的约束。如果您不同意本条款，请立即停止使用本网站。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. 知识产权声明</h2>
              <p className="text-slate-600 leading-relaxed">
                本网站上的所有内容，包括但不限于文本、图形、标识、按钮图标、图像、声音片段、数字下载资料、数据编辑和软件（以及其排版组合），均属于中氢绿能或相关内容提供者的专有财产，受中华人民共和国及国际版权、商标、专利等知识产权法律法规的绝对保护。未经我们的明确书面许可，严禁复制、篡改或大批量提取本站任何内容用于商业用途。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. 免责限制与保证</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                本网站资料与信息“按原样”提供，且仅供一般性参考与技术展示。我们尽最大努力确保网站上有关 SOFC、SOEC、甲醇制氢、EMC 能效改造等技术参数的准确性，但不对信息的绝对时效性和零误差作法定担保。
              </p>
              <p className="text-slate-600 leading-relaxed">
                在法律允许的最大范围内，因使用或无法使用本网站的内容导致的任何直接、间接或附带性损失，中氢绿能概不负责。所有最终的商业承诺与技术参数需以具体签署的商业书面合同为准。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. 外部链接</h2>
              <p className="text-slate-600 leading-relaxed">
                为提供便利，本网站可能会包含跳转到第三方网站的链接。这并不代表我们认可这些第三方网站的内容。中氢绿能对外部站点的安全策略、隐私做法以及内容的准确性不承担连带责任。
              </p>
            </section>

            <div className="border-t border-slate-100 pt-8 mt-12">
              <p className="text-slate-500 text-sm leading-relaxed">
                如对本站点的技术文档索要授权，或需进行官方商业合作确认，请联系我们的授权通道。感谢各位客户与合作伙伴的严格遵守。
              </p>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

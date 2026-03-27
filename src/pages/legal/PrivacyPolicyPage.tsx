import { ScrollReveal } from '../../components/common/ScrollReveal';

export const PrivacyPolicyPage = () => {
  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal animation="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">隐私政策</h1>
            <p className="text-lg text-slate-400">更新日期：2026年03月27日</p>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal animation="fade-up" delay={0.2}>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. 信息收集</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                中氢绿能（以下简称“我们”）高度重视您的隐私。当您访问我们的网站、使用我们的服务或与我们联系时，我们可能会收集以下类型的信息：
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>联系信息（如姓名、电子邮件、电话号码、公司名称），主要用于处理您的咨询或业务请求。</li>
                <li>技术信息（如 IP 地址、浏览器类型、设备信息及访问日志），用于网站的安全性与访问体验优化。</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. 信息的处理与使用</h2>
              <p className="text-slate-600 leading-relaxed">
                我们收集您的信息主要用于：响应您的业务咨询和定制化需求；改善和优化官网的用户体验；提供系统升级、维护及客户支持服务；发送与您业务可能相关的技术资料与最新动态（在您允许的前提下）。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. 信息的保护与共享</h2>
              <p className="text-slate-600 leading-relaxed">
                我们将采用行业标准的物理、技术和行政安全措施来保护您的个人信息，防止未经授权的访问、披露或丢失。我们承诺不会将您的个人数据出售给任何第三方。仅在涉及提供必须的第三方服务配合，或遵循法律法规强制要求的范围内，可能会有条件地共享您的信息。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. 您的权利</h2>
              <p className="text-slate-600 leading-relaxed">
                依据适用的数据保护法律，您有权要求查阅、更正或删除我们持有的您的个人数据。如果您需要行使上述权利或有任何关于隐私方面的疑问，请随时联系我们的法务与合规团队。
              </p>
            </section>

            <div className="border-t border-slate-100 pt-8 mt-12">
              <p className="text-slate-500 text-sm leading-relaxed">
                如对本隐私政策有任何疑问，请通过 <a href="mailto:legal@shge.net" className="text-blue-600 hover:underline">legal@shge.net</a> 与我们取得联系。本政策自发布之日起生效，我们保留随时修改的权利。
              </p>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

import { Link } from 'react-router-dom';

export const CTA = () => {
  return (
    <section className="py-20 bg-blue-600" aria-labelledby="cta-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold text-white mb-6">准备好为您的企业提供可靠、清洁的能源了吗？</h2>
        <p className="text-blue-100 text-lg mb-10">联系我们的能源专家，了解中氢绿能平台如何满足您的特定业务需求，实现降本增效与碳减排目标。</p>
        <Link to="/contact" className="inline-block bg-white text-blue-600 hover:bg-slate-100 px-8 py-4 rounded-full text-lg font-bold transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600">
          联系销售团队
        </Link>
      </div>
    </section>
  );
};

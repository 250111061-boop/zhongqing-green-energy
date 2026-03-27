export const Leadership = () => {
  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: '创始人兼首席执行官',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Marcus Johnson',
      role: '首席技术官',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Elena Rodriguez',
      role: '首席运营官',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'David Kim',
      role: '全球销售与战略副总裁',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop',
    }
  ];

  return (
    <section className="py-24 bg-slate-50" aria-labelledby="leadership-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="leadership-heading" className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">领导团队</h2>
          <p className="text-lg text-slate-600">
            我们的高管团队汇集了能源、技术、制造和商业领域的顶尖人才，共同致力于驱动全球能源转型。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <article
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name}，${member.role}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 text-center sm:text-left">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium text-sm">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

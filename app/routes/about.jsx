export function meta() {
  return [
    { title: "About — DevBlog" },
    { name: "description", content: "About this blog." },
  ];
}

export default function About() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
        About DevBlog
      </h1>
      <p className="text-slate-400 text-sm mb-8">A place for developers, by developers.</p>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-4">
        <p className="text-slate-700 leading-relaxed">
          Welcome to DevBlog — a place where we explore modern web development
          topics including React, React Router, state management, and the future
          of the web.
        </p>
        <p className="text-slate-700 leading-relaxed">
         You have the ability to add and delete posts. On top of this you have the ability to edit those post so do not do anything sneaky.
        </p>
      </div>

      {/* Stats row */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        {[
          { label: "Posts", value: "3" },
          { label: "Authors", value: "3" },
          { label: "Topics", value: "React" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-slate-200 p-4 text-center"
          >
            <p className="text-xl font-bold text-blue-600">{stat.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

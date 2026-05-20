import { useParams, useNavigate } from "react-router";
import { posts, users, deletePost } from "../data/posts.js";

export function meta({ params }) {
  const post = posts.find((p) => p.id === Number(params.postId));
  return [
    { title: post ? `${post.title} — DevBlog` : "Post Not Found" },
    { name: "description", content: post ? post.content : "Post not found." },
  ];
}

export default function PostView() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === Number(postId));
  const author = post ? users.find((u) => u.id === post.userId) : null;

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${post.title}"? This cannot be undone.`
    );
    if (!confirmed) return;
    deletePost(Number(postId));
    navigate("/");
  }

  if (!post) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl font-black text-slate-200 mb-4">404</p>
        <p className="text-slate-500 mb-6">No post found with ID "{postId}".</p>
        <button
          onClick={() => navigate("/")}
          className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors cursor-pointer border-none"
        >
          ← Return to Feed
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Back link */}
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors mb-8 cursor-pointer bg-transparent border-none p-0"
      >
        ← Back to feed
      </button>

      {/* Post card */}
      <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Card header */}
        <div className="px-8 pt-8 pb-6 border-b border-slate-100">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold text-slate-900 leading-snug">
              {post.title}
            </h1>
            {/* Action buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => navigate(`/post/${postId}/edit`)}
                className="px-3 py-1.5 text-xs font-semibold text-amber-700 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer border-none"
              >
                ✏️ Edit
              </button>
              <button
                onClick={handleDelete}
                className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors cursor-pointer border-none"
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          {/* Author badge */}
          {author && (
            <div className="mt-4 flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                {author.name.charAt(0)}
              </div>
              <span className="text-sm text-slate-500">
                {author.name}
                <span className="ml-1.5 text-xs text-slate-300">#{author.id}</span>
              </span>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="px-8 py-7">
          <p className="text-slate-700 text-base leading-relaxed">
            {post.content}
          </p>
        </div>
      </article>
    </div>
  );
}

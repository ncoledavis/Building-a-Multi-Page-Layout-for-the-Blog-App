import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { posts, updatePost } from "../data/posts.js";

export function meta({ params }) {
  const post = posts.find((p) => p.id === Number(params.postId));
  return [
    { title: post ? `Edit: ${post.title} — DevBlog` : "Post Not Found" },
  ];
}

const fieldClass =
  "w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

export default function EditPost() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === Number(postId));

  const [title, setTitle] = useState(post ? post.title : "");
  const [content, setContent] = useState(post ? post.content : "");
  const [error, setError] = useState("");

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

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Both title and content are required.");
      return;
    }
    updatePost(Number(postId), title.trim(), content.trim());
    navigate(`/post/${postId}`);
  }

  return (
    <div className="max-w-2xl">
      {/* Back link */}
      <button
        onClick={() => navigate(`/post/${postId}`)}
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors mb-8 cursor-pointer bg-transparent border-none p-0"
      >
        ← Back to post
      </button>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Edit Post
        </h1>
        <p className="mt-1 text-slate-500 text-sm">
          Make your changes and save.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        {error && (
          <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div className="space-y-1.5">
            <label htmlFor="title" className="block text-sm font-semibold text-slate-700">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={fieldClass}
            />
          </div>

          {/* Content */}
          <div className="space-y-1.5">
            <label htmlFor="content" className="block text-sm font-semibold text-slate-700">
              Content
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              className={`${fieldClass} resize-y font-sans`}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-colors cursor-pointer border-none"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => navigate(`/post/${postId}`)}
              className="px-5 py-2.5 bg-slate-100 text-slate-600 text-sm font-semibold rounded-lg hover:bg-slate-200 transition-colors cursor-pointer border-none"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

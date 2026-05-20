import { useState } from "react";
import { useNavigate } from "react-router";
import { addPost, users } from "../data/posts.js";

export function meta() {
  return [
    { title: "New Post — DevBlog" },
    { name: "description", content: "Create a new blog post." },
  ];
}

const fieldClass =
  "w-full px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

export default function NewPost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [userId, setUserId] = useState(users[0].id);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Both title and content are required.");
      return;
    }
    const newPost = addPost(title.trim(), content.trim(), userId);
    navigate(`/post/${newPost.id}`);
  }

  return (
    <div className="max-w-2xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          New Post
        </h1>
        <p className="mt-1 text-slate-500 text-sm">
          Fill in the details below and hit publish.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        {error && (
          <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Author */}
          <div className="space-y-1.5">
            <label htmlFor="author" className="block text-sm font-semibold text-slate-700">
              Author
            </label>
            <select
              id="author"
              value={userId}
              onChange={(e) => setUserId(Number(e.target.value))}
              className={fieldClass}
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  #{user.id} — {user.name}
                </option>
              ))}
            </select>
          </div>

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
              placeholder="Give your post a title..."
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
              placeholder="Write something interesting..."
              rows={6}
              className={`${fieldClass} resize-y font-sans`}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors cursor-pointer border-none"
            >
              Publish Post
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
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

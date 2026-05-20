import { useState } from "react";
import { Link } from "react-router";
import { posts, users } from "../data/posts.js";

export function meta() {
  return [
    { title: "DevBlog — Home" },
    { name: "description", content: "A list of all blog posts." },
  ];
}

export default function Index() {
  const [authorSearch, setAuthorSearch] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("all");

  // Filter the users list by the search query (case-insensitive)
  const matchedUsers = users.filter((u) =>
    u.name.toLowerCase().includes(authorSearch.toLowerCase())
  );

  // When a search is active, only show posts whose author matched the search.
  // Then apply the pill filter on top of that.
  const searchFilteredIds = authorSearch.trim()
    ? new Set(matchedUsers.map((u) => u.id))
    : null;

  const visiblePosts = posts.filter((p) => {
    const passesSearch = searchFilteredIds ? searchFilteredIds.has(p.userId) : true;
    const passesFilter = selectedUserId === "all" || p.userId === Number(selectedUserId);
    return passesSearch && passesFilter;
  });

  // If a search narrows things down, reset the pill filter to "all" automatically
  // so the two controls don't conflict in a confusing way — we handle this by
  // only showing pill buttons for users that matched the search.
  const visibleUsers = authorSearch.trim() ? matchedUsers : users;

  function handleSearchChange(e) {
    setAuthorSearch(e.target.value);
    // Reset pill selection when the search changes so results stay intuitive
    setSelectedUserId("all");
  }

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Latest Posts
        </h1>
        <p className="mt-1 text-slate-500 text-sm">
          {posts.length} {posts.length === 1 ? "post" : "posts"} published
        </p>
      </div>

      {/* Search bar */}
      <div className="mb-3">
        <div className="relative">
          <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400 pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            value={authorSearch}
            onChange={handleSearchChange}
            placeholder="Search authors by name..."
            className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-slate-400"
          />
          {/* Clear button */}
          {authorSearch && (
            <button
              onClick={() => { setAuthorSearch(""); setSelectedUserId("all"); }}
              className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer bg-transparent border-none text-lg"
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* Live search results hint */}
        {authorSearch.trim() && (
          <p className="mt-1.5 text-xs text-slate-400 pl-1">
            {matchedUsers.length === 0
              ? "No authors match that name."
              : `Showing posts by ${matchedUsers.map((u) => u.name).join(", ")}`}
          </p>
        )}
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-3 mb-6 p-4 bg-white rounded-xl border border-slate-200">
        <span className="text-sm font-semibold text-slate-600 shrink-0">
          Filter by author
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedUserId("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border-none ${
              selectedUserId === "all"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All
          </button>
          {visibleUsers.map((user) => (
            <button
              key={user.id}
              onClick={() => setSelectedUserId(String(user.id))}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border-none ${
                selectedUserId === String(user.id)
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {user.name}
            </button>
          ))}
        </div>
      </div>

      {/* Post list */}
      {visiblePosts.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="font-medium">
            {authorSearch.trim()
              ? "No posts match your search."
              : "No posts from this author yet."}
          </p>
        </div>
      ) : (
        <ul className="space-y-3 list-none p-0">
          {visiblePosts.map((post) => {
            const author = users.find((u) => u.id === post.userId);
            return (
              <li key={post.id}>
                <Link
                  to={`/post/${post.id}`}
                  className="group flex items-center justify-between p-5 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all no-underline"
                >
                  <div>
                    <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-base">
                      {post.title}
                    </p>
                    {author && (
                      <p className="mt-1 text-xs text-slate-400">
                        by {author.name} · #{author.id}
                      </p>
                    )}
                  </div>
                  <span className="text-slate-300 group-hover:text-blue-400 transition-colors text-lg ml-4">
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

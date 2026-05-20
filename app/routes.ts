import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.jsx"),
  route("about", "routes/about.jsx"),
  route("post/:postId", "routes/post.$postId.jsx"),
  route("post/:postId/edit", "routes/post.$postId.edit.jsx"),
  route("new-post", "routes/new-post.jsx"),
] satisfies RouteConfig;

// Module-level array acts as an in-memory data store for the session.
// Because this module is cached by the JS runtime, changes persist
// across route navigations without needing a database.

export const users = [
  { id: 1, name: 'Alice Johnson' },
  { id: 2, name: 'Bob Smith' },
  { id: 3, name: 'Carol White' },
];

export const posts = [
  { id: 1, title: 'React Router Tips',   content: 'Use Link instead of anchor tags...', userId: 1 },
  { id: 2, title: 'State Management',    content: 'Context API vs Redux...',             userId: 2 },
  { id: 3, title: 'The Future of Web',   content: 'AI and React are merging...',         userId: 3 },
];

/**
 * Adds a new post to the in-memory store.
 * @param {string} title
 * @param {string} content
 * @param {number} userId - id of the authoring user
 * @returns {object} the newly created post
 */
export function addPost(title, content, userId) {
  const nextId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1;
  const newPost = { id: nextId, title, content, userId: Number(userId) };
  posts.push(newPost);
  return newPost;
}

/**
 * Updates an existing post in the in-memory store by id.
 * Mutates the object in place so all references stay in sync.
 * @param {number} id
 * @param {string} title
 * @param {string} content
 * @returns {object|null} the updated post, or null if not found
 */
export function updatePost(id, title, content) {
  const post = posts.find((p) => p.id === id);
  if (!post) return null;
  post.title = title;
  post.content = content;
  return post;
}

/**
 * Removes a post from the in-memory store by id.
 * Uses splice to mutate the shared array in place.
 * @param {number} id
 * @returns {boolean} true if deleted, false if not found
 */
export function deletePost(id) {
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
}

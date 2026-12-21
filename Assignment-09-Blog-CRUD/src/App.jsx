
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:3001/posts";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Technology");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API);
      setPosts(response.data);
      setError("");
    } catch {
      setError("Unable to load blogs. Please check the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setCategory("Technology");
    setContent("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !content.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const wordCount = content.trim().split(/\s+/).length;

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words.");
      return;
    }

    const postData = {
      title,
      author,
      category,
      content,
      date: new Date().toISOString().split("T")[0],
    };

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, postData);
        alert("Blog updated successfully!");
      } else {
        await axios.post(API, postData);
        alert("Blog published successfully!");
      }

      resetForm();
      fetchPosts();
    } catch {
      alert("Something went wrong. Please try again.");
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setAuthor(post.author);
    setCategory(post.category);
    setContent(post.content);
    setEditingId(post.id);
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      setSelectedPost(null);
      fetchPosts();
    } catch {
      alert("Unable to delete blog.");
    }
  };

  const filteredPosts = posts.filter((post) =>
    `${post.title} ${post.author} ${post.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>My BlogSpace</h1>
          <p>Share your thoughts with the world.</p>
        </div>
        <span className="blog-count">{posts.length} Blogs</span>
      </header>

      <main>
        <section className="form-section">
          <h2>{editingId ? "Edit Your Blog" : "Create a New Blog"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Blog Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Author Name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Technology</option>
              <option>Education</option>
              <option>Lifestyle</option>
              <option>Travel</option>
              <option>Food</option>
              <option>Other</option>
            </select>

            <textarea
              placeholder="Write your blog content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="6"
            />

            <p className="word-count">
              {content.trim() ? content.trim().split(/\s+/).length : 0} / 1000 words
            </p>

            <div className="form-buttons">
              <button type="submit">
                {editingId ? "Update Blog" : "Publish Blog"}
              </button>

              {editingId && (
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="blog-section">
          <div className="section-heading">
            <h2>Explore Blogs</h2>

            <input
              type="text"
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <p className="message">Loading blogs...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : filteredPosts.length === 0 ? (
            <p className="message">No blogs found. Create your first blog!</p>
          ) : (
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <article className="blog-card" key={post.id}>
                  <span className="category">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p className="author">By {post.author}</p>
                  <p className="date">{post.date}</p>

                  <p className="preview">
                    {post.content.length > 120
                      ? post.content.slice(0, 120) + "..."
                      : post.content}
                  </p>

                  <div className="card-buttons">
                    <button onClick={() => setSelectedPost(post)}>
                      Read More
                    </button>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(post)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {selectedPost && (
          <div className="modal-overlay">
            <div className="modal">
              <button
                className="close-btn"
                onClick={() => setSelectedPost(null)}
              >
                ×
              </button>

              <span className="category">{selectedPost.category}</span>
              <h2>{selectedPost.title}</h2>
              <p className="author">By {selectedPost.author}</p>
              <p className="date">{selectedPost.date}</p>
              <p className="full-content">{selectedPost.content}</p>

              <button
                className="edit-btn"
                onClick={() => handleEdit(selectedPost)}
              >
                Edit Blog
              </button>
            </div>
          </div>
        )}
      </main>

      <footer>
        <p>© 2026 My BlogSpace | Built with React and JSON Server</p>
      </footer>
    </div>
  );
}

export default App;

import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import UserCard from "../components/UserCard";
import "../styles/pages.css";

const BASE = "https://jsonplaceholder.typicode.com";

export default function UserProfile() {
  const { id } = useParams();

  // Fetch user details
  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch(`${BASE}/users/${id}`);

  // Fetch user's posts
  const {
    data: userPosts,
    loading: postsLoading,
  } = useFetch(`${BASE}/posts?userId=${id}`);

  // Loading state
  if (userLoading || postsLoading)
    return <p className="status">Loading…</p>;

  // Error state
  if (userError)
    return (
      <p className="status status--error">
        Something went wrong.
      </p>
    );

  return (
    <section className="page">
      {/* User Info Card */}
      <UserCard
        name={user.name}
        email={user.email}
        company={user.company}
        website={user.website}
      />

      <h2 className="page__subheading">
        Posts by {user.name}
      </h2>

      <ul className="user-posts">
        {userPosts &&
          userPosts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`}>
                {post.title}
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
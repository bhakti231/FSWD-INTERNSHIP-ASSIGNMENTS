import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import UserCard from "./components/UserCard.jsx";
import { getUsers } from "./services/userService.js";

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  return (
    <>
      <Header />
      <main className="container">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </main>
    </>
  );
}

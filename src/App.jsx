import { useEffect, useState } from "react";
import SubmitForm from "./components/SubmitForm";
import UserCard from "./components/UserCard";

export default function App() {
  const [users, setUsers] = useState([]);
  async function getUsers() {
    try {
      const res = await fetch("http://127.0.0.1:5000/users");
      const { users } = await res.json();
      setUsers(users);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <SubmitForm getUsers={getUsers} />
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

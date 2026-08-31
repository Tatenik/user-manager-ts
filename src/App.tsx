import { useAppDispatch, useAppSelector } from "./store";
import {
  addUser,
  deleteUserById,
} from "./store/users/usersReducer/usersReducer";
import { v4 as uuidv4 } from "uuid";
import "./styles/index.css";

function App() {
  const dispatch = useAppDispatch();
  const { userData } = useAppSelector((state) => state.users);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = e.target as typeof e.target & {
      username: { value: string };
    };
    dispatch(addUser({ id: uuidv4(), name: target.username.value }));
    e.currentTarget.reset();
  };

  const handleDeleteCurrentUser = (userId: string) => {
    dispatch(deleteUserById(userId));
  };

  return (
    <div className="users-container">
      <h1>Users</h1>
      <form onSubmit={handleSubmit} className="user-form">
        <input type="text" name="username" placeholder="New user name" />
        <button type="submit" className="add-user">
          Add User
        </button>
      </form>
      <div className="user-list">
        {userData.map((user) => (
          <div key={user.id} className="user-item">
            <p>{user.name}</p>
            <button
              onClick={() => handleDeleteCurrentUser(user.id)}
              className="delete"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

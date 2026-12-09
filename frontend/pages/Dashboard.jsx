import { useAuth } from "../hooks/useAuth";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>

      {user && (
        <>
          <p>
            Usuario: {user.username}
          </p>

          <p>
            Email: {user.email}
          </p>

          <p>
            Rol: {user.role}
          </p>
        </>
      )}
    </div>
  );
};

export default Dashboard;
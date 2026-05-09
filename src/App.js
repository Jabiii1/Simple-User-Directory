import React, { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch');
        }

        const data = await response.json();

        setUsers(data.slice(0, 5));
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: 'center' }}>Loading users...</h2>;
  }

  if (error) {
    return <h2>Failed to fetch users.</h2>;
  }

  return (
    <div
      style={{
        backgroundColor: '#dceeff',
        minHeight: '100vh',
        padding: '20px',
        fontFamily: 'Arial',
      }}
    >
      <h1 style={{ textAlign: 'center' }}>SIMPLE USER DIRECTORY</h1>
      <h2 style={{ textAlign: 'center' }}>Jayvee C. Garcia</h2>
      <h2 style={{ textAlign: 'center' }}>BSIT-2A</h2>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            backgroundColor: 'white',
            padding: '20px',
            marginBottom: '20px',
            borderRadius: '10px',
            width: '80%',
            marginLeft: 'auto',
            marginRight: 'auto',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          }}
        >
          <ul>
            <li>Name: {user.name}</li>
            <li>Email: {user.email}</li>
            <li>Company: {user.company.name}</li>
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;

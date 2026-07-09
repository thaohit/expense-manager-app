import React from 'react';
import { useAuth } from '../stores/authStore';

export default function Home() {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: 24 }}>
      <h1>Welcome{user?.name ? `, ${user.name}` : ''}!</h1>
      <p>This is the frontend foundation (Sprint 7).</p>
      <button onClick={logout}>Sign out</button>
    </div>
  );
}

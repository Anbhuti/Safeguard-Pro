import React from 'react';
import { useNavigate } from 'react-router-dom';
import Auth from '../components/Auth';
import type { User } from '../api';

export default function AuthPage({ defaultStep }: { defaultStep?: 'login' | 'signup' }) {
  const navigate = useNavigate();

  const handleLogin = (user: User) => {
    localStorage.setItem('safeguard_user', JSON.stringify(user));
    navigate('/dashboard');
  };

  return <Auth onLogin={handleLogin} defaultStep={defaultStep} />;
}

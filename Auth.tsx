import React, { useState } from 'react';
import { Page } from '../types';
import { useTranslation } from '../services/i18n';

interface AuthProps {
  onAuthSuccess: (email: string) => void;
  setCurrentPage: (page: Page) => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess, setCurrentPage }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError(t('auth_error_fill_fields'));
      return;
    }

    const users = JSON.parse(localStorage.getItem('hadith_zone_users') || '{}');

    if (isLogin) {
      // Login logic
      if (users[email] && users[email] === password) {
        onAuthSuccess(email);
      } else {
        setError(t('auth_error_wrong_credentials'));
      }
    } else {
      // Sign up logic
      if (users[email]) {
        setError(t('auth_error_email_exists'));
      } else {
        const newUsers = { ...users, [email]: password };
        localStorage.setItem('hadith_zone_users', JSON.stringify(newUsers));
        onAuthSuccess(email);
      }
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl animate-fade-in-up border-t-4 border-teal-500">
      <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-6 text-center">
        {isLogin ? t('auth_login_title') : t('auth_signup_title')}
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">{t('auth_email_label')}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">{t('auth_password_label')}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full py-3 px-4 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-colors"
        >
          {isLogin ? t('auth_login_button') : t('auth_signup_button')}
        </button>
      </form>
      <div className="mt-6 text-center">
        <button onClick={() => setIsLogin(!isLogin)} className="text-sm text-teal-600 dark:text-teal-400 hover:underline">
          {isLogin ? t('auth_toggle_signup') : t('auth_toggle_login')}
        </button>
      </div>
    </div>
  );
};

export default Auth;
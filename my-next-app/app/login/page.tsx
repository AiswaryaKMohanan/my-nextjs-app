'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    // Mock login API call
    try {
      // const res = await fetch('/api/login', { ... })
      console.log({ email, password });
      setError('');
      alert('Logged in successfully! (mock)');
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white shadow-md rounded-md">
        {/* Amazon Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/amazon-logo.jfif" // replace with your logo
            alt="Amazon Logo"
            width={120}
            height={40}
          />
        </div>

        <h1 className="text-2xl font-bold mb-4">Sign-In</h1>

        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}

        <form onSubmit={handleLogin} className="flex flex-col">
          <label htmlFor="email" className="mb-1 font-semibold">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            placeholder="you@example.com"
          />

          <label htmlFor="password" className="mb-1 font-semibold">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-4 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            placeholder="********"
          />

          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded mb-4"
          >
            Sign-In
          </button>
        </form>

        <p className="text-xs text-gray-500 mb-4">
          By continuing, you agree to Amazon&apos;s Conditions of Use and Privacy Notice.
        </p>

        <div className="border-t border-gray-300 pt-4">
          <p className="text-center text-gray-700 mb-2">New to Amazon?</p>
          <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded">
            Create your Amazon account
          </button>
        </div>
      </div>
    </div>
  );
}

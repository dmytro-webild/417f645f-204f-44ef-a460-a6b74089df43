"use client";

import { useState } from 'react';
import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';
import ContactSplit from '@/components/sections/contact/ContactSplit';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <ContactSplit
            tag={mode === 'login' ? 'Login' : 'Sign Up'}
            title={mode === 'login' ? 'Welcome Back' : 'Join Epay Stock'}
            description={mode === 'login' ? 'Access your dashboard and start earning.' : 'Create an account to start your investment journey.'}
            buttonText={mode === 'login' ? 'Sign In' : 'Create Account'}
            background={{ variant: 'plain' }}
            useInvertedBackground={false}
            onSubmit={(email) => console.log(mode, email)}
          />
          <button 
            className="mt-4 w-full text-center text-sm hover:underline"
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          >
            {mode === 'login' ? 'Need an account? Sign up' : 'Already have an account? Log in'}
          </button>
        </div>
      </div>
    </ThemeProvider>
  );
}
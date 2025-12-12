import React, { Suspense } from 'react';
import LandingPage from './pages/LandingPage';
const AuthApp = React.lazy(() => import('authApp/App'));

export default function App() {
  return (
    <>
      <LandingPage />
      <Suspense fallback={<div>Loading Auth...</div>}>
        <AuthApp />
      </Suspense>
    </>
  );
}

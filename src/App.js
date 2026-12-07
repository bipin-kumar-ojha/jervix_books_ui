import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider, ResumeProvider } from './context';
import { AppRoutes } from './routes';

function App() {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider>
        <ResumeProvider>
          <AppRoutes />
        </ResumeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

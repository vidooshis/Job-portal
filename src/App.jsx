
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './layout/applayout';
import { ThemeProvider } from './components/theme-provider';

import LandingPage from './pages/landing';
import Onboarding from './pages/onboarding';
import JobPage from './pages/job';
import JobListing from './pages/joblisting';
import MyJobs from './pages/myjobs';
import PostJob from './pages/postjob';
import SavedJobs from './pages/savedjobs';    
import ProtectedRoute from './components/protected-route';


import './App.css';

const router= createBrowserRouter([
  {
    element:<AppLayout/>,
    children:[
      {
        path: '/',
        element: <LandingPage/>
      },
      {
        
        path: '/onboarding',
        element: 
        <ProtectedRoute>
          <Onboarding/>
        </ProtectedRoute>
      },
      {
        path: '/jobs',
        element: 
        <ProtectedRoute>
          <JobListing/>
        </ProtectedRoute>
      },
      {
        path: '/job/:id',
        element: 
        <ProtectedRoute>
          <JobPage/>
        </ProtectedRoute>
      },
      {
        path: '/post-job',
        element: 
        <ProtectedRoute>
          <PostJob/>
        </ProtectedRoute>
      },
      {
        path: '/saved-jobs',
        element: 
        <ProtectedRoute>
          <SavedJobs/>
        </ProtectedRoute>
      },
      {
        path: '/my-jobs',
        element: 
        <ProtectedRoute>
          <MyJobs/>
        </ProtectedRoute>
      },
      
    ],
  },
]);
function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router}/>
    </ThemeProvider>
  );
}

export default App

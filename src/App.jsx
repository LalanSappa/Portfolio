import Navbar from './navbar';
import Home from './home';
import About from './about';
import './App.css';
import Location from './location';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
function Layout() {
  
  return (
    <>
      <Navbar></Navbar>
      <Outlet></Outlet>
    </>
  )
}
function App() {
  const router = createBrowserRouter([
    {
      path: "/", element: <Layout></Layout>,
      children: [
        { index: true, element: <Home></Home> },
        { path: '/home', element: <Home></Home> },
        { path: '/about', element: <About></About> },
        { path: '/location', element: <Location></Location> },
      ]
    }
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}
export default App;
import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom';
import useAuthStore from './store/useAuthStore';

import Header from './fragment/Header';
import Nav from './fragment/Nav';
import Footer from './fragment/Footer';

import PrivateRoute from './router/PrivateRoute';
import PublicRoute from './router/PublicRoute';

import ContactList from './page/ContactList';
import ContactRead from './page/ContactRead';
import ContactLogin from './page/ContactLogin';
import ContactWrite from './page/ContactWrite';
import ContactUpdate from './page/ContactUpdate';
import { useEffect } from 'react';

function App() {
  const location = useLocation();
  const {readLogin} = useAuthStore();

  useEffect(()=>{
    readLogin()
  }, [location]);  

  return (
    <div className='App'>
      <Header />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<ContactList />} />
          <Route path="/list" element={<ContactList />} />
          <Route path="/read" element={<ContactRead/>} />
          <Route path="/login" element={<PublicRoute element={<ContactLogin/>} />} />
          <Route path="/write" element={<PrivateRoute element={<ContactWrite/>} />} />
          <Route path="/update" element={<PrivateRoute element={<ContactUpdate/>} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

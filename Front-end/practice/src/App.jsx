import React from 'react';
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from './components/Home/Home'
import Login from './components/Login/Login';
import Signup from './components/Signup/Signup';
import ProtectedRoute from './components/ProtectedRoute';
const App = () => {
  return (
   <BrowserRouter>
<Routes>
  <Route path="/signup" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route
    path="/"
    element={
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    }
  />
</Routes>
   </BrowserRouter>
  );
};

export default App;
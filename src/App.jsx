import {  Routes, Route } from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import PrivateRoute from "./PrivateRoute";
import Department from "./Department";

function App() {
  return (
    

      <Routes>

        <Route path="/" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/department"
          element={
            <PrivateRoute>
              <Department />
            </PrivateRoute>
          }
        />

      </Routes>

  );
}

export default App;

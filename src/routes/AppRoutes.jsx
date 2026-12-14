import { Routes, Route } from "react-router-dom";
import ProtectedRoute from './ProtectedRoute'
import HomePage from "../views/pages/HomePage";
import SignInPage from '../views/pages/SignInPage';
import SignUpPage from '../views/pages/SignUpPage';
import PageNotFound from '../views/pages/PageNotFound';


function AppRoutes(props) {
    return (
        // Exercise 4.
        <Routes>
            <Route index element={/*<ProtectedRoute>*/<HomePage {...props} />/*</ProtectedRoute>*/} />
            <Route path="/signIn" element={<SignInPage />} />
            <Route path="/signUp" element={<SignUpPage />} />

            <Route path="*" element={<PageNotFound />} />
        </Routes>
        // Exercise 4 end.
    );
}

export default AppRoutes
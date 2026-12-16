import { Routes, Route } from "react-router-dom";
import ProtectedRoute from './ProtectedRoute'
import HomePage from "../pages/HomePage";
import WatchlistPage from "../pages/WatchlistPage";
import DetailsPage from "../pages/DetailsPage";
import SignInPage from '../pages/SignInPage';
import SignUpPage from '../pages/SignUpPage';
import PageNotFound from '../pages/PageNotFound';
import SearchPage from '../pages/SearchPage';


function AppRoutes(props) {
    return (
        // Exercise 4.
        <Routes>
            <Route index element={<HomePage {...props} />} />
            
            <Route path="/signIn" element={<SignInPage />} />
            <Route path="/signUp" element={<SignUpPage />} />

            <Route path="/watchlist" element={<ProtectedRoute><WatchlistPage /></ProtectedRoute>} />
            <Route path="/search" element={<ProtectedRoute><SearchPage /></ProtectedRoute>} />
            <Route path="/details/:mediaType/:id" element={<ProtectedRoute><DetailsPage /></ProtectedRoute>} />

            <Route path="*" element={<PageNotFound />} />
        </Routes>
        // Exercise 4 end.
    );
}

export default AppRoutes
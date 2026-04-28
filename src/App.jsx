import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import About from "./pages/About";
import Blog from "./pages/Blog";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import GroupPlanning from "./pages/GroupPlanning";
import BudgetEstimator from "./pages/BudgetEstimator";
import CommunityVoting from "./pages/CommunityVoting";
import BucketListPage from "./pages/BucketListPage"; 

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/about" element={<About />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/group-planning" element={<GroupPlanning />} />
      <Route path="/budget-estimator" element={<BudgetEstimator />} />
      <Route path="/community-voting" element={<CommunityVoting />} />
      <Route path="/bucket-list" element={<BucketListPage />} /> 
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>
  );
}

import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import Calendar from "./pages/Calendar";

import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import ProtectedRoute from "./routes/protected.route";
import ForgotPasswordForm from "./pages/AuthPages/forgot-password";
import VerifyOtpForm from "./pages/AuthPages/verify-otp";

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route element={<ProtectedRoute />}>
              <Route index path="/" element={<Home />} />
              <Route path="/calendar" element={<Calendar />} />
            </Route>
          </Route>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/forgot-password" element={<ForgotPasswordForm />} />
          <Route path="/verify-otp" element={<VerifyOtpForm />} />


          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </Router>
    </>
  );
}

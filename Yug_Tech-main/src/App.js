import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

// Eager load Home and global shell components for fastest initial LCP
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollTop";
import ScrollProgress from "./components/ScrollProgress";
import WhatsAppButton from "./components/WhatsAppButton";
import MetaTags from "./components/MetaTags";
import TrackingManager from "./components/TrackingManager";

// Code-split secondary routes for faster initial JS execution (Core Web Vitals INP & LCP)
const Courses = lazy(() => import("./pages/Courses"));
const Services = lazy(() => import("./pages/Services"));
const SeoServicesAhmedabad = lazy(() => import("./pages/SeoServicesAhmedabad"));
const SocialMediaMarketingAhmedabad = lazy(() => import("./pages/SocialMediaMarketingAhmedabad"));
const WebsiteDevelopmentAhmedabad = lazy(() => import("./pages/WebsiteDevelopmentAhmedabad"));
const GoogleBusinessProfileManagementAhmedabad = lazy(() => import("./pages/GoogleBusinessProfileManagementAhmedabad"));
const PerformanceMarketingAhmedabad = lazy(() => import("./pages/PerformanceMarketingAhmedabad"));
const DigitalMarketingAhmedabad = lazy(() => import("./pages/DigitalMarketingAhmedabad"));
const CrmDevelopmentAhmedabad = lazy(() => import("./pages/CrmDevelopmentAhmedabad"));
const ErpDevelopmentAhmedabad = lazy(() => import("./pages/ErpDevelopmentAhmedabad"));
const GoogleAdsManagementAhmedabad = lazy(() => import("./pages/GoogleAdsManagementAhmedabad"));
const MetaAdsManagementAhmedabad = lazy(() => import("./pages/MetaAdsManagementAhmedabad"));
const MobileAppDevelopmentAhmedabad = lazy(() => import("./pages/MobileAppDevelopmentAhmedabad"));
const EcommerceDevelopmentAhmedabad = lazy(() => import("./pages/EcommerceDevelopmentAhmedabad"));

const Internship = lazy(() => import("./pages/Internship"));
const WebDevelopmentInternshipAhmedabad = lazy(() => import("./pages/WebDevelopmentInternshipAhmedabad"));
const PythonInternshipAhmedabad = lazy(() => import("./pages/PythonInternshipAhmedabad"));
const DigitalMarketingInternshipAhmedabad = lazy(() => import("./pages/DigitalMarketingInternshipAhmedabad"));

const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const BacklinkGuide = lazy(() => import("./pages/BacklinkGuide"));
const NotFound = lazy(() => import("./pages/NotFound"));

const FullStackCourse = lazy(() => import("./pages/FullStackCourse"));
const PythonCourse = lazy(() => import("./pages/PythonCourse"));
const JavaCourse = lazy(() => import("./pages/JavaCourse"));
const UiUxCourse = lazy(() => import("./pages/UiUxCourse"));
const DataScienceCourse = lazy(() => import("./pages/DataScienceCourse"));
const MobileAppCourse = lazy(() => import("./pages/MobileAppCourse"));
const DigitalMarketingCourse = lazy(() => import("./pages/DigitalMarketingCourse"));

const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const AdminInternshipList = lazy(() => import("./admin/AdminInternshipList"));
const AdminCourseInquiries = lazy(() => import("./admin/AdminCourseInquiries"));
const AdminGeneralInquiries = lazy(() => import("./admin/AdminGeneralInquiries"));
const AdminServiceInquiries = lazy(() => import("./admin/AdminServiceInquiries"));
const AdminFreeConsultations = lazy(() => import("./admin/AdminFreeConsultations"));
const AdminTeamConsultations = lazy(() => import("./admin/AdminTeamConsultations"));
const Attendance = lazy(() => import("./pages/Attendance"));
const AdminAttendance = lazy(() => import("./admin/AdminAttendance"));
const AdminFaq = lazy(() => import("./admin/AdminFaq"));
const StudentRegistration = lazy(() => import("./components/StudentRegistration"));

function RouteFallback() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <div className="flex-grow flex items-center justify-center pt-24 pb-16 px-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#03224B] border-t-transparent animate-spin" />
          <p className="text-xs font-semibold text-[#4A627D]">Loading Yugantar Technologies...</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-brand-white text-brand-text font-sans selection:bg-brand-orange/25 selection:text-brand-navy">
        <MetaTags />
        <TrackingManager />
        <ScrollProgress />
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Main Agency & Service Landing Pages */}
            <Route path="/services" element={<Services />} />
            <Route path="/digital-marketing-ahmedabad" element={<DigitalMarketingAhmedabad />} />
            <Route path="/seo-services-ahmedabad" element={<SeoServicesAhmedabad />} />
            <Route path="/social-media-marketing-ahmedabad" element={<SocialMediaMarketingAhmedabad />} />
            <Route path="/website-development-ahmedabad" element={<WebsiteDevelopmentAhmedabad />} />
            <Route path="/crm-development-ahmedabad" element={<CrmDevelopmentAhmedabad />} />
            <Route path="/erp-development-ahmedabad" element={<ErpDevelopmentAhmedabad />} />
            <Route path="/performance-marketing-ahmedabad" element={<PerformanceMarketingAhmedabad />} />
            <Route path="/google-ads-management-ahmedabad" element={<GoogleAdsManagementAhmedabad />} />
            <Route path="/meta-ads-management-ahmedabad" element={<MetaAdsManagementAhmedabad />} />
            <Route path="/mobile-app-development-ahmedabad" element={<MobileAppDevelopmentAhmedabad />} />
            <Route path="/ecommerce-development-ahmedabad" element={<EcommerceDevelopmentAhmedabad />} />
            <Route
              path="/google-business-profile-management-ahmedabad"
              element={<GoogleBusinessProfileManagementAhmedabad />}
            />

            {/* Canonical Service Sub-path Redirects (prevents duplicate URLs) */}
            <Route path="/services/social-media-marketing" element={<Navigate to="/social-media-marketing-ahmedabad" replace />} />
            <Route path="/services/seo-services" element={<Navigate to="/seo-services-ahmedabad" replace />} />
            <Route path="/services/website-development" element={<Navigate to="/website-development-ahmedabad" replace />} />
            <Route path="/services/crm-development" element={<Navigate to="/crm-development-ahmedabad" replace />} />
            <Route path="/services/erp-development" element={<Navigate to="/erp-development-ahmedabad" replace />} />
            <Route path="/services/performance-marketing" element={<Navigate to="/performance-marketing-ahmedabad" replace />} />
            <Route path="/services/google-ads" element={<Navigate to="/google-ads-management-ahmedabad" replace />} />
            <Route path="/services/meta-ads" element={<Navigate to="/meta-ads-management-ahmedabad" replace />} />
            <Route path="/services/mobile-app-development" element={<Navigate to="/mobile-app-development-ahmedabad" replace />} />
            <Route path="/services/ecommerce-development" element={<Navigate to="/ecommerce-development-ahmedabad" replace />} />
            <Route path="/services/digital-marketing" element={<Navigate to="/digital-marketing-ahmedabad" replace />} />
            <Route path="/services/google-business-profile" element={<Navigate to="/google-business-profile-management-ahmedabad" replace />} />

            {/* Blog & Resources */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/backlink-guide" element={<BacklinkGuide />} />

            {/* Courses & Training Programs */}
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/full-stack-mern" element={<FullStackCourse />} />
            <Route path="/mern-stack-course-ahmedabad" element={<FullStackCourse />} />
            <Route path="/courses/python-development" element={<PythonCourse />} />
            <Route path="/courses/java-full-stack" element={<JavaCourse />} />
            <Route path="/courses/ui-ux-design" element={<UiUxCourse />} />
            <Route path="/ui-ux-design-course-ahmedabad" element={<UiUxCourse />} />
            <Route path="/courses/data-science-ai-ml" element={<DataScienceCourse />} />
            <Route path="/courses/mobile-app-development" element={<MobileAppCourse />} />
            <Route path="/courses/digital-marketing" element={<DigitalMarketingCourse />} />
            <Route path="/digital-marketing-course-ahmedabad" element={<DigitalMarketingCourse />} />

            {/* Internships */}
            <Route path="/internship" element={<Internship />} />
            <Route path="/it-internship-ahmedabad" element={<Internship />} />
            <Route path="/web-development-internship-ahmedabad" element={<WebDevelopmentInternshipAhmedabad />} />
            <Route path="/python-internship-ahmedabad" element={<PythonInternshipAhmedabad />} />
            <Route path="/digital-marketing-internship-ahmedabad" element={<DigitalMarketingInternshipAhmedabad />} />

            {/* Company */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Internal & Admin Routes (noindex, disallowed in robots.txt) */}
            <Route path="/login" element={<AdminLogin />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/roles" element={<Navigate to="/admin" replace />} />
            <Route path="/admin/course-inquiries" element={<AdminCourseInquiries />} />
            <Route path="/admin/internships" element={<AdminInternshipList />} />
            <Route path="/admin/general-inquiries" element={<AdminGeneralInquiries />} />
            <Route path="/admin/service-inquiries" element={<AdminServiceInquiries />} />
            <Route path="/admin/free-consultations" element={<AdminFreeConsultations />} />
            <Route path="/admin/team-consultations" element={<AdminTeamConsultations />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/admin/attendance" element={<AdminAttendance />} />
            <Route path="/admin/Fqa" element={<AdminFaq />} />
            <Route path="/registration" element={<StudentRegistration />} />

            {/* 404 Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;

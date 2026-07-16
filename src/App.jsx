import { lazy, Suspense } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Hostel from "./components/facilities/Hostel";
import Food from "./components/facilities/Food";
import Medical from "./components/facilities/Medical";
import Sports from "./components/facilities/Sports";
import ChairmanDesk from "./components/About-Us/ChairmanDesk";
import GeneralSecretary from "./components/About-Us/GeneralSecretary";
import VicePresident from "./components/About-Us/VicePresident";
import CampusDirector from "./components/About-Us/CampusDirector";
import BoardMembers from "./components/About-Us/BoardMembers";
import PrincipalDesk from "./components/About-Us/PrincipalDesk";
import MissionVision from "./components/About-Us/MissionVision";
import Faculty from "./components/About-Us/Faculty";
import AcademicCalender from "./components/Admission/AcademicCalender";
import Eligibility from "./components/Admission/Eligibility";
import FeesStructure from "./components/Admission/FeesStructure";
import AdmissionForm from "./components/Admission/AdmissionForm";
import RequiredDocuments from "./components/Admission/RequiredDocuments";

// Activity Imports
import GaneshIdol from "./components/Activities/GaneshIdol";
import AakashKandil from "./components/Activities/AakashKandil";
import RakhiMaking from "./components/Activities/RakhiMaking";
import KillaMaking from "./components/Activities/KillaMaking";
import SportEvents from "./components/Activities/SportEvents";
import EducationalTrips from "./components/Activities/EducationalTrips";

// Celebration Imports
import Brahmutsav from "./components/Celebrations/Brahmutsav";
import SchoolFunFair from "./components/Celebrations/SchoolFunFair";
import Rakshabandhan from "./components/Celebrations/Rakshabandhan";
import DahiHandi from "./components/Celebrations/DahiHandi";
import Diwali from "./components/Celebrations/Diwali";
import AshadhiEkadashi from "./components/Celebrations/AshadhiEkadashi";
import GaneshUtsav from "./components/Celebrations/GaneshUtsav";
import TeachersDay from "./components/Celebrations/TeachersDay";
import ShivJayanti from "./components/Celebrations/ShivJayanti";
import GuruPournima from "./components/Celebrations/GuruPournima";
import IndependenceDay from "./components/Celebrations/IndependenceDay";

// Achievement Imports
import AcademicAchievement from "./components/achievement/AcademicAchievement";
import SportsAchievement from "./components/achievement/SportsAchievement";

// Admin panel lives at /admin and is lazy-loaded so its bundle never ships to
// public visitors. It renders its own layout (no public Header/Footer).
const AdminApp = lazy(() => import("./admin/AdminApp"));

function PublicSite() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/hostel" element={<Hostel />} />
          <Route path="/food" element={<Food />} />
          <Route path="/medical" element={<Medical />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/chairman-desk" element={<ChairmanDesk />} />
          <Route path="/secretary-desk" element={<GeneralSecretary />} />
          <Route path="/vice-president-desk" element={<VicePresident />} />
          <Route path="/campus-director-desk" element={<CampusDirector />} />
          <Route path="/board-members" element={<BoardMembers />} />
          <Route path="/principal-desk" element={<PrincipalDesk />} />
          <Route path="/vision-mission" element={<MissionVision />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/admission/academic-calendar" element={<AcademicCalender />} />
          <Route path="/admission/eligibility" element={<Eligibility />} />
          <Route path="/admission/fees-structure" element={<FeesStructure />} />
          <Route path="/admission/admission-form" element={<AdmissionForm />} />
          <Route path="/admission/required-documents" element={<RequiredDocuments />} />

          {/* Activity Routes */}
          <Route path="/ganesh-idol-making-activity" element={<GaneshIdol />} />
          <Route path="/aakash-kandil-making" element={<AakashKandil />} />
          <Route path="/rakhi-making" element={<RakhiMaking />} />
          <Route path="/killa-making" element={<KillaMaking />} />
          <Route path="/sport-events" element={<SportEvents />} />
          <Route path="/educational-trips" element={<EducationalTrips />} />

          {/* Celebration Routes */}
          <Route path="/brahmutsav" element={<Brahmutsav />} />
          <Route path="/school-fun-fair" element={<SchoolFunFair />} />
          <Route path="/rakshabandhan" element={<Rakshabandhan />} />
          <Route path="/dahi-handi" element={<DahiHandi />} />
          <Route path="/diwali" element={<Diwali />} />
          <Route path="/ashadhi-ekadashi" element={<AshadhiEkadashi />} />
          <Route path="/ganesh-utsav" element={<GaneshUtsav />} />
          <Route path="/teachers-day" element={<TeachersDay />} />
          <Route path="/shiv-jayanti" element={<ShivJayanti />} />
          <Route path="/guru-pournima" element={<GuruPournima />} />
          <Route path="/independence-day" element={<IndependenceDay />} />

          {/* Achievement Routes */}
          <Route path="/academics-achievements" element={<AcademicAchievement />} />
          <Route path="/sports-achievements" element={<SportsAchievement />} />
        </Routes>

      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading admin…</div>}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route path="/*" element={<PublicSite />} />
    </Routes>
  );
}

export default App

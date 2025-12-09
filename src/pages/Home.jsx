import HeroSlider from '../components/HeroSlider';
import SpecialOffer from '../components/SpecialOffer';
import OffersSection from '../components/OffersSection';
import MenuPage from '../pages/MenuPage';
import AboutPage from '../pages/AboutPage';
import BookPage from '../pages/BookPage';
import Topbar from '../components/Topbar/Topbar';
/* import TodaysReport from '../components/Topbar/TodaysReport'; */
import BarChartComponent from '../components/Topbar/BarChartComponent';
import HeroVideo from '../components/Vedio/HeroVideo'
import AwardsPage from './AwardsSlider';
import CoursesPage from './CoursesPage';
import EventsPage from './EventsPage';
import StudentsProjects from '../components/StudentProjects/StudentsProjects';
import CEOSection from '../components/CEO/CEOSection';
import RecruitersSlider from '../components/Recruiters/RecruitersSlider';
import Testimonials from '../components/Testmonial/Testimonials';
import FAQ from '../components/FAQ/FAQ'

const Home = () => {
  return (
    <div>
    
      {/* <HeroSlider /> */}
      <HeroVideo />
      <AboutPage />
      <AwardsPage />
      <CoursesPage />
      <EventsPage />
      <StudentsProjects />
      <CEOSection />
      <RecruitersSlider />
      <Testimonials />
      <FAQ />

     {/*  <SpecialOffer />
       <OffersSection />
       <MenuPage />
       <AboutPage />
       <BookPage />
       <BarChartComponent /> */}
    

    </div>
  );
};

export default Home;

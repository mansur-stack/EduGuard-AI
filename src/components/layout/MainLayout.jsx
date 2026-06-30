import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Dashboard from '@/pages/Dashboard';
import AIMentor from '@/pages/AIMentor';
import TestGenerator from '@/pages/TestGenerator';
import SmartNotes from '@/pages/SmartNotes';
import StudyPlanner from '@/pages/StudyPlanner';
import DropoutPredictor from '@/pages/DropoutPredictor';
import GPAPredictor from '@/pages/GPAPredictor';
import Notifications from '@/pages/Notifications';
import TeacherStudents from '@/pages/TeacherStudents';
import TeacherReportGenerator from '@/pages/TeacherReportGenerator';
import { useAuth } from '@/context/AuthContext';

const STUDENT_COMPONENTS = {
  dashboard: Dashboard,
  mentor: AIMentor,
  test: TestGenerator,
  notes: SmartNotes,
  planner: StudyPlanner,
  dropout: DropoutPredictor,
  gpa: GPAPredictor,
  notif: Notifications,
};

const TEACHER_COMPONENTS = {
  dashboard: Dashboard,
  students: TeacherStudents,
  report: TeacherReportGenerator,
  mentor: AIMentor,
};

const MainLayout = () => {
  const { user } = useAuth();
  const [activePage, setActivePage] = useState('dashboard');

  const isTeacher = user?.role === 'teacher' || user?.role === 'admin';
  const components = isTeacher ? TEACHER_COMPONENTS : STUDENT_COMPONENTS;
  const PageComponent = components[activePage] || Dashboard;

  return (
    <div className="flex min-h-screen bg-[#0a0b14]">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <div className="flex-1 ml-[220px] min-h-screen flex flex-col">
        <Topbar activePage={activePage} />
        <main className="flex-1">
          <PageComponent />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

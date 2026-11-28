import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import F12Main from './F12Main';

import Analytics from './pages/Analytics';
import AndroidLarge1 from './pages/AndroidLarge1';
import Check from './pages/Check';
import Container from './pages/Container';
import DeleteFolder from './pages/DeleteFolder';
import Desktop1 from './pages/Desktop1';
import Group21 from './pages/Group21';
import Group22 from './pages/Group22';
import Group23 from './pages/Group23';
import Group24 from './pages/Group24';
import Group25 from './pages/Group25';
import Group26 from './pages/Group26';
import Group27 from './pages/Group27';
import Group28 from './pages/Group28';
import Group29 from './pages/Group29';
import Group30 from './pages/Group30';
import Group31 from './pages/Group31';
import Group32 from './pages/Group32';
import Group33 from './pages/Group33';
import Group34 from './pages/Group34';
import Group35 from './pages/Group35';
import Group36 from './pages/Group36';
import Group37 from './pages/Group37';
import Group38 from './pages/Group38';
import ImageInputAndVideoInWorkspace from './pages/ImageInputAndVideoInWorkspace';
import LandingPage from './pages/LandingPage';
import LoginScreen from './pages/LoginScreen';
import NewFolderPopup from './pages/NewFolderPopup';
import NewFolderPopup1 from './pages/NewFolderPopup1';
import NoData from './pages/NoData';
import PostLoginScreen from './pages/PostLoginScreen';
import PublishFormDesktop from './pages/PublishFormDesktop';
import ScreenWithManyFolders from './pages/ScreenWithManyFolders';
import ScreenWithMultipleForm from './pages/ScreenWithMultipleForm';
import Section from './pages/Section';
import Send from './pages/Send';
import Send1 from './pages/Send1';
import Send10 from './pages/Send10';
import Send11 from './pages/Send11';
import Send12 from './pages/Send12';
import Send13 from './pages/Send13';
import Send14 from './pages/Send14';
import Send15 from './pages/Send15';
import Send16 from './pages/Send16';
import Send17 from './pages/Send17';
import Send2 from './pages/Send2';
import Send3 from './pages/Send3';
import Send4 from './pages/Send4';
import Send5 from './pages/Send5';
import Send6 from './pages/Send6';
import Send7 from './pages/Send7';
import Send8 from './pages/Send8';
import Send9 from './pages/Send9';
import Settings from './pages/Settings';
import SignupScreen from './pages/SignupScreen';
import TapOnWorkspaceName from './pages/TapOnWorkspaceName';
import TextLayerInWorkspace from './pages/TextLayerInWorkspace';
import Theme from './pages/Theme';
import Theme1 from './pages/Theme1';
import Theme2 from './pages/Theme2';
import WorkspaceArea from './pages/WorkspaceArea';


const router = createBrowserRouter([
  { path: '/', element: <F12Main /> },
{ path: '/Analytics', element: <Analytics /> },
{ path: '/AndroidLarge1', element: <AndroidLarge1 /> },
{ path: '/Check', element: <Check /> },
{ path: '/Container', element: <Container /> },
{ path: '/DeleteFolder', element: <DeleteFolder /> },
{ path: '/Desktop1', element: <Desktop1 /> },
{ path: '/Group21', element: <Group21 /> },
{ path: '/Group22', element: <Group22 /> },
{ path: '/Group23', element: <Group23 /> },
{ path: '/Group24', element: <Group24 /> },
{ path: '/Group25', element: <Group25 /> },
{ path: '/Group26', element: <Group26 /> },
{ path: '/Group27', element: <Group27 /> },
{ path: '/Group28', element: <Group28 /> },
{ path: '/Group29', element: <Group29 /> },
{ path: '/Group30', element: <Group30 /> },
{ path: '/Group31', element: <Group31 /> },
{ path: '/Group32', element: <Group32 /> },
{ path: '/Group33', element: <Group33 /> },
{ path: '/Group34', element: <Group34 /> },
{ path: '/Group35', element: <Group35 /> },
{ path: '/Group36', element: <Group36 /> },
{ path: '/Group37', element: <Group37 /> },
{ path: '/Group38', element: <Group38 /> },
{ path: '/ImageInputAndVideoInWorkspace', element: <ImageInputAndVideoInWorkspace /> },
{ path: '/LandingPage', element: <LandingPage /> },
{ path: '/LoginScreen', element: <LoginScreen /> },
{ path: '/NewFolderPopup', element: <NewFolderPopup /> },
{ path: '/NewFolderPopup1', element: <NewFolderPopup1 /> },
{ path: '/NoData', element: <NoData /> },
{ path: '/PostLoginScreen', element: <PostLoginScreen /> },
{ path: '/PublishFormDesktop', element: <PublishFormDesktop /> },
{ path: '/ScreenWithManyFolders', element: <ScreenWithManyFolders /> },
{ path: '/ScreenWithMultipleForm', element: <ScreenWithMultipleForm /> },
{ path: '/Section', element: <Section /> },
{ path: '/Send', element: <Send /> },
{ path: '/Send1', element: <Send1 /> },
{ path: '/Send10', element: <Send10 /> },
{ path: '/Send11', element: <Send11 /> },
{ path: '/Send12', element: <Send12 /> },
{ path: '/Send13', element: <Send13 /> },
{ path: '/Send14', element: <Send14 /> },
{ path: '/Send15', element: <Send15 /> },
{ path: '/Send16', element: <Send16 /> },
{ path: '/Send17', element: <Send17 /> },
{ path: '/Send2', element: <Send2 /> },
{ path: '/Send3', element: <Send3 /> },
{ path: '/Send4', element: <Send4 /> },
{ path: '/Send5', element: <Send5 /> },
{ path: '/Send6', element: <Send6 /> },
{ path: '/Send7', element: <Send7 /> },
{ path: '/Send8', element: <Send8 /> },
{ path: '/Send9', element: <Send9 /> },
{ path: '/Settings', element: <Settings /> },
{ path: '/SignupScreen', element: <SignupScreen /> },
{ path: '/TapOnWorkspaceName', element: <TapOnWorkspaceName /> },
{ path: '/TextLayerInWorkspace', element: <TextLayerInWorkspace /> },
{ path: '/Theme', element: <Theme /> },
{ path: '/Theme1', element: <Theme1 /> },
{ path: '/Theme2', element: <Theme2 /> },
{ path: '/WorkspaceArea', element: <WorkspaceArea /> },
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}
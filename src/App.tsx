import React from 'react';
import './styles/App.css';
import Footer from './components/Footer';
import SummaryGenerator from './components/SummaryGenerator';
// import NavBar from './components/NavBar';
import SideBar from './components/SideBar';

// const fetchExternalData = (siteId?: string): ExternalData => {
//   // This is a placeholder function to simulate fetching data from a database or API.
//   // In a real-world scenario, you would replace this with an actual API call
//   // to your data source, such as the provided Salesforce URL.
//   const siteData: { [key: string]: ExternalData } = {
//     PH0303030: {
//       anchorMNOSiteID: '""',
//       anchor: '',
//       colo: '',
//     },
//     // Add other site IDs and their corresponding data here.
//   };

//   return (
//     siteData[siteId || '" "'] || {
//       anchorMNOSiteID: '" "',
//       anchor: '""',
//       colo: '" "',
//     }
//   );
// };

const App: React.FC = () => {
  return (
    <div className='app-layout'>
      {/* <NavBar /> */}
      <SideBar />
      <div className='app-content'>
        <h1 className='header-title'>Summary Generator</h1>
        <SummaryGenerator />
        <Footer />
      </div>
    </div>
  );
};

export default App;

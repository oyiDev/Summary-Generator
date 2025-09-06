import React, { useState, useCallback } from 'react';
import './App.css';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [summaryText, setSummaryText] = useState<string>('');

  interface ParsedData {
    siteId?: string;
    iccid?: string;
    edgesimIp?: string;
    installationDate?: string;
    onSite?: string;
    atpSupport?: string;
    rectifierIp?: string;
    rectifierBrand: string;
    remarks: string[];
  }

  interface ExternalData {
    anchorMNOSiteID: string;
    anchor: string;
    colo: string;
  }

  const parseInput = (text: string): ParsedData => {
    const data: Partial<ParsedData> = {};
    const lines = text.split('\n');
    const remarks: string[] = [];
    const rectifierBrands: string[] = [];
    let isParsingRemarks = false;

    lines.forEach((line) => {
      // Check for the start of the remarks section
      if (line.trim().toLowerCase().includes('remarks/any concerns:')) {
        isParsingRemarks = true;
        return; // Skip this line
      }

      if (isParsingRemarks) {
        // Stop parsing remarks if an empty line or a new section starts
        if (line.trim().length === 0 || line.includes(':')) {
          isParsingRemarks = false;
        } else {
          remarks.push(line.trim());
        }
        return;
      }

      const parts = line.split(':');
      if (parts.length > 1) {
        const key = parts[0]
          .trim()
          .replace(/\*|\/|s$/, '')
          .toLowerCase();
        const value = parts.slice(1).join(':').trim();

        switch (key) {
          case 'ftap site id':
            data.siteId = value;
            break;
          case 'pccw iccid':
            data.iccid = value;
            break;
          case 'edgesim ip':
            data.edgesimIp = value.split('/')[0];
            break;
          case 'installation start date':
            data.installationDate = value;
            break;
          case 'pie on site':
            data.onSite = value;
            break;
          case 'atp support':
            data.atpSupport = value;
            break;
          case 'rectifier ip':
            data.rectifierIp = value;
            break;
          case 'brand':
            if (value.toLowerCase() !== 'n/a' && value.length > 0) {
              rectifierBrands.push(value);
            }
            break;
          default:
            break;
        }
      }
    });

    data.rectifierBrand = [...new Set(rectifierBrands)].join('/');
    data.remarks = remarks;

    return data as ParsedData;
  };

  const fetchExternalData = (siteId?: string): ExternalData => {
    // This is a placeholder function to simulate fetching data from a database or API.
    // In a real-world scenario, you would replace this with an actual API call
    // to your data source, such as the provided Salesforce URL.
    const siteData: { [key: string]: ExternalData } = {
      PH0303030: {
        anchorMNOSiteID: '""',
        anchor: '""',
        colo: '""',
      },
      // Add other site IDs and their corresponding data here.
    };

    return (
      siteData[siteId || '""'] || {
        anchorMNOSiteID: '""',
        anchor: '""',
        colo: '""',
      }
    );
  };

  const generateSummary = useCallback(() => {
    const parsedData = parseInput(inputText);
    const externalData = fetchExternalData(parsedData.siteId);

    // This block of code checks each remark individually and formats accordingly.
    let formattedRemarks: string = '';
    if (parsedData.remarks.length > 0) {
      let remarkCounter = 1;
      const formattedLines: string[] = [];
      parsedData.remarks.forEach((remark) => {
        const isAlreadyNumbered = /^\d+\./.test(remark.trim());
        if (isAlreadyNumbered) {
          formattedLines.push(remark);
        } else {
          formattedLines.push(`${remarkCounter}. ${remark}`);
        }
        remarkCounter++;
      });
      formattedRemarks = formattedLines.join('\n');
    }

    // Check and format the ICCID.
    let formattedIccid = parsedData.iccid;
    if (formattedIccid && formattedIccid.endsWith('F')) {
      formattedIccid = formattedIccid.slice(0, -1) + ' 14';
    }

    // New function to format various date inputs
    const formatDate = (dateString?: string): string => {
      if (!dateString || dateString.toLowerCase() === 'n/a') {
        return 'INPUTDATA';
      }

      let date = new Date(dateString);

      // Handle common formats not easily parsed
      if (isNaN(date.getTime())) {
        const parts = dateString.split(/[-/]/);
        if (parts.length === 3) {
          // Assuming MM/DD/YYYY or MM-DD-YYYY
          const [month, day, year] = parts;
          // Add logic for 2-digit years
          const fullYear = year.length === 2 ? `20${year}` : year;
          date = new Date(parseInt(fullYear), parseInt(month) - 1, parseInt(day));
        } else {
          return dateString; // Return original string if format is not recognized
        }
      }

      if (isNaN(date.getTime())) {
        return 'INPUTDATA'; // Failed to parse after all attempts
      }

      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      };
      return date.toLocaleDateString('en-US', options);
    };

    const formattedDate = formatDate(parsedData.installationDate);

    const summary = `*${parsedData.siteId || 'INPUTDATA'}/${externalData.anchorMNOSiteID} - ${externalData.anchor}*

PCCW ICCID: ${formattedIccid || 'INPUTDATA'}
Edgesim IP: ${parsedData.edgesimIp || 'INPUTDATA'}
Rectifier IP: ${parsedData.rectifierIp || 'INPUTDATA'}
Rectifier Brand: ${parsedData.rectifierBrand || 'INPUTDATA'}
Anchor : ${externalData.anchor}
Colo : ${externalData.colo}
Installation: ${formattedDate}
Acceptance: ${formattedDate}
PIE/On site: ${parsedData.onSite || 'INPUTDATA'}
ATP Support: ${parsedData.atpSupport || 'Nathan/Ronnie'}

*Status: ATP*

*Remarks/Any Concerns:*
${formattedRemarks}`;

    setSummaryText(summary);
  }, [inputText]);

  return (
    <div className='app-container'>
      <h1 className='header-title'>Summary Generator</h1>
      <div className='boxes-container'>
        <textarea
          name='editor'
          id='editor'
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder='Paste the activity template w/ Answer here...'
        ></textarea>
        <div id='preview'>{summaryText}</div>
      </div>
      <button onClick={generateSummary} className='generate-button'>
        Generate Summary
      </button>
      <footer className='footer-text'>
        <Footer />
      </footer>
    </div>
  );
};

export default App;

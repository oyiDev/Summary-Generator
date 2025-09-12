import React, { useState, useCallback, useRef } from 'react';
import { parseInput } from '../utils/parser';
import { formatRemarks, formatIccid, formatDate } from '../utils/formatter';
import { ParsedData } from '../types/interfaces';
import { Edit, Copy } from 'lucide-react';
import '../styles/App.css';

const SummaryGenerator: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [summaryText, setSummaryText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const previewRef = useRef<HTMLTextAreaElement | null>(null);

  const typeWriter = (text: string, speed = 50) => {
    setSummaryText('');
    setIsTyping(true);
    setIsEditing(false);

    // if (speed <= 0) {
    //   setSummaryText(text);
    //   setIsTyping(false);
    //   setIsGenerating(false);
    //   return;
    // }

    let i = 0;
    const interval = setInterval(() => {
      setSummaryText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
        setIsGenerating(false);
      }
    }, speed);
  };

  const generateSummary = useCallback(() => {
    setIsGenerating(true);

    const parsedData: ParsedData = parseInput(inputText);
    const formattedIccid = formatIccid(parsedData.iccid);
    const formattedRemarks = formatRemarks(parsedData.remarks);
    const formattedDate = formatDate(parsedData.installationDate);

    const summary = ` *${parsedData.siteId || 'SITEID'}/MNOSiteID - Company*

PCCW ICCID: ${formattedIccid || ''}
Edgesim IP: ${parsedData.edgesimIp || ''}
Rectifier IP: ${parsedData.rectifierIp || ''}
Rectifier Brand: ${parsedData.rectifierBrand || ''}
Rectifier Model:
Anchor : Globe Telecom, Inc.
Tenant : Smart Communications, Inc
Installation: ${formattedDate}
Acceptance: ${formattedDate}
PIE/On site: ${parsedData.onSite || ''}
ATP Support: ${parsedData.atpSupport || 'Nathan/Ronnie'}

*Status: ATP*

*Remarks/Any Concerns:*
${formattedRemarks}`;
    // console.log('Final summary before typeWriter:', summary);
    typeWriter(summary, 1);
  }, [inputText]);

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 200);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setTimeout(() => {
      previewRef.current?.focus();
    }, 0);
  };

  return (
    <>
      <div className='boxes-container'>
        {/* Input box */}
        <textarea
          name='editor'
          id='editor'
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder='Paste the activity template w/ Answer here...'
        ></textarea>

        {/* Output box */}
        <textarea
          ref={previewRef}
          id='preview'
          value={summaryText}
          readOnly={!isEditing}
          onChange={(e) => setSummaryText(e.target.value)}
          className={isTyping ? 'fade-in' : ''}
          placeholder='Generated summary will appear here...'
        ></textarea>
        {isTyping && <span className='cursor'>✏️</span>}

        {/* Buttons */}
        <div className='copy-button-container'>
          <button className='copy-button' onClick={handleEdit} title='Edit'>
            <Edit size={16} />
          </button>
          <button className='copy-button' onClick={handleCopy} title='Copy'>
            <Copy size={16} />
          </button>
          {copied && <span className='copied-message'>Copied!</span>}
        </div>
      </div>

      {/* Generate Buttons */}
      <div className='generate-container'>
        <button onClick={generateSummary} className='generate-button' disabled={isGenerating}>
          {isGenerating ? 'Generating...' : 'Generate Summary'}
        </button>
      </div>
    </>
  );
};

export default SummaryGenerator;

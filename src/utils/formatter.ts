// export const formatCap = (text: string): string => {
//   if (!text) return '';
//   return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
// };

export const formatIccid = (iccid?: string): string => {
  if (!iccid) {
    return '';
  }
  return iccid.endsWith('F') ? iccid.slice(0, -1) + ' 14' : iccid;
};

export const formatRemarks = (remarks: string[]): string => {
  if (remarks.length === 0) {
    return '';
  }
  let remarkCounter = 1;
  const formattedLines: string[] = [];
  remarks.forEach((remark) => {
    const isAlreadyNumbered = /^\d+\./.test(remark.trim());
    if (isAlreadyNumbered) {
      formattedLines.push(remark);
    } else {
      formattedLines.push(`${remarkCounter}. ${remark}`);
    }
    remarkCounter++;
  });
  return formattedLines.join('\n');
};

export const formatDate = (dateString?: string): string => {
  if (!dateString || dateString.toLowerCase() === 'n/a') {
    return '';
  }

  let date = new Date(dateString);

  if (isNaN(date.getTime())) {
    const parts = dateString.split(/[-/]/);
    if (parts.length === 3) {
      const [month, day, year] = parts;
      const fullYear = year.length === 2 ? `20${year}` : year;
      date = new Date(parseInt(fullYear), parseInt(month) - 1, parseInt(day));
    } else {
      return dateString;
    }
  }

  if (isNaN(date.getTime())) {
    return '';
  }

  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
};

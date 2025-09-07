import { ParsedData } from '../types/interfaces';

const parseInput = (text: string): ParsedData => {
  const data: Partial<ParsedData> = {};
  const lines = text.split('\n');
  const remarks: string[] = [];
  const rectifierIps: string[] = [];
  const rectifierBrands: string[] = [];
  let isParsingRemarks = false;

  lines.forEach((line) => {
    // Check for the start of the remarks section
    if (line.trim().toLowerCase().includes('remarks/any concerns:')) {
      isParsingRemarks = true;
      return;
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
          rectifierIps.push(value);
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

  data.rectifierIp = [...new Set(rectifierIps)].join('/');
  data.rectifierBrand = [...new Set(rectifierBrands)].join('/');
  data.remarks = remarks;

  return data as ParsedData;
};

export { parseInput };

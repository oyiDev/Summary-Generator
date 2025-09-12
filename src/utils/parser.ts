import { ParsedData } from '../types/interfaces';

const parseInput = (text: string): ParsedData => {
  const data: Partial<ParsedData> = {};
  const lines = text.split('\n');
  const remarks: string[] = [];
  const rectifierIps: string[] = [];
  const rectifierBrands: string[] = [];
  let isParsingRemarks = false;

  lines.forEach((line) => {
    const cleanLine = line.trim();

    if (cleanLine.toLowerCase().includes('remarks/any concerns')) {
      isParsingRemarks = true;
      return;
    }

    if (isParsingRemarks) {
      if (cleanLine.length === 0 || cleanLine.includes(':')) {
        isParsingRemarks = false;
      } else {
        remarks.push(cleanLine);
      }
      return;
    }

    const parts = cleanLine.split(':');
    if (parts.length > 1) {
      const key = parts[0]
        .trim()
        // .replace(/[^a-z0-9 ]/gi, '')
        .toLowerCase();
      const value = parts.slice(1).join(':').trim();

      switch (true) {
        case key.includes('ftap site id'):
          data.siteId = value;
          break;
        case key.includes('pccw iccid'):
          data.iccid = value;
          break;
        case key.includes('edgesim ip'):
          data.edgesimIp = value.split('/')[0];
          break;
        case key.includes('installation start date'):
          data.installationDate = value;
          break;
        case key.includes('pie on site'):
          data.onSite = value;
          break;
        case key.includes('atp support'):
          data.atpSupport = value;
          break;
        case key.includes('rectifier ip'):
          rectifierIps.push(value);
          break;
        case key.includes('brand'):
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

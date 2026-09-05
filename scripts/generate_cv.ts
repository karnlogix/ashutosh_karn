import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

async function generateCV() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  let y = height - 40;
  const margin = 45;
  const contentWidth = width - margin * 2;

  // Header: Name
  const name = 'ASHUTOSH KUMAR';
  const nameWidth = fontBold.widthOfTextAtSize(name, 20);
  page.drawText(name, {
    x: (width - nameWidth) / 2,
    y,
    size: 20,
    font: fontBold,
    color: rgb(0.08, 0.12, 0.22),
  });

  y -= 18;
  // Contact details
  const contact = '+91 8800943511   |   ashutoshkarn@outlook.com   |   linkedin.com/in/ashutoshkrn   |   West Delhi, New Delhi';
  const contactWidth = fontRegular.widthOfTextAtSize(contact, 8.5);
  page.drawText(contact, {
    x: (width - contactWidth) / 2,
    y,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.2, 0.25, 0.35),
  });

  y -= 12;
  page.drawLine({
    start: { x: margin, y },
    end: { x: width - margin, y },
    thickness: 1,
    color: rgb(0.1, 0.2, 0.4),
  });

  // Section helper
  const drawSectionHeader = (title: string) => {
    y -= 18;
    page.drawText(title, {
      x: margin,
      y,
      size: 11,
      font: fontBold,
      color: rgb(0.08, 0.15, 0.3),
    });
    y -= 4;
    page.drawLine({
      start: { x: margin, y },
      end: { x: width - margin, y },
      thickness: 0.75,
      color: rgb(0.7, 0.75, 0.8),
    });
    y -= 12;
  };

  // PROFESSIONAL OBJECTIVE
  drawSectionHeader('PROFESSIONAL OBJECTIVE');
  const objText =
    'Driven CA candidate with a robust foundation in Statutory Audit, CARO 2020, Accounting Standards, and the Companies Act 2013. Seeking a dynamic articleship opportunity to support Statutory Audit, Assurance, and Risk Advisory engagements. Combines technical proficiency in SAP, Tally Prime, and MS Excel with strong analytical acumen and professional skepticism to deliver high-quality audit outcomes.';
  
  // Wrap text
  const words = objText.split(' ');
  let line = '';
  for (const word of words) {
    const testLine = line + (line ? ' ' : '') + word;
    if (fontRegular.widthOfTextAtSize(testLine, 9) > contentWidth) {
      page.drawText(line, { x: margin, y, size: 9, font: fontRegular, color: rgb(0.15, 0.18, 0.22) });
      y -= 12;
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) {
    page.drawText(line, { x: margin, y, size: 9, font: fontRegular, color: rgb(0.15, 0.18, 0.22) });
    y -= 12;
  }

  // ACADEMIC QUALIFICATIONS
  drawSectionHeader('ACADEMIC QUALIFICATIONS');

  // Table header
  page.drawRectangle({
    x: margin,
    y: y - 2,
    width: contentWidth,
    height: 16,
    color: rgb(0.92, 0.94, 0.97),
  });

  page.drawText('Qualification', { x: margin + 6, y: y + 2, size: 8.5, font: fontBold, color: rgb(0.1, 0.15, 0.25) });
  page.drawText('Institute / Board', { x: margin + 110, y: y + 2, size: 8.5, font: fontBold, color: rgb(0.1, 0.15, 0.25) });
  page.drawText('Year', { x: margin + 205, y: y + 2, size: 8.5, font: fontBold, color: rgb(0.1, 0.15, 0.25) });
  page.drawText('Score', { x: margin + 250, y: y + 2, size: 8.5, font: fontBold, color: rgb(0.1, 0.15, 0.25) });
  page.drawText('Remark', { x: margin + 310, y: y + 2, size: 8.5, font: fontBold, color: rgb(0.1, 0.15, 0.25) });
  y -= 18;

  const qualifications = [
    {
      q: 'CA Intermediate',
      inst: 'ICAI',
      yr: 'May 2026',
      score: '323',
      rem: 'Subject exemptions in Cost & Management Accounting and Advanced Accounting',
    },
    {
      q: 'B.Com',
      inst: 'Delhi University',
      yr: '2025',
      score: '6.03 CGPA',
      rem: 'Commerce graduate; coursework in Financial Accounting, Corporate Law & Auditing',
    },
    {
      q: 'CA Foundation',
      inst: 'ICAI',
      yr: 'Dec 2023',
      score: '210',
      rem: 'Cleared with strong in Mercantile Law, Business Economics & Accounts',
    },
    {
      q: 'Class XII',
      inst: 'CBSE',
      yr: '2022',
      score: '500',
      rem: 'Scored 97 in Business Studies; Commerce stream with Accountancy & Economics, 95 in Accounts',
    },
    {
      q: 'Class X',
      inst: 'CBSE',
      yr: '2018',
      score: '387',
      rem: 'Scored 90 in Hindi; strong academic foundation across core subjects',
    },
  ];

  for (const item of qualifications) {
    page.drawText(item.q, { x: margin + 6, y, size: 8, font: fontBold, color: rgb(0.15, 0.2, 0.25) });
    page.drawText(item.inst, { x: margin + 110, y, size: 8, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
    page.drawText(item.yr, { x: margin + 205, y, size: 8, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
    page.drawText(item.score, { x: margin + 250, y, size: 8, font: fontBold, color: rgb(0.1, 0.3, 0.5) });

    // wrap remark
    const remWords = item.rem.split(' ');
    let remLine = '';
    let isFirst = true;
    for (const w of remWords) {
      const test = remLine + (remLine ? ' ' : '') + w;
      if (fontRegular.widthOfTextAtSize(test, 7.5) > contentWidth - 315) {
        page.drawText(remLine, { x: margin + 310, y, size: 7.5, font: fontRegular, color: rgb(0.25, 0.3, 0.35) });
        y -= 9;
        remLine = w;
        isFirst = false;
      } else {
        remLine = test;
      }
    }
    if (remLine) {
      page.drawText(remLine, { x: margin + 310, y, size: 7.5, font: fontRegular, color: rgb(0.25, 0.3, 0.35) });
    }
    y -= 13;
    page.drawLine({
      start: { x: margin, y: y + 5 },
      end: { x: width - margin, y: y + 5 },
      thickness: 0.4,
      color: rgb(0.85, 0.88, 0.92),
    });
  }

  // SKILLS & COMPETENCIES
  drawSectionHeader('SKILLS & COMPETENCIES');

  const drawBullet = (category: string, text: string) => {
    page.drawText('•', { x: margin + 8, y, size: 8, font: fontBold, color: rgb(0.1, 0.2, 0.4) });
    const fullPrefix = category ? `${category}: ` : '';
    const prefixWidth = category ? fontBold.widthOfTextAtSize(fullPrefix, 8) : 0;

    if (category) {
      page.drawText(fullPrefix, { x: margin + 18, y, size: 8, font: fontBold, color: rgb(0.15, 0.2, 0.25) });
    }

    const words = text.split(' ');
    let curLine = '';
    let curX = margin + 18 + prefixWidth;
    let firstLine = true;

    for (const w of words) {
      const test = curLine + (curLine ? ' ' : '') + w;
      const testWidth = fontRegular.widthOfTextAtSize(test, 8);
      const maxW = firstLine ? contentWidth - 25 - prefixWidth : contentWidth - 25;

      if (testWidth > maxW) {
        page.drawText(curLine, { x: curX, y, size: 8, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
        y -= 10.5;
        curLine = w;
        curX = margin + 18;
        firstLine = false;
      } else {
        curLine = test;
      }
    }
    if (curLine) {
      page.drawText(curLine, { x: curX, y, size: 8, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
      y -= 11.5;
    }
  };

  // Subheader Audit & Assurance
  page.drawText('Audit & Assurance:', { x: margin, y, size: 8.5, font: fontBold, color: rgb(0.1, 0.2, 0.35) });
  y -= 11;
  drawBullet('CARO 2020 Reporting', 'Familiar with applicable clauses – fixed assets, inventory, loans, internal audit, fraud reporting, and related-party disclosures.');
  drawBullet('Companies Act 2013 & Schedule III', "Understanding of financial statement preparation under Division I & II, Director's Report and compliance requirements.");
  drawBullet('Vouching, Verification & Cut-off Testing', 'Conceptual knowledge of audit procedures – vouching receipts/payments, verifying assets/liabilities, and audit assertions (SA 500).');
  drawBullet('Risk-Based Audit Approach', 'Knowledge of Risk Assessment, materiality determination, and audit sampling techniques.');

  // Subheader Accounting & Taxation
  page.drawText('Accounting & Taxation:', { x: margin, y, size: 8.5, font: fontBold, color: rgb(0.1, 0.2, 0.35) });
  y -= 11;
  drawBullet('Accounting Standards', 'Working knowledge of AS (Accounting Standards).');
  drawBullet('Taxation', 'Fundamental understanding of GST (Input Tax Credit, Returns) and TDS/TAX COMPUTATION provisions under Income Tax Act.');

  // Technological Proficiency
  page.drawText('Technological Proficiency:', { x: margin, y, size: 8.5, font: fontBold, color: rgb(0.1, 0.2, 0.35) });
  y -= 11;
  drawBullet('Data Analysis & Presentation', 'Knowledge of MS Excel and MS PowerPoint for data analysis, reporting, and professional presentations.');
  drawBullet('Accounting Software', 'Successfully navigated accounting software including Tally Prime, Zoho Books.');
  drawBullet('AI & Research', 'Generative AI for financial analysis, technical writing, and regulatory research.');

  // CERTIFICATE COURSES
  drawSectionHeader('CERTIFICATE COURSES');
  const certs = [
    'SAP S/4HANA Cloud Public Edition – Professional Services – Hands-on training in core ERP processes for professional services delivery',
    'ICITSS – Information Technology (90 hrs, ICAI) – Foundational IT skills for accounting and audit practice',
    'ICITSS – Orientation Programme (90 hrs, ICAI) – Grounding in professional ethics and conduct',
    'McKinsey Forward Programme – Leadership, problem-solving, and workplace effectiveness',
    'Fundamentals of Finance (Coursera) – Core financial concepts and analysis',
    'Claude 101 (Anthropic & Google) – Introduction to generative AI fundamentals',
  ];

  for (const cert of certs) {
    const parts = cert.split(' – ');
    const title = parts[0] + (parts.length > 2 ? ' – ' + parts[1] : '');
    const desc = parts.length > 2 ? parts.slice(2).join(' – ') : parts[1] || '';
    drawBullet(title, desc);
  }

  // ADDITIONAL INFORMATION
  drawSectionHeader('ADDITIONAL INFORMATION');
  const addInfo = 'ICITSS: IT Course & Orientation Programme Completed  |  Languages: English, Hindi  |  Interests: Equity Market Analysis, Geopolitical Affairs, Cricket';
  page.drawText(addInfo, { x: margin, y, size: 8, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });

  const pdfBytes = await pdfDoc.save();
  const dir = path.join(process.cwd(), 'public', 'assets');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(path.join(dir, 'Ashutosh_Kumar_CV.pdf'), pdfBytes);
  console.log('Successfully generated public/assets/Ashutosh_Kumar_CV.pdf');
}

generateCV().catch(console.error);

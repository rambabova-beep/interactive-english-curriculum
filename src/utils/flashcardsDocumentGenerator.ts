import {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Packer,
  PageBreak,
  Table,
  TableRow,
  TableCell,
  BorderStyle,
  WidthType,
  ShadingType,
} from 'docx';
import { jsPDF } from 'jspdf';
import { REVISION_40_FLASHCARDS } from '../data/revisionFlashcardsData';

/**
 * Generates a clean .docx file containing exactly 40 flashcards,
 * 10 cards per page, ONLY the blank sentences (no grammar/tense names,
 * no answers, no hints, no extra meta).
 */
export async function generateFlashcardsDocxBlob(): Promise<Blob> {
  const docChildren: (Paragraph | Table)[] = [];

  // Group 40 cards into 4 pages of 10 cards each (Cards 1-10, 11-20, 21-30, 31-40)
  const totalPages = 4;
  const cardsPerPage = 10;

  for (let page = 0; page < totalPages; page++) {
    const startIdx = page * cardsPerPage;
    const pageCards = REVISION_40_FLASHCARDS.slice(startIdx, startIdx + cardsPerPage);

    for (let c = 0; c < pageCards.length; c++) {
      const card = pageCards[c];
      const cardNumber = card.id;

      // Card Header: e.g. "CARD 1"
      docChildren.push(
        new Paragraph({
          spacing: { before: c === 0 ? 0 : 120, after: 60 },
          children: [
            new TextRun({
              text: `CARD ${cardNumber}`,
              bold: true,
              size: 20, // 10pt
              color: '1E293B',
            }),
          ],
        })
      );

      // Sentences: only the blank sentences, numbered 1..3 or 1..4
      card.sentences.forEach((s, sIdx) => {
        docChildren.push(
          new Paragraph({
            spacing: { before: 20, after: 40 },
            indent: { left: 240 }, // slight indent
            children: [
              new TextRun({
                text: `${sIdx + 1}. `,
                bold: true,
                size: 19, // 9.5pt
                color: '475569',
              }),
              new TextRun({
                text: s.sentenceWithBlank,
                size: 19,
                color: '0F172A',
              }),
            ],
          })
        );
      });
    }

    // Page break after pages 1, 2, 3 (not after the final page 4)
    if (page < totalPages - 1) {
      docChildren.push(
        new Paragraph({
          children: [new PageBreak()],
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,    // 0.5 inch (compact for 10 cards)
              bottom: 720, // 0.5 inch
              left: 720,   // 0.5 inch
              right: 720,  // 0.5 inch
            },
          },
        },
        children: docChildren,
      },
    ],
  });

  return await Packer.toBlob(doc);
}

/**
 * Generates a clean .pdf file containing exactly 40 flashcards,
 * 10 cards per page (4 pages total), ONLY the blank sentences.
 */
export function generateFlashcardsPdfBlob(): Blob {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginLeft = 14;
  const marginRight = 14;
  const marginTop = 12;
  const marginBottom = 10;
  const contentWidth = pageWidth - marginLeft - marginRight;

  const totalPages = 4;
  const cardsPerPage = 10;

  for (let page = 0; page < totalPages; page++) {
    if (page > 0) {
      doc.addPage();
    }

    const startIdx = page * cardsPerPage;
    const pageCards = REVISION_40_FLASHCARDS.slice(startIdx, startIdx + cardsPerPage);

    let y = marginTop;

    pageCards.forEach((card) => {
      // Card label
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59); // slate-800
      doc.text(`CARD ${card.id}`, marginLeft, y);
      y += 3.8;

      // Sentences
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42); // slate-900

      card.sentences.forEach((s, sIdx) => {
        const prefix = `${sIdx + 1}. `;
        const fullText = prefix + s.sentenceWithBlank;
        const wrappedLines = doc.splitTextToSize(fullText, contentWidth - 4);

        wrappedLines.forEach((line: string) => {
          doc.text(line, marginLeft + 2, y);
          y += 3.4;
        });
      });

      y += 2.2; // space between cards
    });
  }

  return doc.output('blob');
}

/**
 * Generates a comprehensive Word (.docx) Answer Key document for all 40 revision flashcards.
 * Includes:
 * 1. Part 1: Quick Reference Answer Sheet (Table with cards 1 to 40 for rapid grading)
 * 2. Part 2: Complete Master Sentences with target answers highlighted in bold and context.
 */
export async function generateAnswerKeyDocxBlob(): Promise<Blob> {
  const docChildren: (Paragraph | Table)[] = [];

  // Header Banner
  docChildren.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: 'REVISION FLASHCARDS (LESSONS 1–17)',
          bold: true,
          size: 30, // 15pt
          color: '1E3A8A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 140 },
      children: [
        new TextRun({
          text: 'OFFICIAL TEACHER & STUDENT ANSWER KEY',
          bold: true,
          size: 22, // 11pt
          color: '2563EB',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 320 },
      children: [
        new TextRun({
          text: 'Gateway B1 Curriculum Revision • Teacher Marina • Class Key: MARINA2026 • 40 Cards',
          size: 19, // 9.5pt
          color: '64748B',
          italics: true,
        }),
      ],
    })
  );

  // Section 1: Quick Reference Table
  docChildren.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 180, after: 120 },
      children: [
        new TextRun({
          text: 'PART 1: QUICK REFERENCE ANSWER SHEET (CARDS 1–40)',
          bold: true,
          size: 22,
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 180 },
      children: [
        new TextRun({
          text: 'Use this quick reference table to check answers rapidly across all 40 revision cards.',
          size: 18,
          color: '475569',
          italics: true,
        }),
      ],
    })
  );

  const tableRows: TableRow[] = [];

  // Table Header
  tableRows.push(
    new TableRow({
      tableHeader: true,
      children: [
        new TableCell({
          width: { size: 1200, type: WidthType.DXA },
          shading: { fill: '1E3A8A', type: ShadingType.CLEAR },
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: 'Card', bold: true, color: 'FFFFFF', size: 18 }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 2800, type: WidthType.DXA },
          shading: { fill: '1E3A8A', type: ShadingType.CLEAR },
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: 'Topic & Lesson', bold: true, color: 'FFFFFF', size: 18 }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 5400, type: WidthType.DXA },
          shading: { fill: '1E3A8A', type: ShadingType.CLEAR },
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: 'Correct Answers (1, 2, 3, 4)', bold: true, color: 'FFFFFF', size: 18 }),
              ],
            }),
          ],
        }),
      ],
    })
  );

  // Table Data Rows
  REVISION_40_FLASHCARDS.forEach((card, idx) => {
    const isEven = idx % 2 === 0;
    const ansText = card.sentences
      .map((s, sIdx) => `${sIdx + 1}. ${s.blankAnswer}`)
      .join('   |   ');

    tableRows.push(
      new TableRow({
        children: [
          new TableCell({
            width: { size: 1200, type: WidthType.DXA },
            shading: isEven ? { fill: 'F8FAFC', type: ShadingType.CLEAR } : undefined,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `Card ${card.id}`,
                    bold: true,
                    size: 17,
                    color: '1E293B',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 2800, type: WidthType.DXA },
            shading: isEven ? { fill: 'F8FAFC', type: ShadingType.CLEAR } : undefined,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `L${card.lessonNumber}: ${card.title}`,
                    size: 16,
                    color: '334155',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 5400, type: WidthType.DXA },
            shading: isEven ? { fill: 'F8FAFC', type: ShadingType.CLEAR } : undefined,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: ansText,
                    bold: true,
                    size: 17,
                    color: '0369A1', // sky-700
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  });

  docChildren.push(
    new Table({
      rows: tableRows,
      width: { size: 9400, type: WidthType.DXA },
    })
  );

  // Page Break between Quick Table and Full Sentences
  docChildren.push(new Paragraph({ children: [new PageBreak()] }));

  // Section 2: Detailed Sentences
  docChildren.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 100, after: 120 },
      children: [
        new TextRun({
          text: 'PART 2: COMPLETE MASTER SENTENCES (WITH ANSWERS FILLED IN)',
          bold: true,
          size: 22,
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: 'Full authentic sentences for Cards 1 to 40 with the target answers highlighted in bold and bracketed for clear classroom review.',
          italics: true,
          size: 18,
          color: '64748B',
        }),
      ],
    })
  );

  REVISION_40_FLASHCARDS.forEach((card) => {
    docChildren.push(
      new Paragraph({
        spacing: { before: 140, after: 60 },
        children: [
          new TextRun({
            text: `CARD ${card.id}: ${card.title} (Lesson ${card.lessonNumber})`,
            bold: true,
            size: 20,
            color: '1E3A8A',
          }),
        ],
      })
    );

    card.sentences.forEach((s, sIdx) => {
      docChildren.push(
        new Paragraph({
          spacing: { before: 20, after: 40 },
          indent: { left: 240 },
          children: [
            new TextRun({
              text: `${sIdx + 1}. [${s.blankAnswer}] `,
              bold: true,
              size: 18,
              color: '0284C7',
            }),
            new TextRun({
              text: s.fullSentence,
              size: 18,
              color: '1E293B',
            }),
          ],
        })
      );
    });
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              bottom: 720,
              left: 720,
              right: 720,
            },
          },
        },
        children: docChildren,
      },
    ],
  });

  return await Packer.toBlob(doc);
}

/**
 * Generates a clean companion PDF of the Answer Key.
 */
export function generateAnswerKeyPdfBlob(): Blob {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginLeft = 14;
  const contentWidth = pageWidth - marginLeft - 14;

  let y = 14;

  // Header Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(30, 58, 138); // blue-900
  doc.text('REVISION FLASHCARDS (LESSONS 1–17) — ANSWER KEY', marginLeft, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Gateway B1 Curriculum Revision • Teacher Marina • Class Key: MARINA2026', marginLeft, y);
  y += 8;

  REVISION_40_FLASHCARDS.forEach((card) => {
    if (y > pageHeight - 30) {
      doc.addPage();
      y = 14;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(`CARD ${card.id}: ${card.title} (L${card.lessonNumber})`, marginLeft, y);
    y += 4.2;

    card.sentences.forEach((s, sIdx) => {
      if (y > pageHeight - 16) {
        doc.addPage();
        y = 14;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(2, 132, 199); // sky-600
      const ansLabel = `${sIdx + 1}. [${s.blankAnswer}]  `;
      doc.text(ansLabel, marginLeft + 2, y);

      const labelWidth = doc.getTextWidth(ansLabel);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(30, 41, 59);

      const lines = doc.splitTextToSize(s.fullSentence, contentWidth - labelWidth - 4);
      doc.text(lines[0], marginLeft + 2 + labelWidth, y);
      y += 3.8;

      for (let i = 1; i < lines.length; i++) {
        if (y > pageHeight - 14) {
          doc.addPage();
          y = 14;
        }
        doc.text(lines[i], marginLeft + 6, y);
        y += 3.8;
      }
    });

    y += 2.5; // space between cards
  });

  return doc.output('blob');
}

/**
 * Helper to trigger immediate browser file download
 */
export function downloadFileBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
  PageBreak,
} from "docx";
import { parseProjectFields } from "./projectFields";
import { formatDate } from "./formatDate";
import { sanitise } from "./sanitise";

function cell(text, isHeader = false, width = 4680) {
  const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
  return new TableCell({
    borders: { top: border, bottom: border, left: border, right: border },
    width: { size: width, type: WidthType.DXA },
    shading: isHeader
      ? { fill: "0F1B2D", type: ShadingType.CLEAR }
      : { fill: "FFFFFF", type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text: sanitise(text) || "",
            bold: isHeader,
            color: isHeader ? "FFFFFF" : "000000",
            size: 20,
            font: "Calibri",
          }),
        ],
      }),
    ],
  });
}

function contactTable(pf) {
  const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
  const makeRow = (label, name, email) =>
    new TableRow({
      children: [
        cell(label, true, 2340),
        cell(sanitise(name), false, 3510),
        cell(sanitise(email), false, 3510),
      ],
    });
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2340, 3510, 3510],
    rows: [
      makeRow("Role", "Name", "Email"),
      makeRow("Sales Engineer", pf.salesEngineerName, pf.salesEngineerEmail),
      makeRow("Project Manager", pf.projectManagerName, pf.projectManagerEmail),
      makeRow("Client Contact", pf.clientContactName, pf.clientContactEmail),
      makeRow("Client IT", pf.clientITName, pf.clientITEmail),
    ],
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [
      new TextRun({
        text: sanitise(text),
        font: "Calibri",
        size: 32,
        bold: true,
        color: "0F1B2D",
      }),
    ],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [
      new TextRun({
        text: sanitise(text),
        font: "Calibri",
        size: 26,
        bold: true,
        color: "0F1B2D",
      }),
    ],
  });
}

function body(text) {
  return new Paragraph({
    children: [
      new TextRun({ text: sanitise(text) || "—", font: "Calibri", size: 20 }),
    ],
  });
}

function labelValue(label, value) {
  return new Paragraph({
    children: [
      new TextRun({
        text: label + ": ",
        bold: true,
        font: "Calibri",
        size: 20,
      }),
      new TextRun({ text: sanitise(value) || "—", font: "Calibri", size: 20 }),
    ],
  });
}

function spacer() {
  return new Paragraph({ children: [new TextRun("")] });
}

export async function generateSOWDocx(project, notes) {
  const f = project.fields;
  const pf = parseProjectFields(f.ProjectFields);

  const noteRows = [...notes]
    .sort((a, b) => new Date(a.fields.Logged) - new Date(b.fields.Logged))
    .map(
      (n) =>
        new TableRow({
          children: [
            cell(formatDate(n.fields.Logged), false, 2160),
            cell(sanitise(n.fields.NoteType), false, 1440),
            cell(
              sanitise(n.createdBy?.user?.displayName || "System"),
              false,
              1800,
            ),
            cell(sanitise(n.fields.NoteText), false, 3960),
          ],
        }),
    );

  const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };

  const doc = new Document({
    styles: {
      default: { document: { run: { font: "Calibri", size: 20 } } },
      paragraphStyles: [
        {
          id: "Heading1",
          name: "Heading 1",
          basedOn: "Normal",
          next: "Normal",
          run: { size: 32, bold: true, font: "Calibri", color: "0F1B2D" },
          paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 },
        },
        {
          id: "Heading2",
          name: "Heading 2",
          basedOn: "Normal",
          next: "Normal",
          run: { size: 26, bold: true, font: "Calibri", color: "0F1B2D" },
          paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 },
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children: [
          h1("Statement of Work"),
          spacer(),
          labelValue("Project Name", f.Title),
          labelValue("Project Number", f.ProjectNumber),
          labelValue("Client", f.Client),
          labelValue(
            "Date",
            f.ProjectDate
              ? new Date(f.ProjectDate).toLocaleDateString("en-GB")
              : "",
          ),
          labelValue("Stage", f.Stage),
          labelValue("Project Type", f.ProjectType),
          labelValue("Room Type", f.RoomType),
          spacer(),

          h2("Client Expectations"),
          body(pf.clientExpectations),
          spacer(),
          labelValue("Control Requirements", pf.controlRequirements),
          labelValue("Audio Requirements", pf.audioRequirements),
          labelValue("Camera / Video Requirements", pf.cameraRequirements),
          labelValue("Blinds / Peripheral Control", pf.blindsPeripheral),
          spacer(),

          h2("Project Context"),
          labelValue("Project Background", pf.projectBackground),
          labelValue("Target Delivery Date", pf.targetDeliveryDate),
          labelValue("Indicative Scale", pf.indicativeScale),
          labelValue("Remote Monitoring", pf.remoteMonitoring ? "Yes" : "No"),
          labelValue("M&E Contractor", pf.meContractor ? "Yes" : "No"),
          labelValue("IT Contractor", pf.itContractor ? "Yes" : "No"),
          labelValue("Main Contractor", pf.mainContractor ? "Yes" : "No"),
          labelValue("Architect", pf.architect ? "Yes" : "No"),
          spacer(),

          h2("Key Contacts"),
          contactTable(pf),
          spacer(),

          h2("Project Log"),
          notes.length === 0
            ? body("No notes recorded.")
            : new Table({
                width: { size: 9360, type: WidthType.DXA },
                columnWidths: [2160, 1440, 1800, 3960],
                rows: [
                  new TableRow({
                    children: [
                      cell("Date / Time", true, 2160),
                      cell("Type", true, 1440),
                      cell("Author", true, 1800),
                      cell("Note", true, 3960),
                    ],
                  }),
                  ...noteRows,
                ],
              }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBlob(doc);
  const url = URL.createObjectURL(buffer);
  const a = document.createElement("a");
  a.href = url;
  a.download = `SOW_${sanitise(f.ProjectNumber) || "project"}_${sanitise(f.Title) || ""}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}

// Add to sowGenerator.js
export function generateSOWPDF(project, notes) {
  const f = project.fields;
  const pf = parseProjectFields(f.ProjectFields);

  const html = `
    <!DOCTYPE html>
    <html>
    <head><title>SOW_${f.ProjectNumber}</title>
    <style>
      body { font-family: -apple-system, 'Segoe UI', sans-serif; padding: 40px; max-width: 1200px; margin: 0 auto; }
      h1 { color: #0f1b2d; border-bottom: 3px solid #f5a623; padding-bottom: 10px; }
      h2 { color: #0f1b2d; margin: 20px 0 10px; border-left: 3px solid #f5a623; padding-left: 10px; }
      table { width: 100%; border-collapse: collapse; margin: 15px 0; }
      th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      th { background: #0f1b2d; color: white; }
      .note-item { border-bottom: 1px solid #eee; padding: 10px 0; }
      .note-meta { font-size: 12px; color: #666; margin-bottom: 5px; }
      @media print { body { padding: 20px; } button { display: none; } }
    </style>
    </head>
    <body>
      <button onclick="window.print()">🖨️ Save as PDF</button>
      <h1>Statement of Work</h1>
      <p><strong>Project #:</strong> ${f.ProjectNumber}</p>
      <h2>Project Details</h2>
      <table><tr><th>Project Name</th><td>${f.Title}</td><th>Client</th><td>${f.Client}</td></tr></table>
      <h2>Client Expectations</h2><p>${pf.clientExpectations || "—"}</p>
      <h2>Project Log</h2>
      ${notes
        .slice()
        .reverse()
        .map(
          (n) => `
        <div class="note-item">
          <div class="note-meta"><strong>${n.createdBy?.user?.displayName || "System"}</strong> | ${formatDate(n.fields.Logged)} | ${n.fields.NoteType}</div>
          <div>${n.fields.NoteText}</div>
        </div>
      `,
        )
        .join("")}
    </body>
    </html>
  `;

  const win = window.open();
  win.document.write(html);
  win.document.close();
}

// Add this function to your existing sowGenerator.js

export async function generateSOWExcel(project, notes) {
  const XLSX = await import("xlsx");

  const f = project.fields;
  let pf = {};
  try {
    pf = JSON.parse(f.ProjectFields || "{}");
  } catch (e) {}

  // Project Info Sheet
  const projectInfo = [
    {
      "Project Name": f.Title,
      "Project Number": f.ProjectNumber,
      Client: f.Client,
      Stage: f.Stage,
      "Project Type": f.ProjectType,
      "Room Type": f.RoomType,
      Date: f.ProjectDate
        ? new Date(f.ProjectDate).toLocaleDateString("en-GB")
        : "",
    },
  ];

  // Client Expectations Sheet
  const expectations = [
    {
      "Client Expectations": pf.clientExpectations || "",
      "Control Requirements": pf.controlRequirements || "",
      "Audio Requirements": pf.audioRequirements || "",
      "Camera Requirements": pf.cameraRequirements || "",
      "Blinds/Peripheral": pf.blindsPeripheral || "",
    },
  ];

  // Project Context Sheet
  const context = [
    {
      "Project Background": Array.isArray(pf.projectBackground)
        ? pf.projectBackground.join(", ")
        : pf.projectBackground || "",
      "Target Delivery Date": pf.targetDeliveryDate || "",
      "Indicative Scale": pf.indicativeScale || "",
      "Remote Monitoring": pf.remoteMonitoring ? "Yes" : "No",
      "Other Trades": pf.otherTrades?.join(", ") || "",
    },
  ];

  // Key Contacts Sheet
  const contacts = [
    {
      "Sales Engineer": pf.salesEngineerName || "",
      "Sales Engineer Email": pf.salesEngineerEmail || "",
      "Project Manager": pf.projectManagerName || "",
      "Project Manager Email": pf.projectManagerEmail || "",
      "Client Contact": pf.clientContactName || "",
      "Client Contact Email": pf.clientContactEmail || "",
      "Client IT": pf.clientITName || "",
      "Client IT Email": pf.clientITEmail || "",
    },
  ];

  // Notes Sheet
  const notesData = notes.map((n) => ({
    Date: new Date(n.fields.Logged).toLocaleString("en-GB"),
    Type: n.fields.NoteType,
    Author: n.createdBy?.user?.displayName || "System",
    Note: n.fields.NoteText || n.fields.Title,
  }));

  const wb = XLSX.utils.book_new();
  const wsInfo = XLSX.utils.json_to_sheet(projectInfo);
  const wsExpectations = XLSX.utils.json_to_sheet(expectations);
  const wsContext = XLSX.utils.json_to_sheet(context);
  const wsContacts = XLSX.utils.json_to_sheet(contacts);
  const wsNotes = XLSX.utils
    .json_to_sheet(notesData)

    [
      // Auto-size columns
      (wsInfo, wsExpectations, wsContext, wsContacts, wsNotes)
    ].forEach((ws) => {
      const cols = Object.keys(ws)
        .filter((k) => !k.startsWith("!"))
        .map((k) => ({ wch: Math.max(15, String(ws[k]?.v || "").length) }));
      ws["!cols"] = cols;
    });

  XLSX.utils.book_append_sheet(wb, wsInfo, "Project Info");
  XLSX.utils.book_append_sheet(wb, wsExpectations, "Client Expectations");
  XLSX.utils.book_append_sheet(wb, wsContext, "Project Context");
  XLSX.utils.book_append_sheet(wb, wsContacts, "Key Contacts");
  XLSX.utils.book_append_sheet(wb, wsNotes, "Project Log");

  XLSX.writeFile(
    wb,
    `SOW_${f.ProjectNumber}_${f.Title.replace(/[^a-z0-9]/gi, "_")}.xlsx`,
  );
}

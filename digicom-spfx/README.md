# Digicom SOW Tool — SPFx Web Part

An internal SharePoint Framework (SPFx) web part for Digicom that turns the Statement of Work process into a shared living project record. Lives natively inside Microsoft SharePoint — no external hosting, no separate login, no Azure Static Web Apps required.

---

## What It Does

- Creates and manages projects across 5 stages — Sales, Design, Site Survey, Install, Service
- Logs notes, decisions, observations into a running timeline per project
- Generates Statement of Work documents — export as PDF or Word DOCX
- All data stored in SharePoint Lists via Microsoft Graph API
- Authentication handled entirely by SharePoint — staff use existing M365 login

---

## Tech Stack

| Technology | Purpose |
|---|---|
| SharePoint Framework (SPFx) 1.20 | Web part framework |
| React 17 | UI components |
| TypeScript 4.7 | Type safety |
| Microsoft Graph JS SDK | SharePoint data operations |
| docx library | Word DOCX generation |
| dompurify | XSS sanitisation |
| Gulp | Build system |

---

## Prerequisites — Install These First

### 1. Node.js 18.x (strictly required)

SPFx 1.20 requires Node 18 exactly — do not use Node 20 or 24.

Download: https://nodejs.org/en/download

Verify:
node --version
Must show: `v18.x.x`

---

### 2. NVM for Windows (recommended for managing Node versions)

Download: https://github.com/coreybutler/nvm-windows/releases

Install Node 18.20.8 via NVM:
nvm install 18.20.8
nvm use 18.20.8

Verify:
node --version
npm --version
Must show: `v18.20.8` and `10.x.x`

---

### 3. Global SPFx Tools

Run these one by one:
npm install -g gulp-cli
npm install -g yo
npm install -g @microsoft/generator-sharepoint

Verify:
gulp --version
yo --version

---

### 4. Git

Download: https://git-scm.com/downloads

Verify:
git --version

---

### 5. Visual Studio Code (recommended)

Download: https://code.visualstudio.com

---

## Getting Started — Local Development

### Step 1 — Clone the Repository
git clone https://github.com/ManojSinghBisht31072004/digicom-sow-tool-spfx.git
cd digicom-sow-tool-spfx\digicom-spfx

---

### Step 2 — Install Dependencies
npm install

This installs all packages including:
- @microsoft/microsoft-graph-client
- docx
- dompurify
- xlsx

---

### Step 3 — Trust Development Certificate

Run once on first setup:
npx gulp trust-dev-cert

This installs a localhost SSL certificate into Windows certificate store — required for SPFx to serve files securely to SharePoint.

---

### Step 4 — Configure SharePoint Connection

Open `src/graph/projectsApi.js` and update these values with your SharePoint details:

```javascript
const SITE_ID = 'your-tenant.sharepoint.com,site-guid,web-guid'
const PROJECTS_LIST_ID = 'your-projects-list-id'
const NOTES_LIST_ID = 'your-notes-list-id'
const LOCATIONS_LIST_ID = 'your-locations-list-id'
```

**How to get these values:**

**SITE_ID:**
https://graph.microsoft.com/v1.0/sites/your-tenant.sharepoint.com:/sites/your-site
Call this URL when logged in — it returns the full site ID.

**LIST IDs:**

Go to your SharePoint site
Open the list (SOW Projects, SOW Notes, SOW Locations)
Click Settings gear → List Settings
The URL contains the list ID:
.../_layouts/15/listedit.aspx?List={YOUR-LIST-ID}


---

### Step 5 — Start Development Server

Set Node memory limit first (required for large bundle):
$env:NODE_OPTIONS="--max-old-space-size=8192"

Then start:
gulp serve --nobrowser

Wait for terminal to show:
Finished subtask 'webpack'
Server started https://localhost:4321

---

### Step 6 — Open SharePoint Workbench

Copy this URL into your browser — replace `your-tenant` with your actual tenant name:
https://your-tenant.sharepoint.com/_layouts/15/workbench.aspx?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/manifests.js

**For Digicom/ScriptGuru:**
https://scriptguru.sharepoint.com/_layouts/15/workbench.aspx?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/manifests.js

---

### Step 7 — Add Web Part to Workbench

Click the + button on the left side of the workbench
Search for: SowTool
Click it to add to the page
Your app loads inside SharePoint


---

## How the Workbench URL Works

The workbench URL has three parts:
https://scriptguru.sharepoint.com        ← your SharePoint tenant
/_layouts/15/workbench.aspx              ← SPFx testing page (same for all tenants)
?debug=true&noredir=true                 ← enables debug mode
&debugManifestsFile=https://localhost:4321/temp/manifests.js  ← points to your local dev server

The `debugManifestsFile` tells SharePoint to load your web part from your local machine instead of the App Catalog. This only works while `gulp serve` is running.

---

## SharePoint Lists — Required Setup

Three lists must exist in your SharePoint site before the app works.

### List 1 — SOW Projects

| Column | Type |
|---|---|
| Title | Single line of text |
| ProjectNumber | Single line of text — Indexed, Required, Unique |
| Client | Single line of text — Indexed |
| Stage | Choice — Sales, Design, Site Survey, Install, Service |
| RoomType | Choice — Council, Boardroom, Auditorium, Training |
| ProjectType | Choice — Supply & Install, Labour Only, De-rig / Re-rig, Other |
| ProjectDate | Date |
| ProjectFields | Multiple lines of text |

### List 2 — SOW Notes

| Column | Type |
|---|---|
| Title | Single line of text |
| Project | Lookup → SOW Projects — Indexed |
| NoteType | Choice — Note, Client said, Flag, Timeline, Equipment, Site note, Decision, Action, Stage change |
| Stage | Choice — Sales, Design, Site Survey, Install, Service |
| Author | Person or Group |
| NoteText | Multiple lines of text |
| Logged | Date and Time |

### List 3 — SOW Locations

| Column | Type |
|---|---|
| Title | Single line of text |
| Project | Lookup → SOW Projects — Indexed |
| LocationData | Multiple lines of text |

### Photo Library

Create a Document Library named `ProjectPhotos` in your SharePoint site. One folder per project will be created automatically named by ProjectNumber.

---

## Production Deployment

### Step 1 — Production Build
$env:NODE_OPTIONS="--max-old-space-size=8192"
gulp bundle --ship
gulp package-solution --ship

This creates:
sharepoint/solution/digicom-sow-tool.sppkg

### Step 2 — Upload to App Catalog

Go to SharePoint Admin Centre:
https://your-tenant-admin.sharepoint.com
Apps → App Catalog → Apps for SharePoint
Upload digicom-sow-tool.sppkg
Check "Make available to all sites"
Click Deploy


### Step 3 — Add to SharePoint Page

Go to your SharePoint site
Click New → Page
Name it: Project Thread
Click + → search SowTool
Add web part → resize to full width
Click Publish


### Step 4 — Add to Navigation

Edit SharePoint site navigation
Add link → Project Thread page URL
Label: Project Thread
Save


---

## Branch Structure

| Branch | Purpose |
|---|---|
| main | Stable production code |
| development | Active development work |
| backup | Safety snapshot before major changes |

### Daily Workflow
git checkout development
git add .
git commit -m "describe your change"
git push

### Before Big Changes
git checkout backup
git merge development
git push
git checkout development

### Deploy to Production
git checkout main
git merge development
git push
git checkout development

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `heap out of memory` | Run `$env:NODE_OPTIONS="--max-old-space-size=8192"` before gulp serve |
| `No development certificate found` | Run `npx gulp trust-dev-cert` |
| `Cannot find module` errors | Run `npm install` |
| Web part not showing in workbench | Check terminal for tsc errors — fix TypeScript errors first |
| Blank white area after adding web part | Press F12 → Console → share error |
| `moduleResolution bundler` error | Use `node` not `bundler` in tsconfig.json — SPFx uses TypeScript 4.7 |
| App crashes on Photos tab | PhotoGallery component missing — use folder link instead |
| `gulp serve` port conflict | Another process using 4321 — restart terminal |

---

## Security

- Authentication handled by SharePoint session — no MSAL, no tokens in code
- XSS sanitisation via DOMPurify on all rendered SharePoint data
- ETag/If-Match on all update calls — prevents concurrent write conflicts
- Delegated permissions only — app acts as signed-in user
- Auto logout after 15 minutes inactivity
- No client secrets anywhere in code

---

## 📂 Project Directory Structure

```text
digicom-spfx/
├── config/
│   ├── package-solution.json    # Application packaging metadata & solution configuration
│   ├── serve.json               # Local development server and secure port settings
│   └── tsconfig.json            # TypeScript rules configured for SPFx compatibility
├── src/
│   ├── index.ts                 # Main build entry point
│   ├── App.jsx                  # Root React application shell layout bridging SPFx context
│   ├── graph/
│   │   ├── graphClient.js       # MSGraphClientFactory implementation (No client secrets)
│   │   └── projectsApi.js       # List ID handlers mapping CRUD database actions
│   ├── hooks/
│   │   ├── useProjects.js       # Global state manager for SOW Projects tracking records
│   │   ├── useNotes.js          # Live tracking hook for timeline annotations
│   │   └── useInactivityTimer.js # 15-minute background session auto-logout logic
│   ├── utils/
│   │   ├── sanitise.js          # DOMPurify cross-site scripting (XSS) prevention wrapper
│   │   ├── projectFields.js     # Serialization and ETag handlers for deep custom configurations
│   │   ├── sowGenerator.js      # Document export macro compiling active record nodes
│   │   └── formatDate.js       # Timestamp helper managing project metadata arrays
│   ├── components/
│   │   ├── Header.jsx           # Global header containing active profile data & controls
│   │   ├── ProjectList.jsx      # Dynamic layout container mapping status lanes
│   │   ├── ProjectCard.jsx      # Project snapshot interface with note counter metrics
│   │   ├── NewProjectModal.jsx  # Initialization form setting phase defaults
│   │   ├── ProjectDetail.jsx    # Primary tab container routing configuration modules
│   │   ├── StageProgressBar.jsx # Horizontal lifecycle stepper progress indicator
│   │   ├── tabs/
│   │   │   ├── DetailsTab.jsx   # Data mapping pane syncing fields to target schemas
│   │   │   ├── ProjectLogTab.jsx # Communication logging panel rendering active tasks
│   │   │   └── GenerateSOWTab.jsx # Print manager hosting DOCX/XLSX export triggers
│   │   ├── notes/
│   │   │   ├── NoteInput.jsx    # Post composition container routing context pills
│   │   │   ├── NoteTimeline.jsx # Vertical log stream sorting records newest first
│   │   │   ├── NoteItem.jsx     # Individual text layout with automated trace formatting
│   │   │   └── QuickCapture.jsx # Contextual informational banners matched to stages
│   │   └── details/
│   │       ├── ProjectTypeSelector.jsx # Grid matrix toggle group handling parameter routing
│   │       ├── ClientExpectations.jsx # Text grid binding parameters explicitly for SALES
│   │       ├── ProjectContext.jsx # Scope matrix aggregating delivery parameters
│   │       ├── ProjectDetailsForm.jsx # Standard metadata handler editing names and roots
│   │       └── KeyContacts.jsx  # 2x2 grid saving stakeholder directory pairings
│   ├── styles/
│   │   └── main.css             # Main styling interface layer
│   └── webparts/
│       └── sowTool/
│           ├── SowToolWebPart.ts # Primary web part mounting class execution root
│           └── SowToolWebPart.manifest.json # Component permissions & workspace schemas
└── sharepoint/
    └── solution/
        └── digicom-sow-tool.sppkg  # Distribution-ready deployment package
```

## Maintainer

Built for Digicom by ScriptGuru Digital Solutions.

For support contact your SharePoint administrator or IT team.

Data is stored in SharePoint Lists — backed up by SharePoint version history, Recycle Bin and tenant backup. Migration path to Microsoft Dataverse available if project volume grows significantly.

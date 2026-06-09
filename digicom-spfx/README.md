# Digicom SOW Tool — SPFx Web Part

A custom **SharePoint Framework (SPFx)** React web part built for Digicom to manage projects, track pipeline stages, log activities, and automatically generate Statements of Work (SOW).

The solution runs natively inside **Microsoft SharePoint**, providing a centralized project management platform without requiring external hosting or separate authentication systems.

---

## ✨ Features

### 📊 Project Dashboard

* View all projects organized by pipeline stage:

  * Sales
  * Design
  * Site Survey
  * Install
  * Service
* Real-time search and sorting capabilities.

### 🔄 Stage Tracking

* Interactive project pipeline progress bar.
* Automatic timeline logging whenever a project stage changes.

### 📁 Project Details Management

Manage:

* Client expectations
* Project context
* Room types
* Key contacts
* Project metadata

### 📝 Project Log

* Complete project activity timeline.
* Notes and update tracking.
* Quick Capture checklists.
* Historical stage change records.

### 📸 Photo Integration

* Direct integration with SharePoint Document Libraries.
* Photos organized automatically by Project Number.

### 📄 SOW Generator

Generate professional Statements of Work directly from project data.

Supported outputs:

* Microsoft Word (.docx)
* Print-ready PDF

### 🔒 Enterprise Security

* DOMPurify-based XSS protection
* ETag conflict detection
* 15-minute inactivity auto logout
* SharePoint/Microsoft 365 authentication

---

# 🛠 Prerequisites

## Required Software

| Tool            | Version            |
| --------------- | ------------------ |
| Node.js         | 18.20.8 (Required) |
| NVM for Windows | Latest             |
| Git             | Latest             |
| VS Code         | Latest             |

### Install Global SPFx Tooling

```bash
npm install -g gulp-cli yo @microsoft/generator-sharepoint
```

---

# 📋 SharePoint Backend Requirements

Create the following SharePoint Lists before using the application.

---

## List: SOW Projects

| Column        | Type                                            |
| ------------- | ----------------------------------------------- |
| Title         | Single line of text                             |
| ProjectNumber | Single line of text (Indexed, Unique, Required) |
| Client        | Single line of text                             |
| Stage         | Choice                                          |
| RoomType      | Choice                                          |
| ProjectType   | Choice                                          |
| ProjectDate   | Date                                            |
| ProjectFields | Multiple lines of text                          |

### Stage Choices

* Sales
* Design
* Site Survey
* Install
* Service

### RoomType Choices

* Council
* Boardroom
* Auditorium
* Training

### ProjectType Choices

* Supply & Install
* Labour Only
* De-rig / Re-rig
* Other

---

## List: SOW Notes

| Column   | Type                   |
| -------- | ---------------------- |
| Title    | Single line of text    |
| Project  | Lookup → SOW Projects  |
| NoteType | Choice                 |
| Stage    | Choice                 |
| Author   | Person or Group        |
| NoteText | Multiple lines of text |
| Logged   | Date & Time            |

### NoteType Choices

* Note
* Client Said
* Flag
* Timeline
* Equipment
* Site Note
* Decision
* Action
* Stage Change

---

## List: SOW Locations

| Column       | Type                   |
| ------------ | ---------------------- |
| Title        | Single line of text    |
| Project      | Lookup → SOW Projects  |
| LocationData | Multiple lines of text |

---

## Document Library

### ProjectPhotos

Create a SharePoint Document Library named:

```text
ProjectPhotos
```

Folder names inside the library should match project numbers.

Example:

```text
ProjectPhotos/
├── DIG-001/
├── DIG-002/
├── DIG-003/
```

---

# 🚀 Local Development Setup

## 1. Set Node Version

```powershell
nvm install 18.20.8
nvm use 18.20.8
node --version
```

Expected output:

```text
v18.20.8
```

---

## 2. Clone Repository

```bash
git clone https://github.com/ManojSinghBisht31072004/digicom-sow-tool-spfx.git

cd digicom-sow-tool-spfx/digicom-spfx
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Configure SharePoint Environment

Update:

```javascript
src/graph/projectsApi.js
```

with your environment values:

```javascript
const SITE_ID = 'your-tenant.sharepoint.com,site-guid,web-guid';

const PROJECTS_LIST_ID = 'your-projects-list-id';

const NOTES_LIST_ID = 'your-notes-list-id';

const LOCATIONS_LIST_ID = 'your-locations-list-id';
```

---

## 5. Trust Development Certificate

```bash
npx gulp trust-dev-cert
```

---

## 6. Start Development Server

```powershell
$env:UV_THREADPOOL_SIZE=64

$env:NODE_OPTIONS="--max-old-space-size=8192"

gulp serve --nobrowser --nolint
```

Expected output:

```text
Server started https://localhost:4321
```

---

## 7. Trust Localhost Certificate

Open:

```text
https://localhost:4321/temp/manifests.js
```

Select:

```text
Advanced → Proceed to localhost
```

If JavaScript content appears, setup is complete.

---

## 8. Open SharePoint Workbench

```text
https://yourtenant.sharepoint.com/_layouts/15/workbench.aspx?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/manifests.js
```

---

# 📦 Production Deployment

## Build Production Package

```powershell
gulp clean

$env:NODE_OPTIONS="--max-old-space-size=8192"

gulp bundle --ship

gulp package-solution --ship
```

Output:

```text
sharepoint/solution/digicom-sow-tool.sppkg
```

---

## Deploy to SharePoint

1. Open SharePoint Admin Center.
2. Navigate to:

```text
Apps → App Catalog → Apps for SharePoint
```

3. Upload:

```text
digicom-sow-tool.sppkg
```

4. Select:

```text
Make available to all sites
```

5. Click:

```text
Deploy
```

---

# 🌿 Git Workflow

## Branch Structure

| Branch      | Purpose             |
| ----------- | ------------------- |
| main        | Production releases |
| development | Active development  |
| backup      | Recovery snapshots  |

---

## Daily Development Workflow

```bash
git checkout development

git add .

git commit -m "feat: describe modification"

git push origin development
```

---

# 📂 Project Structure

```text
digicom-spfx/
│
├── config/
│   ├── package-solution.json
│   ├── serve.json
│   └── write-manifests.json
│
├── src/
│   ├── index.ts
│   ├── App.jsx
│
│   ├── graph/
│   │   ├── graphClient.js
│   │   └── projectsApi.js
│
│   ├── hooks/
│   │   ├── useProjects.js
│   │   ├── useNotes.js
│   │   └── useInactivityTimer.js
│
│   ├── utils/
│   │   ├── sanitise.js
│   │   ├── projectFields.js
│   │   ├── sowGenerator.js
│   │   └── formatDate.js
│
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProjectList.jsx
│   │   ├── ProjectCard.jsx
│   │
│   └── tabs/
│       ├── DetailsTab.jsx
│       ├── ProjectLogTab.jsx
│       └── GenerateSOWTab.jsx
│
├── webparts/
│   └── sowTool/
│       ├── SowToolWebPart.ts
│       └── SowToolWebPart.manifest.json
│
└── sharepoint/
    └── solution/
```

---

# 🛠 Troubleshooting

| Problem              | Cause                          | Solution                   |
| -------------------- | ------------------------------ | -------------------------- |
| Heap Out Of Memory   | Node memory limit              | Increase NODE_OPTIONS      |
| Build Stuck          | ESLint timeout                 | Use `--nolint`             |
| Certificate Errors   | Missing dev certificate        | Run `gulp trust-dev-cert`  |
| Debug Manifest Error | Dev server not running         | Start `gulp serve`         |
| Blank Screen         | Graph/List configuration issue | Verify List IDs and schema |

---

# 🛡 Security Controls

### Authentication

Uses the current SharePoint/Microsoft 365 session.

No:

* Client secrets
* Static tokens
* External authentication servers

### XSS Protection

```text
DOMPurify
```

sanitizes all user-entered content before rendering.

### Data Integrity

ETag validation prevents concurrent update overwrites and protects project data consistency.

### Session Protection

Automatic logout after:

```text
15 minutes of inactivity
```

---

# 🚀 Technology Stack

| Category            | Technology          |
| ------------------- | ------------------- |
| Framework           | SPFx 1.20           |
| Frontend            | React 17            |
| Language            | TypeScript 4.7      |
| API Layer           | Microsoft Graph SDK |
| Document Generation | docx                |
| Platform            | SharePoint Online   |
| Authentication      | Microsoft 365       |

---

# 👥 Maintainer

**ScriptGuru Digital Solutions**

Built for Digicom.

All application data remains within the organization's Microsoft 365 tenant and is protected by:

* SharePoint Permissions
* Microsoft 365 Security Controls
* Version History
* Recycle Bin Recovery
* Tenant Governance Policies


*Build Commands
*Development
*cd D:\Projects\Digicom-SPFx\digicom-spfx

nvm use 18.20.8

$env:UV_THREADPOOL_SIZE=64
$env:NODE_OPTIONS="--max-old-space-size=8192"
gulp serve --nobrowser --nolint

Workbench URL
https://scriptguru.sharepoint.com/_layouts/15/workbench.aspx?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/manifests.js

Production Build
$env:NODE_OPTIONS="--max-old-space-size=8192"
gulp bundle --ship
gulp package-solution --ship

Output:
sharepoint/solution/digicom-sow-tool.sppkg

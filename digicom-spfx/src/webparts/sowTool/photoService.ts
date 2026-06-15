import { MSGraphClientV3 } from "@microsoft/sp-http";

const CHUNK_SIZE = 3 * 1024 * 1024; // 3MB chunks

// Ensure the project's subfolder exists (creates it if missing, does nothing if it exists)
export async function ensureProjectFolder(
  graphClient: MSGraphClientV3,
  driveId: string,
  folderName: string,
): Promise<void> {
  try {
    await graphClient
      .api(`/drives/${driveId}/root:/${encodeURIComponent(folderName)}`)
      .get();
    // Folder already exists — nothing to do
  } catch {
    // Folder doesn't exist — create it
    await graphClient.api(`/drives/${driveId}/root/children`).post({
      name: folderName,
      folder: {},
      "@microsoft.graph.conflictBehavior": "fail",
    });
  }
}

async function uploadLargeFile(
  graphClient: MSGraphClientV3,
  driveId: string,
  folderName: string,
  file: File,
): Promise<void> {
  // 1. Create upload session
  const sessionResponse = await graphClient
    .api(
      `/drives/${driveId}/root:/${encodeURIComponent(folderName)}/${encodeURIComponent(file.name)}:/createUploadSession`,
    )
    .post({
      item: {
        "@microsoft.graph.conflictBehavior": "rename",
      },
    });

  const uploadUrl: string = sessionResponse.uploadUrl;
  const fileSize = file.size;
  let start = 0;

  // 2. Upload in chunks
  while (start < fileSize) {
    const end = Math.min(start + CHUNK_SIZE, fileSize);
    const chunk = file.slice(start, end);

    const response = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Range": `bytes ${start}-${end - 1}/${fileSize}`,
      },
      body: chunk,
    });

    if (!response.ok) {
      throw new Error(
        `Upload failed at chunk ${start}-${end}: ${response.statusText}`,
      );
    }

    start = end;
  }
}

// Upload one or more photos into the project's folder
export async function uploadProjectPhotos(
  graphClient: MSGraphClientV3,
  driveId: string,
  folderName: string,
  files: FileList,
): Promise<void> {
  await ensureProjectFolder(graphClient, driveId, folderName);

  for (const file of Array.from(files)) {
    if (file.size > 4 * 1024 * 1024) {
      // Large file — use chunked upload session
      await uploadLargeFile(graphClient, driveId, folderName, file);
    } else {
      // Small file — simple PUT
      const blob = new Blob([file], {
        type: file.type || "application/octet-stream",
      });
      await graphClient
        .api(
          `/drives/${driveId}/root:/${encodeURIComponent(folderName)}/${encodeURIComponent(file.name)}:/content`,
        )
        .header("Content-Type", file.type || "application/octet-stream")
        .put(blob);
    }
  }
}

// List all photos currently in the project's folder
export async function getProjectPhotos(
  graphClient: MSGraphClientV3,
  driveId: string,
  folderName: string,
): Promise<any[]> {
  try {
    const result = await graphClient
      .api(
        `/drives/${driveId}/root:/${encodeURIComponent(folderName)}:/children`,
      )
      .get();
    return result.value.filter((item: any) => item.file); // only files, not sub-folders
  } catch {
    return []; // folder doesn't exist yet (no photos uploaded)
  }
}

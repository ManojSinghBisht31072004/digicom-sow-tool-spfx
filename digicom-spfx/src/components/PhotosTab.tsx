import * as React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
// import { Client } from "@microsoft/microsoft-graph-client";
// Corrected import path to map directly to your local SPFx service directory location
import {
  uploadProjectPhotos,
  getProjectPhotos,
} from "../webparts/sowTool/photoService";

import { MSGraphClientV3 } from "@microsoft/sp-http";

interface PhotosTabProps {
  graphClient: MSGraphClientV3; // ✅ correct type
  siteId: string;
  photosDriveId: string;
  projectNumber: string;
  projectName: string;
}

// interface PhotosTabProps {
//   graphClient: Client;
//   siteId: string;
//   photosDriveId: string;
//   projectNumber: string;
//   projectName: string;
// }

interface IGraphPhoto {
  id: string;
  name: string;
  webUrl: string;
  "@microsoft.graph.downloadUrl": string;
}

// Extracted styles to avoid inline object rules per linting constraints
const styles: Record<string, React.CSSProperties> = {
  hiddenInput: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: "0",
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    border: "0",
  },
  photoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, 120px)",
    gap: "8px",
    marginTop: "12px",
  },
  thumbnail: {
    width: "120px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "6px",
  },
};

const PhotosTab: React.FC<PhotosTabProps> = ({
  graphClient,
  photosDriveId,
  projectName,
}) => {
  const [photos, setPhotos] = useState<IGraphPhoto[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderName = projectName;

  const loadPhotos = useCallback(async (): Promise<void> => {
    if (!photosDriveId || !graphClient || !folderName) {
      setPhotos([]);
      return;
    }

    setLoading(true);
    try {
      const result = await getProjectPhotos(
        graphClient,
        photosDriveId,
        folderName,
      );
      setPhotos(result);
    } catch (error) {
      console.error("Failed to load photos:", error);
      setPhotos([]);
    } finally {
      setLoading(false);
    }
  }, [graphClient, photosDriveId, folderName]);

  useEffect(() => {
    void loadPhotos();
  }, [loadPhotos]);

  const handleFileSelect = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ): Promise<void> => {
    if (!e.target.files || e.target.files.length === 0) return;
    if (!photosDriveId) return alert("Photos Drive ID is not configured!");

    setLoading(true);
    try {
      await uploadProjectPhotos(
        graphClient,
        photosDriveId,
        folderName,
        e.target.files,
      );
      if (fileInputRef.current) fileInputRef.current.value = "";
      await loadPhotos();
    } catch (error) {
      console.error("Failed to upload photos:", error);
      alert("Error uploading photos. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const triggerFileSelector = (): void => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div>
      <div>
        {/* Added explicit semantic text label linked to the element for accessibility validation */}
        <label htmlFor="photo-file-uploader">Select files to upload:</label>
        <input
          id="photo-file-uploader"
          type="file"
          accept="image/*"
          multiple
          title="Upload Project Photos Input Selector"
          placeholder="Choose project images"
          ref={fileInputRef}
          onChange={handleFileSelect}
          disabled={loading}
          style={styles.hiddenInput}
        />

        <button type="button" onClick={triggerFileSelector} disabled={loading}>
          {loading ? "Processing..." : "Select & Upload Photos"}
        </button>
      </div>

      {loading && <p>Processing gallery assets...</p>}

      <div style={styles.photoGrid}>
        {photos.map((photo) => (
          <a
            key={photo.id}
            href={photo.webUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={photo["@microsoft.graph.downloadUrl"]}
              alt={photo.name}
              style={styles.thumbnail}
            />
          </a>
        ))}
      </div>
      {!loading && photos.length === 0 && <p>No photos yet.</p>}
    </div>
  );
};

export default PhotosTab;

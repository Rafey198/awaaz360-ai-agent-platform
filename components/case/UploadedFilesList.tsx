"use client";

import Image from "next/image";
import { X, FileText, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";

interface UploadedFilesListProps {
  files: UploadedDocument[];
  onRemove: (id: string) => void;
}

export function UploadedFilesList({ files, onRemove }: UploadedFilesListProps) {
  if (files.length === 0) {
    return (
      <p className="text-xs text-slate-500">No files uploaded yet.</p>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {files.map((file) => {
        const isImage = file.mimeType?.startsWith("image/") || file.previewUrl;
        return (
          <div
            key={file.id}
            className="flex gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-3"
          >
            {file.previewUrl ? (
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-slate-700">
                <Image
                  src={file.previewUrl}
                  alt={file.filename}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-800">
                {isImage ? (
                  <ImageIcon className="h-5 w-5 text-slate-500" />
                ) : (
                  <FileText className="h-5 w-5 text-slate-500" />
                )}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-200 truncate">{file.filename}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                <Badge variant="muted" className="text-[10px]">
                  {file.mimeType?.split("/")[1] || "file"}
                </Badge>
                {file.size && (
                  <Badge variant="muted" className="text-[10px]">
                    {(file.size / 1024).toFixed(1)} KB
                  </Badge>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemove(file.id)}
              className="text-slate-500 hover:text-red-400 shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"

export default function FileUploader({ onFileUpload }) {
  const [fileName, setFileName] = useState("")

  const onDrop = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0]
      if (file && file.name.endsWith(".csv")) {
        setFileName(file.name)
        onFileUpload(file)
      } else {
        alert("Please upload a CSV file")
      }
    },
    [onFileUpload],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ".csv",
    multiple: false,
  })

  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer"
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the CSV file here ...</p>
      ) : (
        <p>Drag and drop a CSV file here, or click to select a file</p>
      )}
      {fileName && <p className="mt-2">Selected file: {fileName}</p>}
    </div>
  )
}


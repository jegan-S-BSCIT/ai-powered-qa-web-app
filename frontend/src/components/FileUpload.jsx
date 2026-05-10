import React from 'react';

const FileUpload = ({ onFileSelect }) => {
  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    onFileSelect(files);
  };

  const handleChange = (e) => {
    const files = Array.from(e.target.files);
    onFileSelect(files);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="border-2 border-dashed border-dark-border rounded-lg p-8 text-center cursor-pointer hover:border-accent-blue transition-colors"
    >
      <p className="mb-4">Drag and drop files or click to select</p>
      <input
        type="file"
        multiple
        onChange={handleChange}
        className="hidden"
        id="file-input"
      />
      <label htmlFor="file-input" className="cursor-pointer text-accent-blue">
        Click to browse
      </label>
    </div>
  );
};

export default FileUpload;
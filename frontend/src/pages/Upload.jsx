import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FileUpload from '../components/FileUpload';
import Button from '../components/Button';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';

const Upload = () => {
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = (selectedFiles) => {
    setFiles(selectedFiles);
  };

  const handleUpload = async () => {
    setIsUploading(true);
    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsUploading(false);
    setFiles([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 max-w-4xl mx-auto"
    >
      <h1 className="text-3xl font-bold mb-8">Upload Files</h1>

      <Card className="mb-8">
        <FileUpload onFileSelect={handleFileSelect} />
      </Card>

      {files.length > 0 && (
        <Card className="mb-8">
          <h2 className="text-xl font-bold mb-4">Selected Files ({files.length})</h2>
          <div className="space-y-2 mb-6">
            {files.map((file, idx) => (
              <p key={idx} className="text-dark-muted">
                {file.name} ({Math.round(file.size / 1024)} KB)
              </p>
            ))}
          </div>
          <Button
            onClick={handleUpload}
            disabled={isUploading}
            className="w-full"
          >
            {isUploading ? (
              <>
                <LoadingSpinner size="sm" className="inline mr-2" /> Uploading...
              </>
            ) : (
              'Upload Files'
            )}
          </Button>
        </Card>
      )}
    </motion.div>
  );
};

export default Upload;
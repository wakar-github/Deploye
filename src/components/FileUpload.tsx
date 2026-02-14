import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function FileUpload() {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState("");

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: any[]) => {
    setErrorMessage("");
    
    if (fileRejections.length > 0) {
      setStatus('error');
      const error = fileRejections[0].errors[0];
      if (error.code === "file-too-large") {
        setErrorMessage("File is too large. Max size is 50MB.");
      } else if (error.code === "file-invalid-type") {
        setErrorMessage("Invalid file type. Please upload a .zip or .html file.");
      } else {
        setErrorMessage(error.message);
      }
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    if (acceptedFiles.length === 0) return;

    setStatus('uploading');

    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
    }, 3000);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'text/html': ['.html'],
      'application/zip': ['.zip'],
      'application/x-zip-compressed': ['.zip']
    },
    maxSize: 50 * 1024 * 1024,
    multiple: false
  });

  return (
    <div 
      {...getRootProps()} 
      className={`
        mt-10 mx-auto max-w-2xl cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200
        flex flex-col items-center justify-center p-12 min-h-[300px]
        ${isDragActive 
          ? "border-primary bg-primary/5 scale-[1.02]" 
          : status === 'error' 
            ? "border-destructive bg-destructive/5" 
            : "border-border bg-card/50 hover:bg-card hover:border-muted-foreground"
        }
      `}
    >
      <input {...getInputProps()} />

      {status === 'error' && (
        <div className="flex flex-col items-center animate-in fade-in zoom-in">
          <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          <h2 className="text-xl font-semibold mb-2 text-destructive">Upload Failed</h2>
          <p className="text-sm text-muted-foreground text-center">{errorMessage}</p>
        </div>
      )}

      {status === 'uploading' && (
        <div className="flex flex-col items-center animate-in fade-in zoom-in">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
          <h2 className="text-xl font-semibold mb-2">Uploading files...</h2>
          <p className="text-sm text-muted-foreground">Setting up your deployment.</p>
        </div>
      )}

      {status === 'success' && (
        <div className="flex flex-col items-center animate-in fade-in zoom-in">
          <div className="rounded-full bg-green-500/10 p-4 mb-4">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-green-500">Upload Success!</h2>
          <p className="text-sm text-muted-foreground">Your website is live.</p>
        </div>
      )}

      {status === 'idle' && (
        <>
          <div className="rounded-full bg-primary/10 p-4 mb-4">
            <UploadCloud className={`w-8 h-8 ${isDragActive ? "text-primary animate-bounce" : "text-muted-foreground"}`} />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-center">
            {isDragActive ? "Drop it here" : "Drag & drop your website folder"}
          </h2>
          <p className="text-sm text-muted-foreground text-center">
            Only .zip or .html files (Max 50MB)
          </p>
        </>
      )}
    </div>
  );
}
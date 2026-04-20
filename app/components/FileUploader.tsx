import {useState, useCallback} from 'react'
import {useDropzone} from 'react-dropzone'
import { formatSize } from '../lib/utils'

interface FileUploaderProps {
    onFileSelect?: (file: File | null) => void;
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0] || null;

        onFileSelect?.(file);
    }, [onFileSelect]);

    const maxFileSize = 20 * 1024 * 1024; // 20MB in bytes

    const {getRootProps, getInputProps, isDragActive, acceptedFiles} = useDropzone({
        onDrop,
        multiple: false,
        accept: { 'application/pdf': ['.pdf']},
        maxSize: maxFileSize,
    })

    const file = acceptedFiles[0] || null;



    return (
        <div className={`w-full uplader-drag-area ${isDragActive ? 'drag-active' : ''}`} {...getRootProps()}>
            <input {...getInputProps()} />

            <div className="space-y-4 cursor-pointer">
                {file ? (
                    <div className="uploader-selected-file" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center space-x-3 flex-1">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                                <span className="text-lg">📄</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-xs">
                                    {file.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {formatSize(file.size)}
                                </p>
                            </div>
                        </div>
                        <button 
                            className="p-2 cursor-pointer text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors" 
                            onClick={(e) => {
                                e.stopPropagation()
                                onFileSelect?.(null)
                            }}
                            title="Remove file"
                        >
                            ✕
                        </button>
                    </div>
                ): (
                    <div className="py-8">
                        <div className="mx-auto w-16 h-16 flex items-center justify-center mb-3 text-3xl animate-bounce">
                            📤
                        </div>
                        <p className="text-lg text-gray-900 dark:text-white font-semibold">
                            {isDragActive ? 'Drop your PDF here' : 'Drop your resume here'}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {isDragActive ? 'Release to upload' : `Click to browse or drag and drop (max ${formatSize(maxFileSize)})`}
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
export default FileUploader

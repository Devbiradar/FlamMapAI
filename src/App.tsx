import React, { useState } from 'react';
import CameraFeed from './components/CameraFeed';
import ResultsViewer from './components/ResultsViewer';
import Controls from './components/Controls';
import useCamera from './hooks/useCamera';
import { processFrame as captureFrame } from './utils/frameProcessor';
import './styles/main.css';

const App: React.FC = () => {
    const { videoRef, startCamera, stopCamera } = useCamera();
    const [results, setResults] = useState<any>(null);

    const handleStart = async () => {
        await startCamera();
    };

    const handleStop = () => {
        stopCamera();
        setResults(null);
    };

    const handleProcess = () => {
        const video = videoRef.current;
        if (!video) return;

        const waitForVideoReady = (videoEl: HTMLVideoElement, timeout = 2000) => {
            return new Promise<void>((resolve, reject) => {
                if (videoEl.videoWidth > 0 && videoEl.videoHeight > 0) return resolve();
                const start = Date.now();
                const check = () => {
                    if (videoEl.videoWidth > 0 && videoEl.videoHeight > 0) return resolve();
                    if (Date.now() - start > timeout) return reject(new Error('Video not ready'));
                    requestAnimationFrame(check);
                };
                check();
            });
        };

        (async () => {
            try {
                await waitForVideoReady(video, 2000);
                const imageData = captureFrame(video);
                // Simple example: report dimensions and first pixel RGBA
                const firstPixel = Array.from(imageData.data.slice(0, 4));
                setResults({ width: imageData.width, height: imageData.height, firstPixel });
            } catch (err) {
                console.error('Error processing frame:', err);
                // Avoid TypeScript `as` cast here to prevent parser issues in some environments.
                setResults({ error: String(err) || 'Unknown error' });
            }
        })();
    };

    return (
        <div className="app-container">
            <h1>Flamapp.AI</h1>
            <Controls onStart={handleStart} onStop={handleStop} onProcess={handleProcess} />
            <CameraFeed videoRef={videoRef} />
            <ResultsViewer results={results} />
        </div>
    );
};

export default App;
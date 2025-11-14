import { useCallback, useEffect, useRef, useState } from 'react';

const useCamera = () => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isCameraActive, setIsCameraActive] = useState<boolean>(false);

    const startCamera = useCallback(async (): Promise<MediaStream | null> => {
        if (!videoRef.current) return null;

        try {
            // If a stream is already attached and has live tracks, reuse it.
            const current: any = videoRef.current.srcObject;
            if (current) {
                const tracks = current.getTracks();
                if (tracks && tracks.some((t: any) => t.readyState === 'live')) {
                    setIsCameraActive(true);
                    return current;
                }
            }

            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            // Attach stream and play; play() can reject if interrupted — catch and warn.
            videoRef.current.srcObject = stream;
            try {
                // Await play to ensure the video element begins rendering. Ignore AbortError.
                await videoRef.current.play();
            } catch (err) {
                // Ignore AbortError caused by rapid srcObject changes; log others.
                try {
                    if (String(err).includes('AbortError')) {
                        console.warn('Video play was interrupted by a new load request.');
                    } else {
                        console.warn('Video play failed:', err);
                    }
                } catch (e) {
                    console.warn('Video play failed (unknown error):', err);
                }
            }

            setIsCameraActive(true);
            return stream;
        } catch (error) {
            console.error('Error accessing the camera: ', error);
            setIsCameraActive(false);
            return null;
        }
    }, []);

    const stopCamera = useCallback(() => {
        if (videoRef.current && videoRef.current.srcObject) {
            try {
                const stream: any = videoRef.current.srcObject;
                const tracks = stream.getTracks();
                tracks.forEach((track: any) => {
                    try { track.stop(); } catch (_) { /* ignore */ }
                });
            } catch (e) {
                // ignore
            } finally {
                try {
                    videoRef.current.srcObject = null;
                } catch (_) { /* ignore */ }
                setIsCameraActive(false);
            }
        }
    }, []);

    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, [stopCamera]);

    return { videoRef, isCameraActive, startCamera, stopCamera };
};

export default useCamera;
// Simple type aliases to keep TS happy; OpenCV types are provided at runtime by the injected script.
type Mat = any;
type Size = any;
declare const cv: any;

export const loadOpenCV = (): Promise<void> => {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://docs.opencv.org/4.x/opencv.js';
        script.async = true;
        script.onload = () => {
            if (typeof cv !== 'undefined') {
                resolve();
            } else {
                reject(new Error('OpenCV failed to load'));
            }
        };
        script.onerror = () => reject(new Error('Failed to load OpenCV script'));
        document.body.appendChild(script);
    });
};

export const processFrame = (src: Mat): Mat => {
    const dst: Mat = new cv.Mat();
    cv.cvtColor(src, dst, cv.COLOR_RGBA2GRAY);
    cv.GaussianBlur(dst, dst, new cv.Size(5, 5), 0);
    return dst;
};
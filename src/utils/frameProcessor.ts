export function processFrame(frame: HTMLVideoElement): ImageData {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context) {
        throw new Error('Failed to get canvas context');
    }

    canvas.width = frame.videoWidth;
    canvas.height = frame.videoHeight;
    context.drawImage(frame, 0, 0);

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    // Apply any processing to imageData here (e.g., filters, transformations)

    return imageData;
}

export function applyFilter(imageData: ImageData, filterType: string): ImageData {
    // Example filter application logic
    switch (filterType) {
        case 'grayscale':
            for (let i = 0; i < imageData.data.length; i += 4) {
                const avg = (imageData.data[i] + imageData.data[i + 1] + imageData.data[i + 2]) / 3;
                imageData.data[i] = avg;     // Red
                imageData.data[i + 1] = avg; // Green
                imageData.data[i + 2] = avg; // Blue
            }
            break;
        // Add more filters as needed
        default:
            break;
    }
    return imageData;
}
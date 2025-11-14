export interface CameraFeedProps {
    width: number;
    height: number;
}

export interface FrameProcessor {
    processFrame: (frame: HTMLVideoElement) => Promise<ImageData>;
}

export interface ApiResponse<T> {
    data: T;
    message: string;
    success: boolean;
}

export interface Result {
    id: string;
    description: string;
    confidence: number;
}
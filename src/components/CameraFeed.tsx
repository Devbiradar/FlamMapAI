import React from 'react';

// CameraFeed no longer owns camera lifecycle. It simply renders the provided videoRef.
const CameraFeed: React.FC<{ videoRef?: React.RefObject<HTMLVideoElement> }> = ({ videoRef }) => {
    return (
        <div>
            <video ref={videoRef} autoPlay playsInline />
        </div>
    );
};

export default CameraFeed;
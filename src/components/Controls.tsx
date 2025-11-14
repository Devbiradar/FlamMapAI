import React from 'react';

// Make control callbacks optional. When not provided, they are no-ops.
const Controls: React.FC<{ onStart?: () => void; onStop?: () => void; onProcess?: () => void; }> = ({ onStart = () => {}, onStop = () => {}, onProcess = () => {} }) => {
    return (
        <div className="controls">
            <button onClick={onStart}>Start Camera</button>
            <button onClick={onStop}>Stop Camera</button>
            <button onClick={onProcess}>Process Frame</button>
        </div>
    );
};

export default Controls;
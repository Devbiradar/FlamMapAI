import React from 'react';

// Allow results to be optional so component can be rendered before any processing.
const ResultsViewer: React.FC<{ results?: any }> = ({ results }) => {
    return (
        <div className="results-viewer">
            <h2>Processing Results</h2>
            {results ? (
                <div>
                    {/* Display results here, customize as needed */}
                    <pre>{JSON.stringify(results, null, 2)}</pre>
                </div>
            ) : (
                <p>No results to display.</p>
            )}
        </div>
    );
};

export default ResultsViewer;
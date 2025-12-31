import React from 'react';

interface SnapGuidesProps {
    guides: { x: boolean; y: boolean };
}

export const SnapGuides: React.FC<SnapGuidesProps> = ({ guides }) => {
    return (
        <>
            {guides.x && (
                <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#E32E2B] opacity-70 z-[60] shadow-[0_0_10px_#E32E2B]" />
            )}
            {guides.y && (
                <div className="absolute left-0 right-0 top-1/2 h-px bg-[#E32E2B] opacity-70 z-[60] shadow-[0_0_10px_#E32E2B]" />
            )}
        </>
    );
};

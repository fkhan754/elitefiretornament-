
import React from 'react';

interface MediaModalProps {
    imageUrl: string;
    onClose: () => void;
}

const MediaModal: React.FC<MediaModalProps> = ({ imageUrl, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="relative max-w-4xl max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={onClose}
                    className="absolute -top-10 -right-2 md:-right-10 bg-primary text-white rounded-full w-9 h-9 flex items-center justify-center cursor-pointer text-xl"
                >
                    <i className="fas fa-times"></i>
                </button>
                <img src={imageUrl} alt="Enlarged view" className="rounded-lg shadow-2xl max-h-[90vh]" />
            </div>
        </div>
    );
};

export default MediaModal;

import React from 'react';

const ImageZoomModal = ({ image, onClose }) => {
    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50"
            onClick={onClose}
        >
            <div
                className="relative max-w-3xl max-h-[90vh] w-full bg-white rounded-lg shadow-lg p-4 overflow-auto"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image itself
            >
                <img
                    src={image}
                    alt="Zoomed"
                    className="w-full h-auto max-h-[80vh] object-contain rounded-md" // Makes image fit within container
                />
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-black text-2xl font-bold"
                >
                    &times;
                </button>
            </div>
        </div>
    );
};

export default ImageZoomModal;

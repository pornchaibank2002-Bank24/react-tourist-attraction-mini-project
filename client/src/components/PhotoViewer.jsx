import { useEffect, useState } from "react";

export default function PhotoViewer({ photos, initialPhotoIndex, title, onClose }) {
  const [photoIndex, setPhotoIndex] = useState(initialPhotoIndex);
  const photoUrl = photos[photoIndex];
  const hasManyPhotos = photos.length > 1;

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        setPhotoIndex((currentIndex) => (currentIndex + 1) % photos.length);
      }

      if (event.key === "ArrowLeft") {
        setPhotoIndex((currentIndex) =>
          currentIndex === 0 ? photos.length - 1 : currentIndex - 1,
        );
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, photos.length]);

  function showPreviousPhoto() {
    setPhotoIndex((currentIndex) =>
      currentIndex === 0 ? photos.length - 1 : currentIndex - 1,
    );
  }

  function showNextPhoto() {
    setPhotoIndex((currentIndex) => (currentIndex + 1) % photos.length);
  }

  function keepViewerOpen(event) {
    event.stopPropagation();
  }

  return (
    <div
      className="photo-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`รูปของ ${title}`}
      onClick={onClose}
    >
      <div className="photo-viewer__frame" onClick={keepViewerOpen}>
        <img
          className="photo-viewer__photo"
          src={photoUrl}
          alt={`${title} รูปที่ ${photoIndex + 1}`}
        />
        <div className="photo-viewer__toolbar">
          {hasManyPhotos ? (
            <button className="photo-viewer__nav" type="button" onClick={showPreviousPhoto}>
              รูปก่อนหน้า
            </button>
          ) : null}
          {hasManyPhotos ? (
            <p className="photo-viewer__count">
              {photoIndex + 1} / {photos.length}
            </p>
          ) : null}
          {hasManyPhotos ? (
            <button className="photo-viewer__nav" type="button" onClick={showNextPhoto}>
              รูปถัดไป
            </button>
          ) : null}
          <button className="photo-viewer__close" type="button" onClick={onClose}>
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
}

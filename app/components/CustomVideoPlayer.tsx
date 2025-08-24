import React from 'react';

interface CustomVideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
}


const CustomVideoPlayer: React.FC<CustomVideoPlayerProps> = ({ src, poster, className }) => {
  // Use ref to auto-size the container to the video aspect ratio
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [aspectRatio, setAspectRatio] = React.useState<number | null>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleLoadedMetadata = () => {
      if (video.videoWidth && video.videoHeight) {
        setAspectRatio(video.videoWidth / video.videoHeight);
      }
    };
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    return () => video.removeEventListener('loadedmetadata', handleLoadedMetadata);
  }, [src]);

  return (
    <div
      style={{ width: '100%', background: '#000' }}
      className={className || 'w-full rounded-lg overflow-hidden'}
    >
      <video
        ref={videoRef}
        controls
        src={src}
        poster={poster}
        style={{
          width: '100%',
          height: 'auto',
          maxHeight: '500px',
          objectFit: 'contain',
          background: '#000',
          display: 'block',
          margin: '0 auto',
        }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default CustomVideoPlayer;

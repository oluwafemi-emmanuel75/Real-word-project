export const captureCameraPhoto = async () => {
  if (!navigator?.mediaDevices?.getUserMedia) {
    throw new Error('Camera access is not available in this browser.');
  }

  const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
  const video = document.createElement('video');
  video.srcObject = stream;
  video.muted = true;
  video.playsInline = true;

  await new Promise((resolve, reject) => {
    const handleLoadedMeta = () => {
      cleanup();
      resolve();
    };

    const handleError = (event) => {
      cleanup();
      reject(new Error('Unable to initialize the camera.'));
    };

    const cleanup = () => {
      video.removeEventListener('loadedmetadata', handleLoadedMeta);
      video.removeEventListener('error', handleError);
    };

    video.addEventListener('loadedmetadata', handleLoadedMeta);
    video.addEventListener('error', handleError);
    video.play().catch((error) => {
      cleanup();
      reject(error);
    });
  });

  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  const context = canvas.getContext('2d');

  if (!context) {
    stream.getTracks().forEach((track) => track.stop());
    throw new Error('Unable to access canvas drawing context.');
  }

  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  stream.getTracks().forEach((track) => track.stop());

  return canvas.toDataURL('image/png');
};

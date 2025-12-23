import { useState } from "react";
import Cropper from "react-easy-crop";

const ImageCrop = ({
  yourImage,
  setCroppedArea,
  setCroppedAreaPixels,
  setStep,
}) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    const timer = setTimeout(() => {
      setCroppedArea(croppedArea);
      setCroppedAreaPixels(croppedAreaPixels);
      setStep("done");
    }, 5000);
    return () => timer;
  };
  return (
    <div>
      <Cropper
        image={yourImage}
        crop={crop}
        zoom={zoom}
        aspect={4 / 3}
        onCropChange={setCrop}
        onCropComplete={onCropComplete}
        onZoomChange={setZoom}
      ></Cropper>
    </div>
  );
};

export default ImageCrop;

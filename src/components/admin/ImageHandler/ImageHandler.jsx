import React, { useEffect, useState } from "react";
import ImageUpload from "./ImageUpload";
import ImageCrop from "./ImageCrop";

const ImageHandler = ({ setValue, setCroppedAreaPixelsParent }) => {
  const [url, setUrl] = useState("");
  const [step, setStep] = useState("upload");
  const [croppedArea, setCroppedArea] = useState();
  const [croppedAreaPixels, setCroppedAreaPixels] = useState();
  useEffect(() => {
    setValue(url);
    setCroppedAreaPixelsParent(croppedAreaPixels);
  }, [url, croppedAreaPixels]);
  return (
    <div className=" flex items-center justify-center bg-gray-100 text-gray-900 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Profile Image Setup
          </h1>
          <p className="text-sm  mt-1">Upload, crop and preview your image</p>
        </div>

        {/* Upload */}
        {(step === "upload" || step === "done") && (
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-400 transition">
            <ImageUpload setData={setUrl} setStep={setStep} />
          </div>
        )}

        {/* Crop */}
        {step === "crop" && (
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <ImageCrop
              yourImage={url}
              setCroppedArea={setCroppedArea}
              setCroppedAreaPixels={setCroppedAreaPixels}
              setStep={setStep}
            />
          </div>
        )}

        {/* Done */}
        {step === "done" && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 space-y-4">
            <h2 className="text-lg font-semibold text-green-700">
              ✅ Cropping Done!
            </h2>

            <div className="text-xs bg-white rounded-lg p-3 border border-gray-200 text-gray-600 overflow-x-auto">
              {JSON.stringify(croppedAreaPixels, null, 2)}
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Preview</p>
              <img
                src={url}
                alt="preview"
                className="w-48 h-48 object-cover rounded-xl border shadow-sm"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageHandler;

import React, { useEffect, useRef, useState } from "react";
import "./ARHelper.css";

function ARHelper({ location }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    startCamera();

    // cleanup on unmount
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      setLoading(true);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("Camera access denied ❌");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
  };

  return (
    <div className="ar-container">

      {/* 📷 CAMERA FEED */}
      <video ref={videoRef} autoPlay playsInline className="camera" />

      {/* LOADING */}
      {loading && (
        <div className="loading">
          📡 Starting AR Camera...
        </div>
      )}

      {/* 🧠 AR OVERLAY */}
      <div className="overlay">

        <h2>🚑 Emergency AR Assistant</h2>

        <div className="card">
          <div className="step">🩺 Check breathing</div>
          <div className="step">💓 Check pulse</div>
          <div className="step">📞 Call ambulance (108)</div>
          <div className="step">🛑 Do NOT move injured person</div>
          <div className="step">🧯 Ensure safety around accident zone</div>
        </div>

        {location && (
          <div className="location">
            📍 Location: {location.lat.toFixed(3)}, {location.lon.toFixed(3)}
          </div>
        )}

        {/* CONTROL BUTTON */}
        <button className="stop-btn" onClick={stopCamera}>
          Stop Camera
        </button>

      </div>
    </div>
  );
}

export default ARHelper;
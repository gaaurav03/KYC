import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [voiceAssistant, setVoiceAssistant] = useState(false);
  const [language, setLanguage] = useState("english");
  const [selectedDoc, setSelectedDoc] = useState(null);

  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [uploadError, setUploadError] = useState("");

  // Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");

  // Smart Document Capture & Auto-Fill state
  const [ocrData, setOcrData] = useState(null);
  const [ocrConfirmStep, setOcrConfirmStep] = useState(false);
  const [ocrCorrection, setOcrCorrection] = useState({});

  // Face Auth state
  const [faceStep, setFaceStep] = useState("camera"); // camera | preview | uploading | verifying
  const [facePhoto, setFacePhoto] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Uploading and Verifying state
  const [uploading, setUploading] = useState(false);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // --- Improved Login Screen ---
  const LoginScreen = () => {
    // Password strength simulation
    const isStrongPassword = (pwd) => pwd.length >= 8 && /[A-Z]/.test(pwd) && /\d/.test(pwd);

    return (
      <div
        className="screen"
        style={{
          maxWidth: 400,
          margin: "auto",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #232526 0%, #414345 100%)",
        }}
      >
        <div
          style={{
            background: "#18191a",
            borderRadius: "1.5rem",
            boxShadow: "0 4px 32px #0008",
            padding: "2.5rem 2rem 2rem 2rem",
            width: "100%",
            maxWidth: 350,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #005fff 60%, #00c6ff 100%)",
              borderRadius: "50%",
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
              boxShadow: "0 2px 12px #005fff44",
            }}
          >
            <span
              style={{
                fontSize: 32,
                color: "#fff",
                fontWeight: "bold",
                letterSpacing: 2,
              }}
            >
              KYC
            </span>
          </div>
          <h2
            style={{
              color: "#fff",
              margin: 0,
              marginBottom: 8,
              fontWeight: 700,
              fontSize: "2rem",
              letterSpacing: 1,
            }}
          >
            Welcome Back
          </h2>
          <p style={{ color: "#b0b3b8", margin: 0, marginBottom: 24 }}>
            Login to <span style={{ color: "#00c6ff" }}>SecureKYC</span>
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!loginForm.username || !loginForm.password) {
                setLoginError("Please enter both username and password.");
              } else if (loginForm.password.length < 5) {
                setLoginError("Password must be at least 5 characters.");
              } else if (!isStrongPassword(loginForm.password)) {
                setLoginError(
                  "Password should be strong (min 8 chars, 1 uppercase, 1 number)."
                );
              } else {
                setIsLoggedIn(true);
                setCurrentScreen("welcome");
                setLoginError("");
              }
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
              width: "100%",
            }}
          >
            <label style={{ color: "#b0b3b8", fontWeight: 500 }}>
              Username
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, username: e.target.value })
                }
                autoComplete="username"
                required
                style={{
                  width: "100%",
                  padding: "0.7rem 1rem",
                  marginTop: 6,
                  borderRadius: "0.7rem",
                  border: "1px solid #333",
                  background: "#23272f",
                  color: "#fff",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "border 0.2s",
                }}
                placeholder="Enter your username"
              />
            </label>
            <label style={{ color: "#b0b3b8", fontWeight: 500 }}>
              Password
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
                autoComplete="current-password"
                style={{
                  width: "100%",
                  padding: "0.7rem 1rem",
                  marginTop: 6,
                  borderRadius: "0.7rem",
                  border: "1px solid #333",
                  background: "#23272f",
                  color: "#fff",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "border 0.2s",
                }}
                placeholder="Enter your password"
              />
              <div style={{ fontSize: "0.95em", marginTop: 4 }}>
                {loginForm.password.length > 0 && loginForm.password.length < 5 && (
                  <span style={{ color: "#ffb347" }}>
                    Password must be at least 5 characters.
                  </span>
                )}
                {loginForm.password.length >= 5 && !isStrongPassword(loginForm.password) && (
                  <span style={{ color: "#ffb347" }}>
                    Try a strong password (min 8 chars, 1 uppercase, 1 number).
                  </span>
                )}
                {isStrongPassword(loginForm.password) && (
                  <span style={{ color: "#6ee7b7" }}>Strong password!</span>
                )}
              </div>
            </label>
            {loginError && (
              <div
                className="error-message"
                style={{
                  color: "#ff6b6b",
                  background: "#2d1a1a",
                  borderRadius: "0.5rem",
                  padding: "0.5rem 1rem",
                  marginTop: "-0.5rem",
                  fontSize: "0.97rem",
                  textAlign: "center",
                }}
              >
                {loginError}
              </div>
            )}
            <button
              className="primary-btn"
              type="submit"
              style={{
                marginTop: 8,
                padding: "0.8rem 0",
                borderRadius: "0.8rem",
                background:
                  "linear-gradient(90deg, #005fff 60%, #00c6ff 100%)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "1.1rem",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 2px 8px #005fff33",
                letterSpacing: 1,
                transition: "background 0.2s",
              }}
            >
              Login
            </button>
          </form>
        </div>
        <div style={{ marginTop: 32, color: "#b0b3b8", fontSize: "0.95rem" }}>
          <span style={{ color: "#00c6ff" }}>SecureKYC</span> &copy; {new Date().getFullYear()}
        </div>
      </div>
    );
  };

  // --- Logout Button ---
  const LogoutButton = () =>
    isLoggedIn && (
      <button
        className="back-btn"
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 100,
          background: "#222",
        }}
        onClick={() => {
          setIsLoggedIn(false);
          setLoginForm({ username: "", password: "" });
          setCurrentScreen("welcome");
        }}
      >
        Logout
      </button>
    );

  // New: KYC Method Selection
  const KYCMethodScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "10%" }}></div>
      </div>
      <h2>Select KYC Method</h2>
      <div className="kyc-method-options">
        <button
          className="primary-btn"
          onClick={() => setCurrentScreen("digilocker")}
        >
          Digilocker-based KYC
        </button>
        <button
          className="primary-btn"
          onClick={() => setCurrentScreen("documents")}
        >
          Document-based KYC
        </button>
        <button
          className="primary-btn"
          onClick={() => setCurrentScreen("faceauth")}
        >
          Face Authentication
        </button>
        <button
          className="primary-btn"
          onClick={() => setCurrentScreen("integration")}
        >
          Integrate with Client App
        </button>
      </div>
      <button className="back-btn" onClick={() => setCurrentScreen("welcome")}>
        ← Back to Home
      </button>
    </div>
  );

  // Digilocker KYC with sign-in simulation
  const [digilockerStep, setDigilockerStep] = useState("start");
  const [digilockerUser, setDigilockerUser] = useState({ username: "", password: "" });
  const [digilockerError, setDigilockerError] = useState("");

  const handleDigiInput = (e) => {
    setDigilockerUser({ ...digilockerUser, [e.target.name]: e.target.value });
    setDigilockerError("");
  };

  const handleDigiSignIn = (e) => {
    e.preventDefault();
    // Simulate Digilocker sign-in (replace with real API in production)
    if (digilockerUser.username && digilockerUser.password) {
      setDigilockerStep("fetching");
      setTimeout(() => {
        setDigilockerStep("success");
        setCurrentScreen("success");
      }, 1500);
    } else {
      setDigilockerError("Please enter both username and password.");
    }
  };

  const DigilockerScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "30%" }}></div>
      </div>
      <h2>Digilocker-based KYC</h2>
      <p className="subtitle">
        Securely fetch your documents from Digilocker for instant KYC.
      </p>
      {digilockerStep === "start" && (
        <form className="digilocker-form" onSubmit={handleDigiSignIn}>
          <label>
            Digilocker Username
            <input
              type="text"
              name="username"
              value={digilockerUser.username}
              onChange={handleDigiInput}
              autoComplete="username"
              required
            />
          </label>
          <label>
            Digilocker Password
            <input
              type="password"
              name="password"
              value={digilockerUser.password}
              onChange={handleDigiInput}
              autoComplete="current-password"
              required
            />
          </label>
          {digilockerError && (
            <div className="error-message" style={{ color: "orange" }}>
              {digilockerError}
            </div>
          )}
          <button className="primary-btn" type="submit">
            Sign in to Digilocker
          </button>
        </form>
      )}
      {digilockerStep === "fetching" && (
        <div className="digilocker-fetching">
          <div className="loader"></div>
          <p>Fetching your documents securely...</p>
        </div>
      )}
      <button className="back-btn" onClick={() => setCurrentScreen("kycmethod")}>
        ← Back to KYC Methods
      </button>
    </div>
  );

  // Updated: Document KYC (with VoterID)
  const DocumentScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "33%" }}></div>
      </div>
      {voiceAssistant && (
        <div className="ai-assistant">
          <div className="ai-avatar"></div>
          <div className="ai-message">
            "कोई भी एक दस्तावेज़ चुनें। आधार कार्ड सबसे तेज़ है!"
          </div>
        </div>
      )}
      <h2>Select Document</h2>
      <p className="subtitle">Choose any government ID for verification</p>
      <div className="document-options">
        <div
          className="doc-option"
          onClick={() => {
            setSelectedDoc("Aadhaar Card");
            setCurrentScreen("upload");
          }}
        >
          <div className="doc-info">
            <div className="doc-icon aadhaar">A</div>
            <div className="doc-details">
              <span className="doc-name">Aadhaar Card</span>
              <span className="doc-speed">⚡ Fastest verification</span>
            </div>
          </div>
          <button className="doc-select-btn">Select</button>
        </div>
        <div
          className="doc-option"
          onClick={() => {
            setSelectedDoc("PAN Card");
            setCurrentScreen("upload");
          }}
        >
          <div className="doc-info">
            <div className="doc-icon pan">P</div>
            <div className="doc-details">
              <span className="doc-name">PAN Card</span>
              <span className="doc-speed">⭐ Most reliable</span>
            </div>
          </div>
          <button className="doc-select-btn">Select</button>
        </div>
        <div
          className="doc-option"
          onClick={() => {
            setSelectedDoc("Driving License");
            setCurrentScreen("upload");
          }}
        >
          <div className="doc-info">
            <div className="doc-icon dl">DL</div>
            <div className="doc-details">
              <span className="doc-name">Driving License</span>
              <span className="doc-speed">✓ Good option</span>
            </div>
          </div>
          <button className="doc-select-btn">Select</button>
        </div>
        <div
          className="doc-option"
          onClick={() => {
            setSelectedDoc("Voter ID");
            setCurrentScreen("upload");
          }}
        >
          <div className="doc-info">
            <div className="doc-icon voter">V</div>
            <div className="doc-details">
              <span className="doc-name">Voter ID</span>
              <span className="doc-speed">✓ Supported</span>
            </div>
          </div>
          <button className="doc-select-btn">Select</button>
        </div>
      </div>
      <button className="back-btn" onClick={() => setCurrentScreen("kycmethod")}>
        ← Back to KYC Methods
      </button>
    </div>
  );

  // New: Face Authentication with camera
  useEffect(() => {
    if (currentScreen === "faceauth" && faceStep === "camera") {
      // Start camera
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ video: true })
          .then((stream) => {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
            }
          })
          .catch(() => {
            setUploadError("Unable to access camera.");
          });
      }
    }
    // Cleanup camera on exit
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
    // eslint-disable-next-line
  }, [currentScreen, faceStep]);

  const handleFaceCapture = () => {
    // Draw video frame to canvas and get image
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/png");
      setFacePhoto(dataUrl);
      setFaceStep("preview");
    }
  };

  const handleFaceRetake = () => {
    setFacePhoto(null);
    setFaceStep("camera");
  };

  const handleFaceUpload = () => {
    setFaceStep("uploading");
    setTimeout(() => {
      setFaceStep("verifying");
      setTimeout(() => {
        setFaceStep("camera");
        setFacePhoto(null);
        setCurrentScreen("success");
      }, 1800); // Simulate verification
    }, 1200); // Simulate upload
  };

  const FaceAuthScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "50%" }}></div>
      </div>
      <h2>Face Authentication</h2>
      <p className="subtitle">
        Please allow camera access for liveness and facematch checks.
      </p>
      <div className="face-auth-area">
        {faceStep === "camera" && (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{
                width: "240px",
                height: "240px",
                borderRadius: "50%",
                objectFit: "cover",
                background: "#222",
              }}
            />
            <canvas ref={canvasRef} style={{ display: "none" }} />
            <div className="face-tips">
              <div>• Ensure good lighting</div>
              <div>• Face the camera directly</div>
              <div>• Blink or smile when prompted</div>
            </div>
            <button
              className="primary-btn"
              style={{ marginTop: 16 }}
              onClick={handleFaceCapture}
            >
              Capture Photo
            </button>
          </>
        )}
        {faceStep === "preview" && facePhoto && (
          <>
            <img
              src={facePhoto}
              alt="Face Preview"
              style={{
                width: "240px",
                height: "240px",
                borderRadius: "50%",
                objectFit: "cover",
                background: "#222",
              }}
            />
            <div className="face-tips">
              <div>Is your face clearly visible?</div>
            </div>
            <button
              className="primary-btn"
              style={{ marginTop: 16 }}
              onClick={handleFaceUpload}
            >
              Upload & Verify
            </button>
            <button
              className="back-btn"
              style={{ marginTop: 8 }}
              onClick={handleFaceRetake}
            >
              Retake Photo
            </button>
          </>
        )}
        {faceStep === "uploading" && (
          <div className="digilocker-fetching">
            <div className="loader"></div>
            <p>Uploading your face photo...</p>
          </div>
        )}
        {faceStep === "verifying" && (
          <div className="digilocker-fetching">
            <div className="loader"></div>
            <p>Verifying liveness and matching face with document...</p>
          </div>
        )}
      </div>
      <button
        className="back-btn"
        onClick={() => {
          setFaceStep("camera");
          setFacePhoto(null);
          setCurrentScreen("kycmethod");
        }}
        disabled={faceStep === "uploading" || faceStep === "verifying"}
      >
        ← Back to KYC Methods
      </button>
    </div>
  );

  // New: Integration Options
  const IntegrationScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "20%" }}></div>
      </div>
      <h2>Integrate with Client App</h2>
      <p className="subtitle">
        Use our SDK or web redirection to integrate KYC into your app.
      </p>
      <div className="integration-options">
        <div className="integration-item">
          <strong>SDK Integration</strong>
          <p>Embed our KYC SDK in your Android/iOS app for seamless onboarding.</p>
          <button className="primary-btn">Get SDK Docs</button>
        </div>
        <div className="integration-item">
          <strong>Web Redirection</strong>
          <p>Redirect users to our secure web KYC flow and get results via API.</p>
          <button className="primary-btn">Get Web Integration Guide</button>
        </div>
      </div>
      <button className="back-btn" onClick={() => setCurrentScreen("kycmethod")}>
        ← Back to KYC Methods
      </button>
    </div>
  );

  // Simulate AI edge detection and OCR extraction based on document type
  function simulateOcrExtraction(file) {
    return new Promise((resolve) => {
      setTimeout(() => {
        switch (selectedDoc) {
          case "Aadhaar Card":
            resolve({
              name: "Rahul Kumar",
              dob: "1995-08-15",
              address: "123, MG Road, Mumbai",
              aadhaar: "1234-5678-9012",
            });
            break;
          case "PAN Card":
            resolve({
              name: "Priya Sharma",
              dob: "1992-04-10",
              pan: "ABCDE1234F",
              fatherName: "Rajesh Sharma",
            });
            break;
          case "Driving License":
            resolve({
              name: "Amit Verma",
              dob: "1988-12-05",
              dlno: "MH14 20110012345",
              validity: "2028-12-05",
            });
            break;
          case "Voter ID":
            resolve({
              name: "Sunita Singh",
              dob: "1990-06-20",
              voterid: "XYZ1234567",
              address: "45, Nehru Nagar, Delhi",
            });
            break;
          default:
            resolve({
              name: "",
              dob: "",
              address: "",
            });
        }
      }, 1800);
    });
  }

  // Handler for user correcting OCR fields
  const handleOcrFieldChange = (e) => {
    setOcrCorrection({ ...ocrCorrection, [e.target.name]: e.target.value });
  };

  // Handler for confirming OCR data
  const handleOcrConfirm = () => {
    setOcrConfirmStep(false);
    setCurrentScreen("success");
  };

  // Dynamic OCR confirm screen based on document type
  const OcrConfirmScreen = () => {
    let fields = [];
    let hints = {};

    switch (selectedDoc) {
      case "Aadhaar Card":
        fields = [
          { label: "Name", name: "name", type: "text" },
          { label: "Date of Birth", name: "dob", type: "text" },
          { label: "Aadhaar Number", name: "aadhaar", type: "text" },
          { label: "Address", name: "address", type: "textarea" },
        ];
        hints = {
          name: "LLM: Is this your name spelled correctly?",
          aadhaar: "LLM: Is this your Aadhaar number?",
        };
        break;
      case "PAN Card":
        fields = [
          { label: "Name", name: "name", type: "text" },
          { label: "Father's Name", name: "fatherName", type: "text" },
          { label: "Date of Birth", name: "dob", type: "text" },
          { label: "PAN Number", name: "pan", type: "text" },
        ];
        hints = {
          name: "LLM: Is this your name as per PAN?",
          pan: "LLM: Is this your PAN number?",
        };
        break;
      case "Driving License":
        fields = [
          { label: "Name", name: "name", type: "text" },
          { label: "Date of Birth", name: "dob", type: "text" },
          { label: "DL Number", name: "dlno", type: "text" },
          { label: "Validity", name: "validity", type: "text" },
        ];
        hints = {
          dlno: "LLM: Is this your Driving License number?",
        };
        break;
      case "Voter ID":
        fields = [
          { label: "Name", name: "name", type: "text" },
          { label: "Date of Birth", name: "dob", type: "text" },
          { label: "Voter ID Number", name: "voterid", type: "text" },
          { label: "Address", name: "address", type: "textarea" },
        ];
        hints = {
          voterid: "LLM: Is this your Voter ID number?",
        };
        break;
      default:
        fields = [
          { label: "Name", name: "name", type: "text" },
          { label: "Date of Birth", name: "dob", type: "text" },
          { label: "Address", name: "address", type: "textarea" },
        ];
    }

    return (
      <div className="screen">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: "80%" }}></div>
        </div>
        <h2>Confirm Your Details</h2>
        <p className="subtitle">
          We’ve auto-filled your details using AI. Please confirm or correct if needed.
        </p>
        <form
          className="ocr-confirm-form"
          onSubmit={e => {
            e.preventDefault();
            handleOcrConfirm();
          }}
        >
          {fields.map((field) => (
            <label key={field.name} style={{ display: "block", marginBottom: "1rem" }}>
              {field.label}
              {field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  value={ocrCorrection[field.name] || ""}
                  onChange={handleOcrFieldChange}
                  required
                />
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  value={ocrCorrection[field.name] || ""}
                  onChange={handleOcrFieldChange}
                  required
                />
              )}
              <span className="ocr-hint">
                {ocrData &&
                  ocrData[field.name] !== undefined &&
                  ocrData[field.name] !== ocrCorrection[field.name] &&
                  hints[field.name]}
              </span>
            </label>
          ))}
          <button className="primary-btn" type="submit">
            Confirm & Continue
          </button>
        </form>
        <button className="back-btn" onClick={() => setOcrConfirmStep(false)}>
          ← Back
        </button>
      </div>
    );
  };

  const UploadScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "66%" }}></div>
      </div>
      {voiceAssistant && (
        <div className="ai-assistant">
          <div className="ai-avatar"></div>
          <div className="ai-message">
            "दस्तावेज़ को सीधा रखें और अच्छी रोशनी में फोटो लें!"
          </div>
        </div>
      )}
      <h2>Capture Document</h2>
      <p className="subtitle">
        {selectedDoc
          ? `Upload or capture your ${selectedDoc}`
          : "Position your document within the frame"}
      </p>
      <div className="ai-quality-check">
        <div className="quality-indicator">
          <span className="quality-status checking">
            📊 AI Quality Check: Ready
          </span>
          <div className="quality-tips">
            <div className="tip">✓ Good lighting detected</div>
            <div className="tip">⚠️ Hold camera steady</div>
            <div className="tip">✓ Document area clear</div>
          </div>
        </div>
      </div>
      <label className="upload-area" style={{ cursor: uploading || verifying ? "not-allowed" : "pointer" }}>
        <input
          type="file"
          accept="image/*,.pdf"
          style={{ display: "none" }}
          onChange={handleFileUpload}
          disabled={uploading || verifying}
        />
        <div className="camera-preview">
          <div className="camera-placeholder">
            <div className="camera-icon-professional"></div>
            <div className="camera-text">
              AI-powered quality detection<br />
              <span style={{ fontSize: "0.9em", color: "#6ee7b7" }}>
                (Smart edge detection & auto-fill enabled)
              </span>
            </div>
          </div>
        </div>
      </label>
      {uploadError && (
        <div className="error-message" style={{ color: "orange" }}>
          {uploadError}
        </div>
      )}
      {uploading && (
        <div className="digilocker-fetching">
          <div className="loader"></div>
          <p>Uploading your document...</p>
        </div>
      )}
      {verifying && (
        <div className="digilocker-fetching">
          <div className="loader"></div>
          <p>
            Detecting document edges and extracting details using AI...
          </p>
        </div>
      )}
      <button
        className="primary-btn"
        onClick={() => setCurrentScreen("success")}
        disabled={isOffline || uploading || verifying}
      >
        Capture with AI Enhancement
      </button>
      <button
        className="back-btn"
        onClick={() => setCurrentScreen("documents")}
        disabled={uploading || verifying}
      >
        ← Back to Documents
      </button>
      {isOffline && (
        <div className="offline-banner">
          <span>Offline mode: Uploads will retry when online.</span>
        </div>
      )}
    </div>
  );

  // Updated: SuccessScreen (show selectedDoc)
  const SuccessScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "100%" }}></div>
      </div>
      <div className="success-content">
        <div className="success-icon"></div>
        <h2>Verification Complete!</h2>
        <p className="subtitle">Your identity has been successfully verified</p>
        {voiceAssistant && (
          <div className="ai-assistant">
            <div className="ai-avatar"></div>
            <div className="ai-message">
              "बधाई हो! आपका KYC सफलतापूर्वक पूरा हो गया है।"
            </div>
          </div>
        )}
        <div className="verification-details">
          <div className="detail-item">
            <span>Document Type:</span>
            <span>{selectedDoc || "Aadhaar Card"}</span>
          </div>
          <div className="detail-item">
            <span>Verification Time:</span>
            <span>1.2 seconds</span>
          </div>
          <div className="detail-item">
            <span>Confidence Score:</span>
            <span>99.7%</span>
          </div>
        </div>
        <button
          className="primary-btn"
          onClick={() => setCurrentScreen("welcome")}
        >
          Start New Verification
        </button>
      </div>
    </div>
  );

  // Updated: WelcomeScreen (route to KYCMethodScreen)
  const WelcomeScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "0%" }}></div>
      </div>
      <div className="voice-toggle">
        <button
          className={`voice-btn ${voiceAssistant ? "active" : ""}`}
          onClick={() => setVoiceAssistant(!voiceAssistant)}
        >
          Voice Guide: {voiceAssistant ? "ON" : "OFF"}
        </button>
        <select
          className="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="english">English</option>
          <option value="hindi">हिंदी</option>
          <option value="bengali">বাংলা</option>
          <option value="tamil">தமிழ்</option>
        </select>
      </div>
      {voiceAssistant && (
        <div className="ai-assistant">
          <div className="ai-avatar"></div>
          <div className="ai-message">
            "नमस्ते! मैं आपकी KYC प्रक्रिया में मदद करूंगा। चलिए शुरू करते हैं!"
          </div>
        </div>
      )}
      <h1>SecureKYC</h1>
      <p className="subtitle">
        Complete your identity verification in under 2 minutes
      </p>
      <div className="features">
        <div className="feature">
          <div className="feature-icon">
            <div className="icon-circle security"></div>
          </div>
          <span className="feature-text">Bank-grade Security</span>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <div className="icon-circle speed"></div>
          </div>
          <span className="feature-text">Works in Low Network</span>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <div className="icon-circle language"></div>
          </div>
          <span className="feature-text">AI Voice Assistant</span>
        </div>
      </div>
      <div className="access-options">
        <h3>Choose Your Preferred Method:</h3>
        <button
          className="primary-btn"
          onClick={() => setCurrentScreen("kycmethod")}
        >
          Start KYC
        </button>
        <button
          className="whatsapp-btn"
          onClick={() => setCurrentScreen("whatsapp")}
        >
          <span className="whatsapp-icon">💬</span>
          Start with WhatsApp
          <span className="popular-badge">Most Popular</span>
        </button>
      </div>
      <div className="trust-badges">
        <div className="trust-badge">
          <div className="badge-dot"></div>
          <span>AI Powered</span>
        </div>
        <div className="trust-badge">
          <div className="badge-dot"></div>
          <span>RBI Compliant</span>
        </div>
        <div className="trust-badge">
          <div className="badge-dot"></div>
          <span>400M+ WhatsApp Users</span>
        </div>
      </div>
    </div>
  );

  // WhatsAppScreen remains unchanged
  const WhatsAppScreen = () => (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: "25%" }}></div>
      </div>
      <h2>WhatsApp-Based KYC</h2>
      <p className="subtitle">
        Start verification through familiar WhatsApp chat
      </p>
      {voiceAssistant && (
        <div className="ai-assistant">
          <div className="ai-avatar"></div>
          <div className="ai-message">
            "WhatsApp पर आपका KYC बहुत आसान है! बस फोटो भेजें।"
          </div>
        </div>
      )}
      <div className="whatsapp-demo">
        <div className="phone-mockup">
          <div className="whatsapp-header">
            <span className="whatsapp-icon">💬</span>
            <span>SecureKYC Assistant</span>
            <span className="online-status">● Online</span>
          </div>
          <div className="chat-messages">
            <div className="ai-message-bubble">
              <strong>AI Assistant</strong>
              <p className="text-white">
                "नमस्ते! आपका KYC शुरू करने के लिए अपना आधार कार्ड की फोटो भेजें"
              </p>
              <span className="timestamp">Just now</span>
            </div>
            <div className="user-message-bubble">
              <p>📸 [Aadhaar Photo Uploaded]</p>
              <span className="timestamp">Just now</span>
            </div>
            <div className="ai-message-bubble">
              <strong>AI Assistant</strong>
              <p>"Perfect! Quality check: ✅ Good lighting ✅ Clear image"</p>
              <p>"अब चेहरा सत्यापन के लिए नीचे का लिंक क्लिक करें"</p>
              <span className="timestamp">Just now</span>
            </div>
          </div>
          <div className="secure-handoff">
            <button
              className="secure-btn"
              onClick={() => setCurrentScreen("upload")}
            >
              🔒 Complete Secure Verification
            </button>
          </div>
        </div>
      </div>
      <div className="whatsapp-benefits">
        <h3>Why WhatsApp KYC?</h3>
        <div className="benefit-list">
          <div className="benefit-item">
            <span className="benefit-icon">🚫</span>
            <span>No app download needed</span>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">📱</span>
            <span>Works on basic smartphones</span>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">🌐</span>
            <span>Familiar interface - 400M+ users</span>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">⚡</span>
            <span>Leverages WhatsApp's offline queuing</span>
          </div>
        </div>
      </div>
      <button className="back-btn" onClick={() => setCurrentScreen("welcome")}>
        ← Back to Options
      </button>
    </div>
  );

  // Reset Digilocker state when entering Digilocker screen
  React.useEffect(() => {
    if (currentScreen === "digilocker") {
      setDigilockerStep("start");
      setDigilockerUser({ username: "", password: "" });
      setDigilockerError("");
    }
    // eslint-disable-next-line
  }, [currentScreen]);

  // Handles file upload and simulates AI verification
  const handleFileUpload = async (e) => {
    if (isOffline) {
      setUploadError("You are offline. File will be uploaded when online.");
      return;
    }
    setUploadError(null);
    setUploading(true);
    setTimeout(async () => {
      setUploading(false);
      setVerifying(true);
      // Simulate edge detection and OCR
      const file = e.target.files[0];
      const ocrResult = await simulateOcrExtraction(file);
      setVerifying(false);
      setOcrData(ocrResult);
      setOcrCorrection(ocrResult);
      setOcrConfirmStep(true);
    }, 1200);
  };

  // Show login screen if not logged in
  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  // Show app with logout button if logged in
  return (
    <div className="App">
      <LogoutButton />
      {ocrConfirmStep ? (
        <OcrConfirmScreen />
      ) : (
        <>
          {currentScreen === "welcome" && <WelcomeScreen />}
          {currentScreen === "kycmethod" && <KYCMethodScreen />}
          {currentScreen === "digilocker" && <DigilockerScreen />}
          {currentScreen === "documents" && <DocumentScreen />}
          {currentScreen === "upload" && <UploadScreen />}
          {currentScreen === "faceauth" && <FaceAuthScreen />}
          {currentScreen === "integration" && <IntegrationScreen />}
          {currentScreen === "success" && <SuccessScreen />}
          {currentScreen === "whatsapp" && <WhatsAppScreen />}
        </>
      )}
    </div>
  );
}

export default App;

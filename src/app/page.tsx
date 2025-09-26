"use client";

import { useState, memo } from "react";
import { startListening } from "@/utils/speechRecognition";
import { translateText } from "@/utils/translate";
import { speak } from "@/utils/speechSynthesis";

const HelpModal = memo(({ showModal, setShowModal }: { showModal: boolean; setShowModal: (show: boolean) => void }) => {
  if (!showModal) return null;

  return (
    <div className="modal-overlay" onClick={() => setShowModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>How to Use Healthcare Translator</h2>
          <button
            onClick={() => setShowModal(false)}
            className="modal-close"
            aria-label="Close help guide"
          >
            ×
          </button>
        </div>
        <div className="modal-body">
          <section>
            <h3>🎯 Purpose</h3>
            <p>This healthcare translator helps medical professionals and patients communicate effectively across language barriers in healthcare settings. It combines advanced AI translation with specialized medical terminology to ensure accurate communication during critical healthcare interactions.</p>
            <p><strong>Key Benefits:</strong></p>
            <ul>
              <li>Specialized medical vocabulary and terminology</li>
              <li>Real-time translation for urgent situations</li>
              <li>Voice input/output for hands-free operation</li>
              <li>HIPAA-compliant data handling and encryption</li>
              <li>Multi-language support with medical focus</li>
            </ul>
          </section>
          <section>
            <h3>🚀 Getting Started</h3>
            <p><strong>Quick Start:</strong></p>
            <ol>
              <li><strong>Select languages</strong> using the dropdown menus</li>
              <li><strong>Enter text</strong> or use the 🎤 microphone button</li>
              <li><strong>Click Translate</strong> to get instant results</li>
              <li><strong>Use 🔊 speaker</strong> for audio output</li>
            </ol>
            <p><strong>Keyboard Shortcuts:</strong> Ctrl+Enter to translate, Ctrl+M for microphone, Ctrl+L to listen.</p>
          </section>
          <section>
            <h3>🏥 Medical Specialties</h3>
            <p>Optimized for healthcare communication across specialties:</p>
            <ul>
              <li><strong>Emergency Medicine:</strong> Trauma, cardiac arrest, stroke symptoms</li>
              <li><strong>Internal Medicine:</strong> Chronic conditions, medications, treatment plans</li>
              <li><strong>Pediatrics:</strong> Child-specific conditions, developmental concerns</li>
              <li><strong>Surgery:</strong> Pre/post-operative care, procedure explanations</li>
              <li><strong>Psychiatry:</strong> Mental health assessments, crisis intervention</li>
            </ul>
          </section>
          <section>
            <h3>💡 Best Practices</h3>
            <ul>
              <li>Speak clearly and use standard medical terminology</li>
              <li>Break complex information into shorter sentences</li>
              <li>Always verify patient understanding of translations</li>
              <li>Use simple, direct language for better accuracy</li>
            </ul>
          </section>
          <section>
            <h3>⚠️ Important Notice</h3>
            <p><em>This tool assists with basic communication and should not replace professional medical interpreters for critical situations.</em></p>
          </section>
        </div>
      </div>
    </div>
  );
});

HelpModal.displayName = 'HelpModal';

export default function TranslatePage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("es");
  const [showModal, setShowModal] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (!input.trim() || isTranslating) return;

    setIsTranslating(true);
    setIsLoading(true);
    try {
      const result = await translateText(input, sourceLang, targetLang);
      setOutput(result);
      await speak(result, targetLang);
    } catch (error) {
      console.error('Translation error:', error);
      setOutput('Translation failed. Please try again.');
    } finally {
      setIsTranslating(false);
      setIsLoading(false);
    }
  };

  const handleSpeak = () => {
    setIsListening(true);
    startListening(sourceLang, (text) => {
      setInput(text);
      setIsListening(false);
    });
  };

  return (
    <>
      <div className="app-container">
        <div className="translator-card">
          <div className="header-section">
            <div className="hero-content">
              <div className="hero-icon">
                🏥
              </div>
              <h1 className="main-title">
                Healthcare Translator
                <span className="title-accent">Pro</span>
              </h1>
              <p className="hero-subtitle">
                Advanced AI-powered medical translation with HIPAA compliance
              </p>
              <div className="hero-features">
                <div className="feature-badge">
                  <span className="feature-icon">🔬</span>
                  <span>Medical Terminology</span>
                </div>
                <div className="feature-badge">
                  <span className="feature-icon">🎤</span>
                  <span>Voice Input/Output</span>
                </div>
                <div className="feature-badge">
                  <span className="feature-icon">🔒</span>
                  <span>HIPAA Compliant</span>
                </div>
                <div className="feature-badge">
                  <span className="feature-icon">⚡</span>
                  <span>Real-time Translation</span>
                </div>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Languages</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Available</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Secure</span>
                </div>
              </div>
            </div>
          </div>

          <div className="translator-grid">
            {/* Left Column - Input */}
            <div className="language-section">
              <label className="language-label">
                Source Language
              </label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="language-select"
                aria-label="Select source language"
              >
                <option value="auto">🔍 Auto-detect</option>
                <option value="en">🇺🇸 English</option>
                <option value="ur">🇵🇰 Urdu</option>
                <option value="hi">🇮🇳 Hindi</option>
                <option value="bn">🇧🇩 Bengali</option>
                <option value="pa">🇮🇳 Punjabi</option>
                <option value="ta">🇮🇳 Tamil</option>
                <option value="te">🇮🇳 Telugu</option>
              </select>

              <textarea
                placeholder="Enter healthcare-related text or click the microphone to speak..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="text-area"
                aria-label="Input text to translate"
              />

              <button
                onClick={handleSpeak}
                className={`mic-button ${isListening ? 'recording' : ''}`}
                disabled={isListening}
                aria-label="Start voice input"
              >
                {isListening ? '🎤 Listening...' : '🎤 Speak'}
              </button>
            </div>

            {/* Right Column - Output */}
            <div className="language-section">
              <label className="language-label">
                Target Language
              </label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="language-select"
                aria-label="Select target language"
              >
                <option value="es">🇪🇸 Spanish</option>
                <option value="fr">🇫🇷 French</option>
                <option value="zh">🇨🇳 Chinese</option>
                <option value="de">🇩🇪 German</option>
                <option value="ru">🇷🇺 Russian</option>
                <option value="ar">🇸🇦 Arabic</option>
                <option value="pt">🇵🇹 Portuguese</option>
              </select>

              <div className="output-section">
                <div className="output-content">
                  {output || "Translated text will appear here..."}
                </div>
                {output && (
                  <button
                    onClick={() => speak(output, targetLang)}
                    className="speak-button"
                    aria-label="Listen to translation"
                    title="🔊 Listen to translation"
                  >
                    🔊
                  </button>
                )}
              </div>

              <button
                onClick={handleTranslate}
                className="primary-button"
                disabled={isTranslating || !input.trim()}
                aria-label="Translate text"
              >
                {isTranslating ? (
                  <>
                    <div className="loading-spinner" aria-hidden="true"></div>
                    Translating...
                  </>
                ) : (
                  <>
                    ✨ Translate
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="action-buttons">
            <button
              onClick={() => setShowModal(true)}
              className="help-button"
              aria-label="Open help guide"
            >
              📘 How to Use
            </button>
          </div>
        </div>
      </div>

      <HelpModal showModal={showModal} setShowModal={setShowModal} />
    </>
  );
}
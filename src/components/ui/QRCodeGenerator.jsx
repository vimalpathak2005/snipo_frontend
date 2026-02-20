// src/components/ui/QRCodeGenerator.jsx
import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

const QRCodeGenerator = ({ value, size = 100, fgColor = '#000000', bgColor = '#FFFFFF' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !value) return;
    
    const generateQR = async () => {
      try {
        await QRCode.toCanvas(
          canvasRef.current,
          value,
          {
            width: size,
            margin: 1,
            color: {
              dark: fgColor,
              light: bgColor
            }
          }
        );
      } catch (error) {
        console.error('QR Code generation error:', error);
      }
    };

    generateQR();
  }, [value, size, fgColor, bgColor]);

  return <canvas ref={canvasRef} style={{ width: size, height: size }} />;
};

export default QRCodeGenerator;
import crypto from 'crypto';
import QRCode from 'qrcode';

// Generate human-readable ticket number e.g. TKT-2024-A3F2
export const generateTicketNumber = () => {
  const year = new Date().getFullYear();
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `TKT-${year}-${random}`;
};

// Build the QR payload
export const buildQRData = ({ bookingId, ticketNumber, exhibitorName, stallNumber, exhibitionTitle, amount }) => {
  return JSON.stringify({
    bookingId,
    ticketNumber,
    exhibitorName,
    stallNumber,
    exhibitionTitle,
    amount,
    issuedAt: new Date().toISOString(),
  });
};

export const generateQRImage = async (qrData) => {
  try {
    const qrImage = await QRCode.toDataURL(qrData, {
      errorCorrectionLevel: 'H',
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });
    return qrImage; // returns base64 string: "data:image/png;base64,..."
  } catch (error) {
    throw new Error('QR Code generation failed: ' + error.message);
  }
};

// Simulate virtual payment — swap this function for Stripe later
// Just returns a fake transaction ID
export const processVirtualPayment = (amount) => {
  return {
    success: true,
    transactionId: `VTX-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
    paidAt: new Date(),
  };
};
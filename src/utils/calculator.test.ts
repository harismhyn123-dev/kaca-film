import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateArea,
  calculateEstimate,
  normalizePhoneForWhatsApp,
  isValidIndonesianPhone,
  createWhatsAppUrl,
  getDefaultWhatsAppMessage,
  getServiceInquiryMessage,
  getPortfolioInquiryMessage,
  getEstimatorInquiryMessage,
  getConsultationFormMessage,
  BUSINESS_INFO,
  formatRupiah
} from './calculator';

test('normalizePhoneForWhatsApp properly formats Indonesian phone numbers', () => {
  assert.equal(normalizePhoneForWhatsApp('082125918011'), '6282125918011');
  assert.equal(normalizePhoneForWhatsApp('+62 821-2591-8011'), '6282125918011');
  assert.equal(normalizePhoneForWhatsApp('6282125918011'), '6282125918011');
});

test('isValidIndonesianPhone accurately identifies valid phone numbers', () => {
  assert.equal(isValidIndonesianPhone('082125918011'), true);
  assert.equal(isValidIndonesianPhone('6282125918011'), true);
  assert.equal(isValidIndonesianPhone('+6282125918011'), true);
  assert.equal(isValidIndonesianPhone('12345'), false);
  assert.equal(isValidIndonesianPhone('abcd'), false);
});

test('calculateArea calculates accurate glass dimensions in square meters', () => {
  assert.equal(calculateArea(2, 1.5, 1), 3);
  assert.equal(calculateArea(1.2, 2.5, 2), 6);
  assert.equal(calculateArea(-1, 2, 1), 0);
  assert.equal(calculateArea(0, 0, 1), 0);
});

test('calculateEstimate returns correct material, area, and estimated cost', () => {
  const result = calculateEstimate('sb-polos', 2, 2, 1);
  assert.equal(result.areaM2, 4);
  // sb-polos is 120,000 * 4 = 480,000
  assert.equal(result.estimatedPrice, 480000);
  assert.match(result.formattedPrice, /480\.000/);
});

test('createWhatsAppUrl creates valid wa.me link with encoded message', () => {
  const defaultMsg = getDefaultWhatsAppMessage();
  const url = createWhatsAppUrl(defaultMsg);
  assert.ok(url.startsWith('https://wa.me/6282125918011?text='));
  assert.ok(url.includes(encodeURIComponent('Halo, saya ingin konsultasi mengenai layanan kaca film')));
});

test('service and portfolio inquiry messages contain relevant titles', () => {
  const serviceMsg = getServiceInquiryMessage('Sandblast Partisi Kantor');
  assert.ok(serviceMsg.includes('Sandblast Partisi Kantor'));

  const portfolioMsg = getPortfolioInquiryMessage('Gedung SCBD', 'Jakarta Selatan');
  assert.ok(portfolioMsg.includes('Gedung SCBD'));
  assert.ok(portfolioMsg.includes('Jakarta Selatan'));
});

test('consultation form message formats all customer fields', () => {
  const msg = getConsultationFormMessage({
    name: 'Budi Santoso',
    phone: '081234567890',
    serviceType: 'Kaca Film Gedung',
    location: 'Bekasi Selatan',
    description: 'Pemasangan kaca lantai 2 ruko'
  });
  assert.ok(msg.includes('Budi Santoso'));
  assert.ok(msg.includes('081234567890'));
  assert.ok(msg.includes('Kaca Film Gedung'));
  assert.ok(msg.includes('Bekasi Selatan'));
});

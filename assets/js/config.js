'use strict';

window.AKIZ_CONFIG = {
  crmEndpoint: 'https://script.google.com/macros/s/AKfycbwX9osqfeRArGZkykSciXVtlqydlxHvmk3XSB_iyPD3xCbMLKtLLG-ZegFXhpBuNIzF/exec',
  telegramUrl: '',
  crmTransport: 'google-apps-script',
  confirmCrmSuccess: (body, payload) => body?.ok === true && body.request_id === payload.request_id
};

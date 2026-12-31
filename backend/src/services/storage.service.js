const { env } = require('../config/env');

async function storeUploadedFile(file) {
  const baseUrl = env.PUBLIC_API_URL.replace(/\/+$/, '');
  return {
    url: `${baseUrl}/uploads/${file.filename}`,
    filename: file.filename,
    mimeType: file.mimetype,
    size: file.size,
  };
}

module.exports = { storeUploadedFile };

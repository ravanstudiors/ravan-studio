const prisma = require('../lib/prisma');
const { sendResourceAccessEmail } = require('../lib/emailService');

function isHttpsOrHttpUrl(s) {
  if (!s || typeof s !== 'string') return false;
  try {
    const u = new URL(s.trim());
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Public site origin for resource page links (when no download/external URL).
 * Example: https://ravan-studio.vercel.app (no trailing slash)
 */
function marketingResourcePageUrl(slug) {
  const base = process.env.MARKETING_BASE_URL ? String(process.env.MARKETING_BASE_URL).trim().replace(/\/$/, '') : '';
  if (!base || !isHttpsOrHttpUrl(`${base}/`)) return null;
  return `${base}/resources/${encodeURIComponent(slug)}`;
}

/** POST /api/resources/:slug/request-download JSON { email } */
async function postResourceDownloadRequest(req, res) {
  try {
    const slug = decodeURIComponent(String(req.params.slug || '').trim());
    const rawEmail = req.body?.email;
    const email =
      typeof rawEmail === 'string'
        ? rawEmail.trim().toLowerCase()
        : String(rawEmail || '')
            .trim()
            .toLowerCase();

    if (!slug || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'A valid email address is required.',
      });
    }

    const resource = await prisma.resource.findUnique({ where: { slug } });
    if (!resource || resource.status !== 'PUBLISHED') {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    const downloadUrl = resource.downloadUrl ? String(resource.downloadUrl).trim() : '';
    const externalUrl = resource.externalUrl ? String(resource.externalUrl).trim() : '';

    let url = '';
    let ctaLabel = 'Open resource';
    if (downloadUrl && isHttpsOrHttpUrl(downloadUrl)) {
      url = downloadUrl;
      ctaLabel = 'Download resource';
    } else if (externalUrl && isHttpsOrHttpUrl(externalUrl)) {
      url = externalUrl;
      ctaLabel = 'Open resource';
    } else {
      const pageUrl = marketingResourcePageUrl(slug);
      if (pageUrl) {
        url = pageUrl;
        ctaLabel = 'View resource';
      }
    }

    if (!url) {
      return res.status(400).json({
        success: false,
        message:
          'No link available for email yet. Add a Download URL or External URL for this resource, or set MARKETING_BASE_URL in the backend (.env).',
      });
    }

    const sendResult = await sendResourceAccessEmail(email, {
      title: resource.title,
      url,
      ctaLabel,
    });

    if (!sendResult.success) {
      console.error('[resource-download] SMTP failed:', sendResult.error);
      return res.status(503).json({
        success: false,
        message:
          'Could not send the email right now. Check EMAIL_* environment variables or try again later.',
      });
    }

    return res.status(200).json({
      success: true,
      message: `Check ${email} for your link.`,
    });
  } catch (error) {
    console.error('resource download request error:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again shortly.',
    });
  }
}

module.exports = { postResourceDownloadRequest };

<?xml version="1.0" encoding="UTF-8"?>
<!--
  Renders any sitemap.xml served by this site as a readable page instead of
  raw XML when a person opens the link — the machine-readable XML underneath
  is unchanged, this only controls how a browser displays it. Handles both
  the sitemap index (app/sitemap.xml) and the per-type leaf sitemaps
  (post-, page-, projects-, resources-, services-, teams-sitemap.xml) with
  one stylesheet, branching on which root element it's given.
-->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <title>XML Sitemap — Ravan Studio</title>
        <meta name="robots" content="noindex" />
        <style>
          :root { color-scheme: light; }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'DM Sans', Arial, sans-serif;
            color: #1e1e1e;
            background: #fafafa;
          }
          header {
            background: #1e1e1e;
            color: #fff;
            padding: 40px 24px;
          }
          header .inner { max-width: 1000px; margin: 0 auto; }
          header h1 {
            margin: 0 0 10px;
            font-size: 26px;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          header h1 .dot { color: #F4AF00; }
          header p { margin: 0; color: #c9c9c9; font-size: 14px; line-height: 1.6; max-width: 640px; }
          header a { color: #F4AF00; text-decoration: none; }
          header a:hover { text-decoration: underline; }
          main { max-width: 1000px; margin: -20px auto 60px; padding: 0 24px; }
          .card {
            background: #fff;
            border-radius: 12px;
            box-shadow: 0 1px 3px rgba(0,0,0,.08), 0 8px 24px rgba(0,0,0,.06);
            overflow: hidden;
          }
          .count-bar {
            padding: 16px 20px;
            font-size: 13px;
            color: #6b6b6b;
            border-bottom: 1px solid #eee;
          }
          .count-bar strong { color: #1e1e1e; }
          table { width: 100%; border-collapse: collapse; font-size: 14px; }
          thead th {
            text-align: left;
            padding: 12px 20px;
            background: #f5f5f5;
            color: #6b6b6b;
            font-weight: 600;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: .04em;
          }
          tbody td { padding: 12px 20px; border-top: 1px solid #f0f0f0; vertical-align: top; }
          tbody tr:hover { background: #fffaf0; }
          tbody a { color: #1e1e1e; text-decoration: none; font-weight: 500; word-break: break-word; }
          tbody a:hover { color: #F4AF00; text-decoration: underline; }
          .lastmod { color: #6b6b6b; white-space: nowrap; }
          .empty { padding: 40px 20px; text-align: center; color: #9a9a9a; font-size: 14px; }
        </style>
      </head>
      <body>
        <header>
          <div class="inner">
            <h1><span class="dot">●</span> Ravan Studio — XML Sitemap</h1>
            <p>
              This file is read by search engines to discover and crawl pages, posts, projects, resources and team profiles on
              <a href="https://ravan.studio">ravan.studio</a>. Not sure what this is? Read Google's guide to
              <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview" target="_blank" rel="noopener">XML sitemaps</a>.
            </p>
          </div>
        </header>
        <main>
          <div class="card">
            <xsl:apply-templates select="sm:sitemapindex" />
            <xsl:apply-templates select="sm:urlset" />
          </div>
        </main>
      </body>
    </html>
  </xsl:template>

  <!--
    <loc> is always an absolute https://ravan.studio/... URL — the sitemap
    spec requires that. But that means a plain <a href="{sm:loc}"> always
    jumps to the live production domain, even when this file is being
    viewed on a staging or local origin — the very host you're already on.
    Stripping it down to just the path and letting the browser resolve
    that against the current origin keeps clicks landing wherever the
    sitemap is actually being served from.
  -->
  <xsl:template name="pathOf">
    <xsl:param name="loc" />
    <xsl:variable name="afterScheme" select="substring-after($loc, '://')" />
    <xsl:value-of select="concat('/', substring-after($afterScheme, '/'))" />
  </xsl:template>

  <!-- The sitemap index: one row per category sitemap -->
  <xsl:template match="sm:sitemapindex">
    <div class="count-bar">
      This sitemap index contains <strong><xsl:value-of select="count(sm:sitemap)" /></strong> sitemaps. Each opens in a new tab so this index stays put.
    </div>
    <table>
      <thead>
        <tr><th>Sitemap</th><th>Last Modified</th></tr>
      </thead>
      <tbody>
        <xsl:for-each select="sm:sitemap">
          <xsl:variable name="path"><xsl:call-template name="pathOf"><xsl:with-param name="loc" select="sm:loc" /></xsl:call-template></xsl:variable>
          <tr>
            <td><a href="{$path}" target="_blank" rel="noopener"><xsl:value-of select="sm:loc" /></a></td>
            <td class="lastmod"><xsl:value-of select="sm:lastmod" /></td>
          </tr>
        </xsl:for-each>
      </tbody>
    </table>
  </xsl:template>

  <!-- A leaf sitemap: one row per URL -->
  <xsl:template match="sm:urlset">
    <div class="count-bar">
      This sitemap contains <strong><xsl:value-of select="count(sm:url)" /></strong> URLs.
    </div>
    <xsl:choose>
      <xsl:when test="count(sm:url) = 0">
        <p class="empty">No URLs yet.</p>
      </xsl:when>
      <xsl:otherwise>
        <table>
          <thead>
            <tr><th>URL</th><th>Last Modified</th><th>Priority</th></tr>
          </thead>
          <tbody>
            <xsl:for-each select="sm:url">
              <xsl:variable name="path"><xsl:call-template name="pathOf"><xsl:with-param name="loc" select="sm:loc" /></xsl:call-template></xsl:variable>
              <tr>
                <td><a href="{$path}" target="_blank" rel="noopener"><xsl:value-of select="sm:loc" /></a></td>
                <td class="lastmod"><xsl:value-of select="sm:lastmod" /></td>
                <td><xsl:value-of select="sm:priority" /></td>
              </tr>
            </xsl:for-each>
          </tbody>
        </table>
      </xsl:otherwise>
    </xsl:choose>
  </xsl:template>
</xsl:stylesheet>

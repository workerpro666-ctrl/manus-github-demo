import { Express, Request, Response } from "express";
import crypto from "crypto";

const JWT_SECRET = process.env.JWT_SECRET || "ns-secure-whitepaper-secret-2026";

const REPORT_MANIFEST: Record<string, string> = {
  "labor-market-2026": "/manus-storage/main_4a56c4f3.pdf",
  "construction-labor-2026": "/manus-storage/whitepaper_construction_c5f3f921.pdf",
  "fnb-workforce-2026": "/manus-storage/whitepaper_fnb_4deecb43.pdf",
  "retail-logistics-2026": "/manus-storage/whitepaper_retail_20ef17cd.pdf",
  "healthcare-care-2026": "/manus-storage/whitepaper_healthcare_ffb6bb13.pdf",
  "tech-ai-2026": "/manus-storage/whitepaper_tech_badf8149.pdf",
};

/**
 * Generate a cryptographically signed download token for a verified subscriber
 */
export function generateReportToken(email: string): string {
  const payload = JSON.stringify({ email, exp: Date.now() + 24 * 60 * 60 * 1000 });
  const b64 = Buffer.from(payload).toString("base64url");
  const hmac = crypto.createHmac("sha256", JWT_SECRET).update(b64).digest("base64url");
  return `${b64}.${hmac}`;
}

/**
 * Verify a signed download token
 */
export function verifyReportToken(token: string): boolean {
  if (!token || !token.includes(".")) return false;
  const [b64, hmac] = token.split(".");
  if (!b64 || !hmac) return false;

  const expectedHmac = crypto.createHmac("sha256", JWT_SECRET).update(b64).digest("base64url");
  if (hmac !== expectedHmac) return false;

  try {
    const payload = JSON.parse(Buffer.from(b64, "base64url").toString("utf-8"));
    if (payload.exp && Date.now() > payload.exp) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Whitepaper Secure Download Proxy
 * Resolves report ID from server manifest and verifies the signed cryptographic token before redirecting.
 */
export function registerDownloadProxy(app: Express) {
  app.get("/api/download-report", (req: Request, res: Response) => {
    const token = req.query.token as string;
    const reportId = req.query.reportId as string;

    if (!verifyReportToken(token)) {
      return res.status(403).json({ error: "Access denied. Valid and unexpired subscriber verification token required." });
    }

    if (!reportId || !REPORT_MANIFEST[reportId]) {
      return res.status(400).json({ error: "Invalid or unsupported report identifier." });
    }

    const storageUrl = REPORT_MANIFEST[reportId];
    return res.redirect(302, storageUrl);
  });
}

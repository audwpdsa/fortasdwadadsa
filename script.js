function parseShared(meta) {
  if (!meta) return {};
  const sp = meta.sharedParameters || meta.sharedParameter;
  if (!sp) return {};
  try {
    return typeof sp === "string" ? JSON.parse(sp) : sp;
  } catch {
    return {};
  }
}

function extractBlob(meta) {
  if (!meta) return "";
  if (meta.dataExchangeBlob) return meta.dataExchangeBlob;
  if (meta.blob) return meta.blob;
  if (meta.sessionId) return meta.sessionId;
  const sp = parseShared(meta);
  if (sp.blob) return sp.blob;
  if (sp.dataExchangeBlob) return sp.dataExchangeBlob;
  if (sp.genericChallengeId) return sp.genericChallengeId;
  return "";
}

function extractUnifiedId(meta) {
  if (!meta) return "";
  if (meta.unifiedCaptchaId) return meta.unifiedCaptchaId;
  const sp = parseShared(meta);
  if (sp.unifiedCaptchaId) return sp.unifiedCaptchaId;
  if (sp.genericChallengeId) return sp.genericChallengeId;
  if (meta.sessionId) return meta.sessionId;
  return "";
}

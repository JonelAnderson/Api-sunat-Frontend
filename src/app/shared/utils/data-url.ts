/**
 * Convierte una imagen en formato data URL (`data:image/png;base64,…`) en un Blob sin pasar por `fetch`: la política de seguridad
 * (CSP `connect-src 'self'`) no deja usar `fetch` sobre `data:`, y no conviene relajarla para esto. Solo admite base64; si el texto no
 * es una data URL válida lanza un error (quien llama muestra su aviso de «no se pudo subir»).
 */
export function dataUrlToBlob(dataUrl: string): Blob {
  const match = /^data:([^;,]*)((?:;[^;,]*)*),([\s\S]*)$/.exec(dataUrl ?? '');
  if (!match || !/;base64/i.test(match[2])) {
    throw new Error('Imagen no válida.');
  }
  const binary = atob(match[3]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: match[1] || 'application/octet-stream' });
}

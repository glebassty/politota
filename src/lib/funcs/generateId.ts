import crypto from "crypto";

export function generateId(guid: string) {
  return crypto.createHash("md5").update(guid).digest("hex");
}
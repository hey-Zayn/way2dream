import { describe, expect, it } from "vitest";
import { decryptField, encryptField } from "./crypto";

describe("encrypted fields", () => {
  it("round trips and uses a unique ciphertext", () => {
    const first = encryptField("4210112345671");
    const second = encryptField("4210112345671");
    expect(decryptField(first)).toBe("4210112345671");
    expect(first).not.toBe(second);
  });

  it("rejects tampering and a wrong key", () => {
    const encrypted = encryptField("passport123");
    const parts = encrypted.split(":");
    parts[3] = `${parts[3]}A`;
    expect(() => decryptField(parts.join(":"))).toThrow();
    expect(() => decryptField(encrypted, Buffer.alloc(32))).toThrow();
  });
});

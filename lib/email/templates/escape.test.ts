import { describe, expect, it } from "vitest";
import { cleanSubject, escapeHtml } from "./escape";
import { maskCnic, maskPassport } from "./appointment-admin";

describe("appointment email safety", () => {
  it("escapes HTML and strips subject newlines", () => {
    expect(escapeHtml(`<script>alert('x')</script>`)).toBe("&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;");
    expect(cleanSubject("subject\r\nInjected")).toBe("subject Injected");
  });

  it("masks identity values", () => {
    expect(maskCnic("4210112345671")).toBe("*****-*******-1");
    expect(maskPassport("AB123456")).toBe("*****3456");
  });
});

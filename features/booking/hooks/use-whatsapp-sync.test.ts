// @vitest-environment jsdom

import { renderHook, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useWhatsAppSync } from "@/features/booking/hooks/use-whatsapp-sync";

describe("useWhatsAppSync", () => {
  it("copies and stays in sync only while enabled", () => {
    const setValue = vi.fn();
    const { result, rerender } = renderHook(({ phone }) => useWhatsAppSync(phone, setValue), {
      initialProps: { phone: "+923001234567" },
    });
    act(() => result.current.setSameAsPhone(true));
    expect(setValue).toHaveBeenCalledWith("whatsapp", "+923001234567", expect.any(Object));
    setValue.mockClear();
    rerender({ phone: "+923001234568" });
    expect(setValue).toHaveBeenCalledWith("whatsapp", "+923001234568", expect.any(Object));
    act(() => result.current.setSameAsPhone(false));
    setValue.mockClear();
    rerender({ phone: "+923001234569" });
    expect(setValue).not.toHaveBeenCalled();
  });
});

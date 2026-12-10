import { describe, it, expect } from "vitest";
import { isChallenge } from "../src/http.js";

describe("isChallenge", () => {
  it("detects the Cloudflare interstitial title", () => {
    expect(isChallenge("<html><title>Just a moment...</title></html>")).toBe(true);
  });

  it("detects a reference to the Cloudflare challenge host", () => {
    expect(
      isChallenge(
        '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js"></script>',
      ),
    ).toBe(true);
    expect(isChallenge('<form action="//challenges.cloudflare.com/cdn-cgi/x"></form>')).toBe(true);
  });

  it("ignores the challenge host outside the URL hostname", () => {
    expect(
      isChallenge('<a href="https://example.com/?next=challenges.cloudflare.com">x</a>'),
    ).toBe(false);
    expect(isChallenge('<a href="https://challenges.cloudflare.com.evil.example/x">x</a>')).toBe(
      false,
    );
  });
});

import { describe, expect, it } from "vitest";
import { normaliseMath } from "./tutor-chat";

describe("normaliseMath", () => {
  it("turns one-line $$…$$ into a maths block", () => {
    expect(normaliseMath("Rule:\n\n$$a + b \\rightarrow c$$\n\nDone")).toBe("Rule:\n\n$$\na + b \\rightarrow c\n$$\n\nDone");
  });
  it("converts \\[ \\] and \\( \\) delimiters", () => {
    expect(normaliseMath("so \\(x^2\\) is")).toBe("so $x^2$ is");
    expect(normaliseMath("\\[ x = 2 \\]")).toBe("\n$$\nx = 2\n$$\n");
  });
  it("leaves inline $x$ and normal text alone", () => {
    expect(normaliseMath("cost is $x$ rupees")).toBe("cost is $x$ rupees");
  });
});

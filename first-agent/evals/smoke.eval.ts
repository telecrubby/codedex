import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "A first chat turn succeeds and returns a reply.",
  async test(t) {
    await t.send("Hello. What can you help me with?");
    t.succeeded();
    t.check(t.reply, includes(/\S/));
  },
});

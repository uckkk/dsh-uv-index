import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "紫外线防护";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "uv_index",
    description: "紫外线防护：按参数精确计算，返回明确建议。",
    parameters: {"uv_index":{"type":"number","required":true,"description":"紫外线指数（天气预报可查）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const uv = Number(a.uv_index);
  let level, protection;
  if (uv < 3) { level = "低"; protection = "常规防晒即可"; }
  else if (uv < 6) { level = "中等"; protection = "SPF30+，戴帽墨镜"; }
  else if (uv < 8) { level = "高"; protection = "SPF50+，10-14点避免暴晒"; }
  else if (uv < 11) { level = "很高"; protection = "SPF50+，尽量减少外出"; }
  else { level = "极高"; protection = "SPF50+，避免外出"; }
  return { output: { uv_index: uv, level, protection, note: "紫外线指数：>7即很高，海边/高原/雪地反射更强。防晒霜需每2小时补涂。" } };
})(args),
  }));
}

export { apply, inject, name };

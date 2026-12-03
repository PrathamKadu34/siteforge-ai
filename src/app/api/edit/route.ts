import { NextResponse } from "next/server";
import { z } from "zod";
import { editWebsite } from "@/lib/ai/generate";
import { DEMO_USER_ID, spendCredits } from "@/lib/demo/storage";

const editSchema = z.object({
  // The editor sends the definition as a validated JSON object. Accept both
  // an object and a JSON string for robustness.
  definition: z.union([z.record(z.string(), z.any()), z.string()]),
  instruction: z.string().min(1).max(1000),
});

export async function POST(request: Request) {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;

  const body = await request.json().catch(() => ({}));
  const parsed = editSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid edit request" }, { status: 400 });
  }

  // Credit check: 1 credit per edit
  if (demoMode) {
    const result = spendCredits(userId, 1);
    if (!result.ok) {
      return NextResponse.json({ error: "Insufficient credits" }, { status: 402 });
    }
  }

  let current: any;
  try {
    current =
      typeof parsed.data.definition === "string"
        ? JSON.parse(parsed.data.definition)
        : parsed.data.definition;
  } catch {
    return NextResponse.json({ error: "Invalid website definition JSON" }, { status: 400 });
  }

  try {
    const result = await editWebsite(current, parsed.data.instruction, {
      demo: demoMode,
    });

    return NextResponse.json({
      definition: result.definition,
      message: "Website updated",
      demo: result.demo,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Edit failed", retryable: err.retryable !== false },
      { status: err.status || 500 },
    );
  }
}

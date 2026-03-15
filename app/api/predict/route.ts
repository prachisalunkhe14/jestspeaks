export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(
      "https://api-inference.huggingface.co/models/ps1418/isl-sign-detector",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    const result = await response.json();

    return Response.json(result);
  } catch (error) {
    return Response.json({ error: "Prediction failed" });
  }
}
import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(req: Request) {
  try {
    const { personImage, garmentImage, prompt } = await req.json();

    const output = await replicate.run(
      "google/nano-banana-pro",
      {
        input: {
          image_input: [personImage, garmentImage],
          prompt: `Dress the person from the first image in the garment from the second image. Keep the original background exactly as it is.`,
          aspect_ratio: "3:4",
          output_format: "png"
        }
      }
    );

    const resultUrl = (output && typeof output === "object" && "url" in output && typeof output.url === "function")
      ? (output as any).url()
      : output;

    console.log("Replicate Output URL:", resultUrl);

    return Response.json({ result: resultUrl });
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
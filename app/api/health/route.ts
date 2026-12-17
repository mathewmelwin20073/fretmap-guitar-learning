export async function GET() {
  return Response.json({
    status: "healthy",
    service: "FretMap",
    checks: {
      practicePlans: "ready",
      chordLibrary: "ready",
      progressTracking: "ready",
    },
  });
}

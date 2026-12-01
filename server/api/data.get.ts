export default defineEventHandler(async (event) => {
  await requireUserSession(event);

  console.log("http request: GET /api/data");

  return { ok: true, data: [1, 2, 3] };
});

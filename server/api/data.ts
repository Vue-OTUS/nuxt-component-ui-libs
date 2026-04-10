export default defineEventHandler(async (event) => {
  console.log("GET /api/data");
  return { ok: true, data: "123" };
});

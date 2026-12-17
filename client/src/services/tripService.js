const TRIP_API_URL = "http://localhost:4001/trips";

export async function fetchTripsByKeyword(keyword) {
  const searchParams = new URLSearchParams({ keywords: keyword });
  const response = await fetch(`${TRIP_API_URL}?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("โหลดข้อมูลสถานที่ท่องเที่ยวไม่สำเร็จ");
  }

  const responseBody = await response.json();
  return responseBody.data;
}

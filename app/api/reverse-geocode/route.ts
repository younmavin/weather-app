import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get("lat");
  const lon = req.nextUrl.searchParams.get("lon");

  if (!lat || !lon) {
    return NextResponse.json({ error: "lat, lon 파라미터가 필요합니다" }, { status: 400 });
  }

  const kakaoKey = process.env.KAKAO_KEY;
  if (!kakaoKey) {
    return NextResponse.json(
      { error: "KAKAO_KEY 환경변수가 설정되지 않았습니다" },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(
      `https://dapi.kakao.com/v2/local/geo/coord2address.json?x=${lon}&y=${lat}`,
      { headers: { Authorization: `KakaoAK ${kakaoKey}` } }
    );

    const data = await res.json();
    const doc = data.documents?.[0];

    if (!doc) {
      return NextResponse.json({ error: "주소를 찾지 못했습니다" }, { status: 404 });
    }

    const name =
      doc.road_address?.building_name ||
      doc.address?.region_3depth_name ||
      doc.address?.address_name ||
      "내 위치";

    return NextResponse.json({ addressName: name });
  } catch {
    return NextResponse.json({ error: "역지오코딩 중 오류가 발생했습니다" }, { status: 500 });
  }
}

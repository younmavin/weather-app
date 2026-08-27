import { NextRequest, NextResponse } from "next/server";
import type { KakaoAddressResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("query");

  if (!query) {
    return NextResponse.json({ error: "query 파라미터가 필요합니다" }, { status: 400 });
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
      `https://dapi.kakao.com/v2/local/search/address.json?query=${encodeURIComponent(query)}`,
      { headers: { Authorization: `KakaoAK ${kakaoKey}` } }
    );

    const data: KakaoAddressResponse = await res.json();

    if (!data.documents?.length) {
      return NextResponse.json({ error: "검색 결과가 없습니다" }, { status: 404 });
    }

    return NextResponse.json(data.documents[0]);
  } catch {
    return NextResponse.json({ error: "주소 검색 중 오류가 발생했습니다" }, { status: 500 });
  }
}

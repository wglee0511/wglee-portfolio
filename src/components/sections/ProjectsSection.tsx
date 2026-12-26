"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Code, Calendar, TrendingUp, TrendingDown, ChevronDown, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    symbol: "STEPDOSE",
    title: "Stepdose (구 Cadence) — GLP-1 복약 기록 앱",
    period: "2026.07 ~ 진행 중",
    category: "Health (iOS · Android)",
    sector: "Healthcare / Mobile",
    price: "₩ 9,400",
    change: "+41.2%",
    up: true,
    description: "위고비·오젬픽·마운자로 등 GLP-1 약물 사용자를 위한 복약 기록 앱(앱 이름을 Cadence에서 Stepdose로 변경). 주사·경구 복용 기록, 증량(titration) 일정 추적, 부작용·체중·식단 로깅, 홈 화면 위젯, 진료용 PDF 리포트 내보내기까지 지원합니다. 의학적 조언이 아니라 기록 도구로 설계했습니다.",
    highlights: [
      "약물 카탈로그 — 약물별 표준 증량 사다리와 투여 주기(주 1회·매일·하루 2회·경구)를 데이터로 모델링, 다음 증량 시점 자동 산출, 목록에 없는 약은 직접 입력",
      "오프라인 퍼스트 아키텍처 — SQLite를 진실의 원천으로 두고 테이블별 리포지토리로 접근 격리, Zustand는 파생 상태만 보유",
      "Supabase 기반 Apple·Google·이메일 로그인 + 게스트 모드, 다기기 동기화를 last-write-wins로 병합 (동기화는 옵트인)",
      "홈 화면 위젯 — iOS 4종·잠금 화면 3종, Android 5종 (다음 투여·약 잔량·오늘 챙긴 것 등)",
      "식단 기록과 음식 사진 분석 — 사진을 Supabase Edge Function에서 Claude로 분석해 영양 추정치를 돌려주고, 사용자가 확인·수정한 뒤 저장, 하루 분석 한도는 서버에서 관리",
      "진료용 PDF v2 — 1쪽 요약·체중 그래프·상세 표·진료 때 물어볼 것을 HTML→PDF로 렌더링, CSV 내보내기도 지원",
      "체중 v2와 유지 모드 — 기간별 그래프, 목표선·용량 변경 표시, kg 0.001 정밀도 저장으로 lb 왕복 반올림 오차 제거",
      "공개 반감기 기반 지수 감쇠 합으로 체내 약물 농도 추정 곡선을 SVG로 시각화, 진행 링·증량 계단·주사 부위 바디맵도 외부 차트 라이브러리 없이 직접 구현",
      "Apple HealthKit / Android Health Connect 연동 — 체중·걸음 수·심박수·수면·활동 에너지를 읽어 리포트에 반영",
      "SEED 디자인 시스템 토큰·다크 모드·공용 BottomSheet, 9개 국어 로케일 자동 감지",
      "Sentry 크래시 모니터링 + PostHog 분석, RevenueCat 인앱 구독, 테스트 파일 88개와 Maestro E2E 흐름"
    ],
    tech: ["Expo SDK 57", "React Native 0.86", "TypeScript", "SQLite", "Zustand", "Supabase", "RevenueCat", "Sentry", "Maestro"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: ["/projects/stepdose-m1.png", "/projects/stepdose-m2.png", "/projects/stepdose-m3.png"],
  },
  {
    symbol: "SPOTSTAP",
    title: "스팟 스테이플러 (SpotStapler)",
    period: "2026.06 ~ 진행 중",
    category: "Utility (iOS · Android)",
    sector: "Productivity / Mobile",
    price: "₩ 8,600",
    change: "+28.9%",
    up: true,
    description: "\"장소에 할 일을 고정한다\"는 컨셉의 위치 기반 알림 앱(현재 v1.0.3). 앱을 종료한 상태에서도 등록한 장소에 도착하거나 떠날 때 OS 지오펜스가 알림을 발송하는 구조입니다.",
    highlights: [
      "앱 종료 상태 지오펜싱 — expo-task-manager 백그라운드 태스크로 OS 위치 이벤트 처리, 앱 프로세스 없이 로컬 알림 발송",
      "도착·떠날 때 알림, 요일 지정, 하루 한 번만 알림 옵션 — 실제 출입을 구분하는 정확도 보정과 장소 체크리스트 탭",
      "같은 장소 중복 알림 방지(10분)와 Android 재부팅 후 지오펜스 재등록 로직을 순수 함수로 분리해 단위 테스트로 검증",
      "오프라인 큐 — 네트워크 단절 시 요청을 보관 후 복귀 시 순차 반영, 클라이언트 생성 UUID 기반 멱등 설계로 중복 실행에도 안전",
      "Supabase RLS 설계 — 사용자별 접근을 DB 레벨에서 차단, pgTAP으로 정책 검증",
      "익명 인증으로 즉시 사용하다가 Apple·Google 계정 연결, 계정 전환 시 이 기기 알림을 이전 계정으로 옮기는 병합 흐름",
      "위치·백그라운드 위치·알림 3종 권한을 사유형 체크리스트 + 상태 배지로 제시해 거부 시 복구 경로 제공",
      "무료 1개 / 구독 무제한 / 평생 이용권 게이팅, 결제 실패는 만료로 처리하지 않고 결제 유예 기간 중 알림 유지 (RevenueCat)",
      "8개 국어, 거리 단위(m/ft)를 앱 언어 기준 기본값으로 설정, 스토어 스크린샷 자동 렌더링 파이프라인, 테스트 파일 70개와 Maestro E2E 흐름"
    ],
    tech: ["Expo SDK 56", "React Native 0.85", "TypeScript", "expo-location", "Supabase", "PostgreSQL", "RevenueCat", "Jest", "Maestro"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: ["/projects/spot-m1.png", "/projects/spot-m2.png", "/projects/spot-m3.png"],
  },
  {
    symbol: "ZZIKGOGA",
    title: "찍고가 — 최저가 주유소 추천",
    period: "2026.07",
    category: "Web Service",
    sector: "Mobility / Web",
    price: "₩ 8,100",
    change: "+22.4%",
    up: true,
    description: "\"가는 길 그대로, 가장 싼 주유소를 찍고 가요\" — 유턴·왕복 없이 경로를 벗어나지 않고 들를 수 있는 최저가 주유소와 휴게소를 추천하는 웹 서비스. 로그인 없이 전 기능을 사용할 수 있습니다.",
    highlights: [
      "런타임 의존성 제로 — Next.js·React·TypeScript 외 프로덕션 의존성 없이 구현, 지도·차트·상태관리·CSS 프레임워크를 모두 배제",
      "경로↔주유소 매칭 알고리즘 자체 구현 — 폴리라인 8지점 샘플링 → 반경 검색 → 중복 제거 → 최단거리 200m 이내 필터 → 이탈 시간·절약액 산출",
      "오피넷이 사용하는 KATEC(TM128) ↔ WGS84 좌표계 변환을 외부 라이브러리 없이 직접 구현",
      "TMAP 경로 대안 4종을 병렬 탐색한 뒤 사실상 동일한 경로를 자동 병합해 구별되는 선택지만 제시",
      "카카오맵·카카오 로컬·TMAP·오피넷 4개 API 오케스트레이션 — 모든 서버 키를 Route Handler 프록시 뒤에 은닉",
      "키가 없으면 데모 모드(SVG 일러스트 지도)로 폴백하는 단계적 성능 저하 설계",
      "오피넷 EUC-KR 응답 방어 디코딩, 도로 구분 필드가 없는 휴게소 주유소를 브랜드·명칭 휴리스틱으로 판별",
      "동일 라우트에서 모바일(지도+바텀시트) / PC(좌측 패널+대형 지도) 반응형 분기, 핀↔리스트 선택 상태 동기화",
      "로그인 없이 localStorage 3개 키로 최근 검색·선택 경로·휴게소 스냅샷을 관리해 전 페이지에 자동 반영"
    ],
    tech: ["Next.js 15", "React 19", "TypeScript", "카카오맵 SDK", "TMAP API", "오피넷 API", "Vercel"],
    link: null,
    appStoreLink: null,
    liveLink: "https://zzikgoga.getcodeforge.dev",
    icon: null,
    screenshots: ["/projects/zzikgoga-d.png"],
    screenshotKind: "desktop" as const,
  },
  {
    symbol: "KUMISHIP",
    title: "쿠미쉽 (Kumiship) — 인디 메이커 팀 모집·랭킹",
    period: "2026.10 ~ 진행 중",
    category: "Web Platform (2인 팀)",
    sector: "Community / Web",
    price: "₩ 9,900",
    change: "+36.8%",
    up: true,
    description: "일본·한국 인디 메이커가 팀원을 모집하고 서비스를 등록해 랭킹에 오르는 플랫폼. 사용자 서버·운영자 서버·사용자 웹·운영자 웹 4개 저장소 중 서버 쪽을 주로 맡았습니다(커밋 기준 운영자 서버 93/95건, 사용자 서버 127/178건). 현재 서비스는 내려 둔 상태라 링크를 걸지 않았습니다(코드와 화면으로 설명).",
    highlights: [
      "앱 소셜 로그인 보안 — 딥링크를 가로챈 코드만으로는 로그인할 수 없도록 PKCE 방식의 일회용 코드를 쓰고, 코드는 DB에 해시로만 저장, 실패 이유는 알려 주지 않음",
      "동시 요청 처리 — 모집 마감·탈퇴처럼 같은 데이터를 동시에 바꾸는 곳에 락을 걸고 락 순서를 규칙으로 고정, 주기 작업은 락 충돌일 때만 최대 3번 재시도",
      "외부 주소 접속 보호 — 사용자가 입력한 주소를 서버가 열어 보는 기능이라 공인 IP인지 확인한 뒤 그 IP로만 연결해 내부망 접근 차단",
      "업로드 이미지는 형식을 내용으로 판정하고 다시 인코딩해 숨은 데이터 제거",
      "운영자 서버는 사용자 DB를 읽기만 하고 변경은 사용자 서버의 내부 API로만 수행, 같은 요청을 두 번 보내도 한 번만 처리",
      "운영자 웹은 배포 전에 테스트용 가짜 데이터가 섞였는지 자동 검사",
      "Claude Code와 함께 개발했고, 사용자 웹의 후속 기능은 동료가 작성"
    ],
    tech: ["Kotlin", "Spring Boot 3.5", "MySQL", "Flyway", "Testcontainers", "Next.js 16", "React 19", "TanStack Query", "Cloudflare"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: ["/projects/kumiship-d.png"],
    screenshotKind: "desktop" as const,
  },
  {
    symbol: "ROJIROJI",
    title: "로지로지 (Rojiroji) — 일본 식당 리뷰 지도",
    period: "2026.09 ~ 진행 중",
    category: "Mobile App + Web (2인 팀)",
    sector: "Local / Mobile",
    price: "₩ 7,300",
    change: "+19.6%",
    up: true,
    description: "일본 식당을 지도와 카테고리로 찾고 방문 후 리뷰를 남기는 서비스. 앱·웹·서버·운영 콘솔로 이뤄져 있고, 로그인·API 기본 구조·서버 핵심 기능은 동료가 만들었습니다. 커밋 기준 앱 27/105건, 웹 11/187건, 서버 7/142건, 운영 콘솔 3건을 작성했습니다. 현재 웹 사이트에 접속되지 않아 링크를 걸지 않았습니다(앱·서버 코드와 화면으로 설명).",
    highlights: [
      "지도 점 표시(앱) — 가게가 많으면 점으로 가득 차므로 일부만 보여 주되 가게 ID로 정한 규칙을 써서 다시 불러와도 같은 점이 표시, 이름이 겹치면 순위가 낮은 가게의 이름만 숨김",
      "앱 업데이트 배포 — 스토어 심사 없이 업데이트할 때 개발용 서버 주소가 섞이는 문제를 스크립트로 차단, Xcode 새 버전에서 빌드가 깨지는 문제를 패치 스크립트로 해결",
      "없는 가게 주소가 정상(200)으로 응답하던 문제를 서버의 가게 존재 확인 API로 해결해 404 반환, 서버·웹 중 어느 쪽을 먼저 배포해도 안전하게 구성",
      "한국어·일본어 검색 노출(SEO) — 지역 이름의 일본어 표기를 DB·API·웹·운영 콘솔까지 일관되게 추가, 일본어 이름이 없는 지역의 일본어 페이지는 검색에서 제외 (검색 유입 효과는 측정하지 않음)"
    ],
    tech: ["Expo SDK 57", "React Native 0.86", "MapLibre", "EAS", "Next.js 16", "Spring Boot 4.1", "Java 21", "MySQL"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: ["/projects/rojiroji-d.png"],
    screenshotKind: "desktop" as const,
  },
  {
    symbol: "NEWSODDS",
    title: "NEWS·ODDS — 확률로 읽는 시민 뉴스",
    period: "2026.06 ~ 2026.10",
    category: "Web Service (팀 프로젝트)",
    sector: "Media / Web",
    price: "₩ 6,700",
    change: "+14.3%",
    up: true,
    description: "\"시민이 쓰고, 함께 검증하고, 확률로 읽는 뉴스\" — 이슈마다 YES·NO로 답하고 맞힌 만큼 순위가 쌓이는 한국·일본 뉴스 서비스. 프론트(React)·서버(Spring Boot)·운영자 콘솔·기사 생성기(Python)로 이뤄진 팀 프로젝트이고, 제 커밋은 프론트 4건·서버 2건으로 작은 부분만 맡았습니다. 현재 서비스는 내려 둔 상태라 링크를 걸지 않았습니다(코드와 화면으로 설명).",
    highlights: [
      "프론트는 React 19 + Vite + TanStack Query, 한국어·일본어 문구를 react-i18next로 관리하고 키 누락을 테스트가 검사",
      "main 푸시 → GitHub Actions → S3 + CloudFront 자동 배포",
      "광고 슬롯(배너·사각·레일·하단 고정)을 전 화면에 두고 AdSense 슬롯 ID는 빌드 시 비밀값으로 주입, 슬롯이 없으면 자리표시자만 표시",
      "운영자 콘솔(탭 셸)과 심플 에디토리얼 톤의 디자인 토큰(포인트 색 하나)"
    ],
    tech: ["React 19", "Vite", "TanStack Query", "react-i18next", "Spring Boot", "Python", "S3", "CloudFront"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: ["/projects/newsodds-d.png"],
    screenshotKind: "desktop" as const,
  },
  {
    symbol: "PROTOMO",
    title: "프로토모 (Protomo) — 일본 전문가 매칭 마켓",
    period: "2026.10",
    category: "Marketplace (Web + App)",
    sector: "Marketplace / Japan",
    price: "₩ 8,900",
    change: "+31.5%",
    up: true,
    description: "일본 시장용 전문가 매칭 서비스(한국의 \"숨고\"와 같은 형태). 고객이 요청서를 올리면 전문가가 견적을 보내고 채팅·결제·리뷰로 이어지는 마켓플레이스입니다. 웹, Expo 앱, Spring Boot 서버, Kotlin 결제 서버, 운영자 웹·서버를 모두 만들었고 커밋 기준 웹 79/79건, 서버 83/87건, 결제 서버 22/23건, 앱 14/14건입니다. 아직 서비스 공개 전이라 화면은 로컬 개발 환경에서 찍었습니다.",
    highlights: [
      "앱은 웹을 WebView로 띄우고, User-Agent 끝에 앱 버전 토큰을 붙여 웹이 앱 안인지 알아보고 레이아웃·동작을 분기",
      "웹 ↔ 앱 브리지 메시지 형식 정의 — 요청 id·응답 대기·시간 초과, 앱이 먼저 보내는 알림, 푸시 토큰 등록·갱신·삭제 흐름",
      "앱 안에서는 포인트 구매 칸을 숨기고 웹 구매로 안내(앱 스토어 결제 규칙), 3DS 카드 인증은 Stripe.js가 화면 안에서 처리",
      "결제를 별도 Kotlin 서버로 분리하고 웹이 서버 두 곳을 구분해 호출",
      "코드 푸시는 EAS Update, runtimeVersion은 fingerprint 정책으로 관리"
    ],
    tech: ["Next.js 16", "React", "Expo", "React Native", "Spring Boot", "Java", "Kotlin", "Stripe", "Cloudflare"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: ["/projects/protomo-d.png"],
    screenshotKind: "desktop" as const,
  },
  {
    symbol: "OKXBOT",
    title: "LLM 검증형 암호화폐 선물 자동매매 (OKX)",
    period: "2026.08 ~ 2026.09",
    category: "System Engineering",
    sector: "Fintech / AI",
    price: "₩ 9,100",
    change: "+38.2%",
    up: true,
    description: "OKX 무기한 선물을 대상으로, 매매 신호는 코드가 만들고 LLM에게는 거부권만 주는 8단계 자동매매 파이프라인. 방향·손절가·목표가·주문 금액은 모두 코드가 정하고 LLM은 \"이 진입이 유효한가\"만 판단합니다.",
    highlights: [
      "지표 신호가 없으면 LLM을 부르지 않고, LLM이 다른 방향을 말하거나 확신도가 기준 미만이면 진입 취소",
      "진입 판단이 실패하면 진입하지 않고, 보유 중 청산 재평가가 실패하면 강제 청산하지 않고 유지",
      "주문할 때 거래소 브래킷 주문으로 손절·익절을 함께 걸어 거래소가 최후 방어선을 맡도록 구성",
      "하루 실현손실이 한도에 닿으면 신규 진입을 막는 스위치를 SQLite에 기록하고 날짜가 바뀌면 자동 해제",
      "Claude·OpenAI·Ollama·로컬 모델 4종을 같은 인터페이스 뒤에 두고 설정 하나로 전환, 응답 형식이 깨지면 \"진입 안 함\"으로 처리",
      "테스트 464개(30개 파일) — LLM 대신 가짜 응답·예외를 넣어 신호 없음 시 미호출, 방향 불일치 시 취소, 오류 시 미진입을 검증"
    ],
    tech: ["Python 3.12", "asyncio", "httpx", "pandas", "SQLite", "Anthropic SDK", "Ollama", "pytest"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: ["/projects/okx-d.png"],
    screenshotKind: "desktop" as const,
  },
  {
    symbol: "CSLUGG",
    title: "Code Slugger",
    period: "2026.02 ~ 2026.07",
    category: "Mobile Game (B2C)",
    sector: "Consumer / Game",
    price: "₩ 4,200",
    change: "+12.5%",
    up: true,
    description: "회원가입 없이 바로 시작할 수 있는 숫자 추리 게임 앱. 이탈 없는 온보딩, 기기 변경 시에도 데이터 유지, 결제·광고까지 자연스럽게 이어지는 수익화 구조를 갖춘 앱을 App Store에 출시해 운영했습니다.",
    highlights: [
      "Supabase Auth 기반 익명 로그인 — 회원가입 없이 앱 실행 즉시 플레이 가능",
      "8자리 Recovery ID 기반 계정 복구 플로우로 기기 변경·재설치 시에도 연속성 유지",
      "React Query Optimistic Update로 코인 소모·획득·힌트 구매 즉시 반영, 실패 시 자동 롤백",
      "Supabase Edge Function에서 실제 코인 차감 로직 처리로 클라이언트 조작 방지 및 데이터 무결성 확보",
      "720개 후보군에서 이전 결과 기반 불가능한 후보를 제거하는 AI 추리 로직, 평균 4~5회 내 정답 도달",
      "한국어·영어·일본어·번체중국어·스페인어 5개 언어, 라이트/다크/시스템 테마 지원",
      "인앱결제 + 광고를 게임 경제 구조와 연결한 수익화 흐름 구현"
    ],
    tech: ["React Native", "React Query", "Supabase Auth", "PostgreSQL", "Edge Functions", "i18n"],
    link: null,
    appStoreLink: null,
    icon: "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/96/9f/d0/969fd098-adec-5761-a674-6d03dbecb562/Placeholder.mill/230x0w.png",
    screenshots: [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/fc/30/a3/fc30a32c-31b5-3dd7-f45b-d53a21dc4a14/IMG_6859_appstore_1242x2688.png/300x0w.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0a/61/67/0a6167a1-f13f-1948-05fe-ded7da3342e5/IMG_6860_appstore_1242x2688.png/300x0w.png",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/22/2d/60/222d60cb-3aa2-e285-cb3f-38e6566094ba/IMG_6861_appstore_1242x2688.png/300x0w.png",
    ]
  },
  {
    symbol: "CRYPTOBOT",
    title: "암호화폐 자동매매 시스템",
    period: "2025.01 ~ 2025.02",
    category: "System Engineering",
    sector: "Fintech / Infra",
    price: "₩ 7,850",
    change: "+34.7%",
    up: true,
    description: "업비트 실계좌 연동, 24시간 자동 동작하는 암호화폐 자동매매 시스템. 단순 매수·매도가 아닌 시장 판단·리스크 관리·배포 자동화·운영 알림까지 포함한 실운영형 시스템.",
    highlights: [
      "EMA, RSI, MACD, Bollinger Bands, Stochastic RSI 조합 — 시장 상태 판별 후 진입 여부 결정하는 구조 설계",
      "ATR 비율과 볼린저 밴드 폭을 결합한 횡보/추세 구간 판별 추세 필터",
      "최근 20봉 저점 + ATR 기반 동적 손절가 계산, R:R 1:2 기준 익절가 자동 산출",
      "UBMI/UBAI 모니터링으로 급락 시 신규 진입 차단 및 보유 포지션 정리 로직 적용",
      "GitHub Actions + Docker + GCP 자동 배포, Slack 매수/매도/오류 이벤트 및 정기 리포트 전송",
      "과거 캔들 데이터 기반 백테스트 환경 — 수수료·승률·평균 수익·평균 손실 자동 집계"
    ],
    tech: ["Python 3.11", "pandas", "numpy", "ta", "Docker", "GCP", "GitHub Actions"],
    link: null,
    appStoreLink: null,
    icon: null,
    screenshots: null,
  }
];

interface Project {
  symbol: string;
  title: string;
  period: string;
  category: string;
  sector: string;
  price: string;
  change: string;
  up: boolean;
  description: string;
  highlights: string[];
  tech: string[];
  link: string | null;
  appStoreLink: string | null;
  liveLink?: string | null;
  icon: string | null;
  screenshots: string[] | null;
  /** 웹 서비스는 데스크탑 화면 1장을 브라우저 창 모양으로 보여준다. 기본은 휴대폰 화면. */
  screenshotKind?: 'phone' | 'desktop';
}

/** 화면 1~3장을 가운데(main)·좌·우 순서로 배치한다. 3장이면 [1]·[0]·[2] 순서. */
function phoneOrder(shots: string[]): { src: string; role: 'main' | 'left' | 'right' }[] {
  const [first, second, third] = shots;
  if (!first) return [];
  if (third) return [{ src: second, role: 'left' }, { src: first, role: 'main' }, { src: third, role: 'right' }];
  if (second) return [{ src: first, role: 'main' }, { src: second, role: 'right' }];
  return [{ src: first, role: 'main' }];
}

const ProjectCard = ({ project, idx }: { project: Project; idx: number }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: idx * 0.15, duration: 0.7, ease: "easeOut" }}
      className="rounded-2xl overflow-hidden group"
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--hts-border)',
      }}
    >
      {/* Header: stock list row */}
      <div
        className="flex items-center gap-4 px-5 py-3 border-b"
        style={{
          background: 'var(--hts-header)',
          borderColor: 'var(--hts-border)',
        }}
      >
        <span className="font-ticker text-sm font-bold" style={{ color: 'var(--up-color)' }}>
          {project.symbol}
        </span>
        <span className="text-xs flex-1" style={{ color: 'var(--text-muted)' }}>
          {project.sector}
        </span>
        <div className="flex items-center gap-2">
          <span className="font-ticker text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            {project.price}
          </span>
          <span
            className="inline-flex items-center gap-1 font-ticker text-xs font-bold px-2 py-0.5 rounded"
            style={{
              color: project.up ? 'var(--up-color)' : 'var(--down-color)',
              background: project.up ? 'rgba(0,208,132,0.1)' : 'rgba(255,71,87,0.1)',
            }}
          >
            {project.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {project.change}
          </span>
        </div>
      </div>

      {/* Screenshot / Hero area */}
      <div className="h-48 md:h-56 flex items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--surface), var(--card-bg))' }}
      >
        {project.screenshots ? (
          <>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0f1624 0%, #1a1f35 50%, #0d1520 100%)' }} />
            <div className="absolute inset-0 opacity-40" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(0,208,132,0.2) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(255,71,87,0.12) 0%, transparent 60%)' }} />

            {/* App icon */}
            {project.icon && (
              <div className="absolute top-5 left-5 z-20">
                <Image src={project.icon} alt={`${project.title} 앱 아이콘`} width={48} height={48} className="rounded-xl shadow-lg" unoptimized />
              </div>
            )}

            {project.screenshotKind === 'desktop' ? (
              <div className="relative flex items-end justify-center h-full pt-6 pb-0 z-10">
                <div className="relative w-[290px] md:w-[330px] rounded-t-lg overflow-hidden shadow-[0_20px_50px_rgba(0,208,132,0.2)] border border-white/15 border-b-0 group-hover:-translate-y-1 transition-all duration-500">
                  <div className="flex items-center gap-1 px-2 h-4" style={{ background: 'rgba(255,255,255,0.12)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  </div>
                  <Image src={project.screenshots[0]} alt={`${project.title} 데스크탑 화면`} width={1440} height={900} className="w-full aspect-[1440/900] object-cover object-top" unoptimized priority={idx === 0} />
                </div>
              </div>
            ) : (
              <div className="relative flex items-end justify-center gap-3 h-full pt-4 pb-0 z-10">
                {phoneOrder(project.screenshots).map(({ src, role }) => (
                  <div
                    key={`${role}-${src}`}
                    className={
                      role === 'main'
                        ? 'relative w-[100px] shadow-[0_20px_50px_rgba(0,208,132,0.2)] rounded-[12px] overflow-hidden group-hover:-translate-y-1 transition-all duration-500 z-10'
                        : role === 'left'
                          ? 'relative w-[90px] translate-y-4 -rotate-3 shadow-2xl rounded-[12px] overflow-hidden opacity-80 group-hover:opacity-100 group-hover:-rotate-2 group-hover:translate-y-2 transition-all duration-500'
                          : 'relative w-[90px] translate-y-4 rotate-3 shadow-2xl rounded-[12px] overflow-hidden opacity-80 group-hover:opacity-100 group-hover:rotate-2 group-hover:translate-y-2 transition-all duration-500'
                    }
                  >
                    <Image src={src} alt={`${project.title} 화면 ${role === 'main' ? '(대표)' : role === 'left' ? '(왼쪽)' : '(오른쪽)'}`} width={100} height={217} className="w-full aspect-[100/217] object-cover object-top" unoptimized priority={idx === 0 && role === 'main'} />
                  </div>
                ))}
              </div>
            )}

            {project.appStoreLink && (
              <a
                href={project.appStoreLink}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-5 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold backdrop-blur-md transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                App Store
              </a>
            )}
          </>
        ) : (
          <>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0f1624, #1a1f35)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-[50px] group-hover:scale-150 transition-all duration-700" style={{ background: 'rgba(0,208,132,0.15)' }} />
            <Code size={48} className="relative z-10 transition-colors duration-500" style={{ color: 'rgba(0,208,132,0.5)' }} />
          </>
        )}

        {/* Category badge */}
        <div className="absolute top-5 right-5 z-20">
          <span className="px-3 py-1.5 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest font-ticker"
            style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {project.title}
          </h3>
          <span className="flex items-center gap-1.5 text-[11px] font-medium shrink-0 mt-1 font-ticker" style={{ color: 'var(--text-muted)' }}>
            <Calendar size={12} />
            {project.period}
          </span>
        </div>

        <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map(t => (
            <span
              key={t}
              className="text-[10px] uppercase font-bold px-2.5 py-1 rounded font-ticker"
              style={{
                background: 'var(--surface)',
                color: 'var(--text-muted)',
                border: '1px solid var(--surface-border)',
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Expandable highlights */}
        <button
          onClick={() => setExpanded(e => !e)}
          className="flex items-center gap-2 text-xs font-semibold mt-2 transition-colors"
          style={{ color: 'var(--up-color)' }}
        >
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={14} />
          </motion.div>
          {expanded ? '상세 숨기기' : '상세 보기 (종목 분석)'}
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mt-4 space-y-2.5"
            >
              {project.highlights.map((h, i) => (
                <li key={i} className="text-[13px] flex items-start gap-2.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: 'var(--up-color)' }} />
                  {h}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {(project.link || project.liveLink) && (
          <div className="flex items-center gap-6 pt-4 mt-4" style={{ borderTop: '1px solid var(--surface-border)' }}>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold transition-colors w-fit"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Github size={18} /> Source Code
              </a>
            )}
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold transition-colors w-fit"
                style={{ color: 'var(--up-color)' }}
              >
                <ExternalLink size={18} /> 서비스 바로가기
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20"
        >
          {/* HTS header */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-md text-[10px] font-ticker font-bold uppercase tracking-widest"
            style={{
              background: 'var(--hts-header)',
              border: '1px solid var(--hts-border)',
              color: 'var(--text-muted)',
            }}
          >
            <span style={{ color: 'var(--up-color)' }}>■</span>
            포트폴리오 계좌 편입 종목 (Portfolio Holdings)
          </div>
          <h2 className="fluid-h2 font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>아이디어를 현실로 구현한 주요 프로젝트들입니다.</p>
          <p className="mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>※ 카드의 가격·등락률과 &quot;Strong Buy&quot; 같은 등급은 포트폴리오 컨셉용 연출이며 실제 지표가 아닙니다. 실제 성과 수치는 각 설명 안의 숫자(P50/P95 등)입니다.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={project.symbol} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

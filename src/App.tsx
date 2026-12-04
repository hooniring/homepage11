/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Camera, Download, MessageCircle, Palette, RotateCcw, Smile, Upload } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import AnimatedCharacter from './components/AnimatedCharacter';
import { downloadProjectZip } from './utils/downloadProject';

interface StrengthItem {
  number: string;
  keyword: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const STRENGTH_ITEMS: StrengthItem[] = [
  {
    number: '01',
    keyword: '다정한 경청',
    title: '다른 사람 이야기 잘 듣고 소통하기',
    description: '상대방 말 잘 들어주고, 처음 보는 사람하고도 편하게 얘기 잘해요.',
    icon: MessageCircle,
  },
  {
    number: '02',
    keyword: '미술 전공의 손재주',
    title: '손으로 만들고 꾸미기',
    description: '미술 전공이라 손재주가 좀 있어요. 색감 맞추고 예쁘게 꾸미는 거 잘해요.',
    icon: Palette,
  },
  {
    number: '03',
    keyword: '편안한 에너지',
    title: '분위기 유쾌하게 만들기',
    description: '어색한 자리에서도 웃으면서 편하게 분위기 잘 풀어요.',
    icon: Smile,
  },
];

const PHOTO_STORAGE_KEY = 'nayeongzzang_profile_photo_v1';

export default function App() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!photoUrl) {
      try {
        localStorage.removeItem(PHOTO_STORAGE_KEY);
      } catch {
        // 저장소 접근이 제한된 환경에서는 무시합니다.
      }
      return;
    }

    if (photoUrl.startsWith('data:')) {
      try {
        localStorage.setItem(PHOTO_STORAGE_KEY, photoUrl);
      } catch {
        // 용량이 커서 저장소에 담기지 않아도 현재 화면에서는 정상 표시됩니다.
      }
    }
  }, [photoUrl]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('이미지 파일만 첨부할 수 있어요.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
      }
    };
    reader.onerror = () => {
      setUploadError('사진을 불러오는 중 문제가 생겼어요. 다시 시도해 주세요.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDrop = (event: React.DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  };

  const handleDragOver = (event: React.DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const clearPhoto = () => {
    setPhotoUrl(null);
    setUploadError(null);
  };

  const handleDownloadProject = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await downloadProjectZip();
    } catch {
      setDownloadError('압축 파일을 만드는 중 문제가 생겼어요. 다시 시도해 주세요.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#F7F9FC] text-[#1A2330] selection:bg-[#DCE9F5] selection:text-[#1F3A52]">
        {/* 시원하고 산뜻한 블루 미스트 배경 그라데이션 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_at_top_left,_rgba(218,232,245,0.85),_transparent_58%),radial-gradient(ellipse_at_top_right,_rgba(221,238,243,0.8),_transparent_55%)]"
        />

        <main className="relative mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16 lg:py-22">
          {/* 맨 위: 동그란 캐릭터/사진 칸 + 이름 + 한마디 */}
          <section aria-labelledby="profile-name">
            <div className="flex flex-col items-center gap-10 md:flex-row md:items-center md:gap-14">
              {/* 동그란 자리: 움직이는 미소 캐릭터 (사진 첨부도 가능) */}
              <div className="flex shrink-0 flex-col items-center gap-3.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="프로필 사진 파일 선택"
                />

                <div className="relative rounded-full p-2 ring-1 ring-[#D1DCE8]">
                  <button
                    type="button"
                    onClick={openFilePicker}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    aria-label={photoUrl ? '프로필 사진 바꾸기' : '내 사진 첨부하기'}
                    className={`group relative flex h-44 w-44 cursor-pointer items-center justify-center overflow-hidden rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B7299] sm:h-52 sm:w-52 ${
                      isDragging
                        ? 'ring-2 ring-[#4B7299] bg-[#E5EEF6]'
                        : 'bg-[#EDF3F8]'
                    }`}
                  >
                    {photoUrl ? (
                      <img
                        src={photoUrl}
                        alt="나영짱 프로필 사진"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <AnimatedCharacter />
                    )}

                    <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#1A2330]/45 text-base font-semibold text-[#F7F9FC] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Camera className="h-6 w-6" aria-hidden={true} />
                      <span>{photoUrl ? '사진 바꾸기' : '내 사진 넣기'}</span>
                    </span>
                  </button>
                </div>

                <div className="flex min-h-[44px] items-center gap-2">
                  <button
                    type="button"
                    onClick={openFilePicker}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold text-[#3E6589] transition-colors duration-150 hover:bg-[#E5EEF6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B7299] whitespace-nowrap shrink-0"
                  >
                    <Upload className="h-4 w-4" aria-hidden={true} />
                    <span>{photoUrl ? '사진 바꾸기' : '사진 첨부'}</span>
                  </button>

                  {photoUrl && (
                    <button
                      type="button"
                      onClick={clearPhoto}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold text-[#677D94] transition-colors duration-150 hover:bg-[#E9EFF6] hover:text-[#1A2330] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B7299] whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden={true} />
                      <span>캐릭터 보기</span>
                    </button>
                  )}
                </div>

              {uploadError && (
                <p role="alert" className="text-sm font-medium text-[#B84A4A]">
                  {uploadError}
                </p>
              )}
            </div>

            {/* 이름과 한마디 */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-base font-medium text-[#5E7085] sm:text-lg">
                한 장의 무드보드
                <span className="mx-2.5 text-[#BDCADB]" aria-hidden="true">
                  ·
                </span>
                미술 전공
              </p>

              <h1
                id="profile-name"
                className="mt-2 font-sans text-5xl font-bold tracking-[-0.03em] text-[#1A2330] sm:text-6xl lg:text-7xl"
                style={{ textWrap: 'balance' }}
              >
                나영짱
              </h1>

              <blockquote className="mt-7 text-xl leading-relaxed font-medium tracking-[-0.015em] text-[#2F3D4E] sm:text-2xl lg:text-[26px] lg:leading-[1.65]">
                <span
                  aria-hidden="true"
                  className="mr-1 font-serif text-2xl text-[#4B7299] sm:text-3xl"
                >
                  “
                </span>
                어려워 보여도 일단 해보는 편이에요. 오늘 배운 AI도 재밌게 내 걸로 만들어 볼게요!
                <span
                  aria-hidden="true"
                  className="ml-1 font-serif text-2xl text-[#4B7299] sm:text-3xl"
                >
                  ”
                </span>
              </blockquote>
            </div>
          </div>
        </section>

        {/* 가운데: 네모 상자 없이 깔끔한 아이콘과 큰 글씨로 구성한 잘하는 일 3가지 */}
        <section
          aria-labelledby="strengths-heading"
          className="mt-16 border-t border-[#DCE4EE] pt-12 sm:mt-20 sm:pt-14"
        >
          <div className="mb-10 flex items-baseline justify-between">
            <h2
              id="strengths-heading"
              className="text-2xl font-bold tracking-[-0.025em] text-[#1A2330] sm:text-3xl"
            >
              잘하는 일 3가지
            </h2>
            <span className="text-base font-medium text-[#5E7085] whitespace-nowrap shrink-0">
              나영짱의 색깔
            </span>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {STRENGTH_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="flex flex-col border-t border-[#C8D6E5] pt-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm font-semibold tracking-[-0.01em] text-[#5E7085]">
                      <span className="tabular-nums text-[#4B7299]">{item.number}</span>
                      <span aria-hidden="true" className="text-[#C2CFDD]">
                        ·
                      </span>
                      <span>{item.keyword}</span>
                    </div>
                    <Icon
                      className="h-6 w-6 stroke-[1.7] text-[#4B7299]"
                      aria-hidden={true}
                    />
                  </div>

                  <h3 className="mt-5 text-xl leading-snug font-bold tracking-[-0.02em] text-[#1A2330] sm:text-[22px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-lg leading-[1.8] font-normal tracking-[-0.01em] text-[#445466]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 아래: 하고 싶은 일 */}
        <section
          aria-labelledby="goals-heading"
          className="mt-16 border-t border-[#DCE4EE] pt-12 sm:mt-20 sm:pt-14"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-8">
            <div className="md:col-span-3">
              <p className="text-base font-semibold text-[#4B7299]">
                앞으로의 방향
              </p>
              <h2
                id="goals-heading"
                className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#1A2330] sm:text-3xl"
              >
                하고 싶은 일
              </h2>
            </div>

            <div className="md:col-span-9">
              <p className="text-xl leading-[1.85] font-medium tracking-[-0.015em] text-[#273342] sm:text-[22px] sm:leading-[1.9]">
                <span className="block">
                  사람들이랑 얘기하고 꼼꼼하게 챙겨주는 일을 하고 싶어요.
                </span>
                <span className="mt-1 block">
                  이번에 배우는 AI도 어렵게만 생각하지 않고, 일할 때 바로 써먹어 보려고요.
                </span>
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#E4EAF2] pt-8 sm:flex-row">
          <p className="text-base font-medium text-[#708297]">
            나영짱의 한 장 자기소개
          </p>

          <div className="flex flex-col items-center gap-2 sm:items-end">
            <button
              type="button"
              onClick={handleDownloadProject}
              disabled={isDownloading}
              aria-label="전체 프로젝트 파일 압축 다운로드"
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold text-[#3E6589] transition-colors duration-150 hover:bg-[#E5EEF6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B7299] disabled:cursor-wait disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden={true} />
              <span>{isDownloading ? '압축 파일 준비 중...' : '전체 파일 다운로드'}</span>
            </button>

            {downloadError && (
              <p role="alert" className="text-sm font-medium text-[#B84A4A]">
                {downloadError}
              </p>
            )}
          </div>
        </footer>
      </main>
    </div>
    </MotionConfig>
  );
}

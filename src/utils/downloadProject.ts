import JSZip from 'jszip';

const rootFiles = import.meta.glob(
  [
    '/index.html',
    '/package.json',
    '/tsconfig.json',
    '/vite.config.ts',
    '/metadata.json',
  ],
  {
    query: '?raw',
    import: 'default',
    eager: true,
  },
) as Record<string, string>;

const sourceFiles = import.meta.glob(
  ['/src/**/*.ts', '/src/**/*.tsx', '/src/**/*.css'],
  {
    query: '?raw',
    import: 'default',
    eager: true,
  },
) as Record<string, string>;

const README_CONTENT = `# 나영짱 자기소개 페이지

다른 웹 서버에 올릴 수 있도록 전체 프로젝트 파일이 담겨 있습니다.

## 웹 서버에 올리는 방법

### 1. Vercel / Netlify / Cloudflare Pages 등에 바로 배포할 때
- 압축을 푼 폴더를 그대로 업로드하거나 Git 저장소에 올리면 자동으로 빌드되어 배포됩니다.
- 빌드 명령어: \`npm run build\`
- 출력 폴더: \`dist\`

### 2. 일반 웹 서버(Apache, Nginx, 카페24 등)에 올릴 때
1. 터미널에서 압축을 푼 폴더로 이동합니다.
2. \`npm install\` 을 실행해 필요한 패키지를 설치합니다.
3. \`npm run build\` 를 실행합니다.
4. 생성된 \`dist\` 폴더 안의 파일들을 웹 서버의 루트 폴더에 업로드합니다.
`;

export async function downloadProjectZip(): Promise<void> {
  const zip = new JSZip();

  const allFiles: Record<string, string> = {
    ...rootFiles,
    ...sourceFiles,
  };

  for (const [rawPath, content] of Object.entries(allFiles)) {
    const cleanPath = rawPath.replace(/^\/+/, '');
    if (cleanPath && typeof content === 'string') {
      zip.file(cleanPath, content);
    }
  }

  zip.file('README.md', README_CONTENT);

  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '나영짱-자기소개-전체파일.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

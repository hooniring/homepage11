import { motion } from 'motion/react';

export default function AnimatedCharacter() {
  return (
    <svg
      viewBox="0 0 220 220"
      className="h-full w-full select-none"
      role="img"
      aria-label="미소 지으며 인사하는 나영짱 캐릭터"
    >
      <defs>
        <radialGradient id="char-sky-bg" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#F4F8FD" />
          <stop offset="65%" stopColor="#E4EEF8" />
          <stop offset="100%" stopColor="#D5E4F2" />
        </radialGradient>
        <clipPath id="char-circle-clip">
          <circle cx="110" cy="110" r="110" />
        </clipPath>
      </defs>

      <g clipPath="url(#char-circle-clip)">
        {/* 시원하고 부드러운 블루 배경 */}
        <rect width="220" height="220" fill="url(#char-sky-bg)" />

        {/* 천천히 흐르는 구름 장식 */}
        <motion.g
          animate={{ x: [-6, 8, -6] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.7"
        >
          <path
            d="M22 66C22 60.5 26.5 56 32 56C34 56 35.9 56.6 37.4 57.6C39.2 53.6 43.2 51 47.8 51C54.1 51 59.2 56.1 59.2 62.4C59.2 62.7 59.2 63 59.1 63.3C62.2 64.1 64.5 66.9 64.5 70.2C64.5 74.1 61.3 77.3 57.4 77.3H28.5C24.9 77.3 22 74.4 22 70.8Z"
            fill="#FFFFFF"
          />
        </motion.g>

        <motion.g
          animate={{ x: [6, -7, 6] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.65"
        >
          <path
            d="M158 50C158 46.1 161.1 43 165 43C166.4 43 167.7 43.4 168.8 44.1C170.2 41.3 173.1 39.4 176.4 39.4C181 39.4 184.7 43.1 184.7 47.7C184.7 47.9 184.7 48.2 184.6 48.4C187 49 188.7 51.1 188.7 53.6C188.7 56.6 186.3 59 183.3 59H162.8C160.1 59 158 56.9 158 54.2Z"
            fill="#FFFFFF"
          />
        </motion.g>

        {/* 은은하게 반짝이는 별빛 */}
        <motion.path
          d="M46 112L48.2 117.8L54 120L48.2 122.2L46 128L43.8 122.2L38 120L43.8 117.8Z"
          fill="#8BB0D4"
          animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '46px 120px' }}
        />
        <motion.path
          d="M174 88L175.8 92.6L180.4 94.4L175.8 96.2L174 100.8L172.2 96.2L167.6 94.4L172.2 92.6Z"
          fill="#6C94BA"
          animate={{ scale: [1, 0.78, 1], opacity: [0.8, 0.4, 0.8] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          style={{ transformOrigin: '174px 94.4px' }}
        />

        {/* 전체 캐릭터 숨쉬기 모션 */}
        <motion.g
          animate={{ y: [0, -3.5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* 뒷머리 */}
          <path
            d="M62 104C58 134 62 162 72 174H148C158 162 162 134 158 104C154 70 135 50 110 50C85 50 66 70 62 104Z"
            fill="#273242"
          />

          {/* 니트 상의 & 카라 */}
          <path
            d="M52 224C54 180 74 162 110 162C146 162 166 180 168 224H52Z"
            fill="#6E94BA"
          />
          {/* 부드러운 니트 텍스처 선 */}
          <path
            d="M74 186C74 202 74 214 74 224M146 186C146 202 146 214 146 224"
            stroke="#5C82A8"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* 둥근 흰색 카라 */}
          <path
            d="M84 163C88 175 100 181 110 172C120 181 132 175 136 163C128 159 120 158 110 158C100 158 92 159 84 163Z"
            fill="#F7FAFD"
          />

          {/* 목 */}
          <rect x="98" y="138" width="24" height="26" rx="12" fill="#F9DFCC" />
          <path d="M98 145C104 151 116 151 122 145" fill="#F0CCB3" />

          {/* 인사하며 흔드는 오른손 */}
          <motion.g
            animate={{ rotate: [-8, 14, -8] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '158px 186px' }}
          >
            {/* 팔 소매 */}
            <path
              d="M150 186C162 176 172 166 176 152"
              stroke="#6E94BA"
              strokeWidth="19"
              strokeLinecap="round"
            />
            {/* 손바닥 */}
            <circle cx="177" cy="147" r="10.5" fill="#FCE7D6" />
            {/* 귀여운 엄지 */}
            <ellipse cx="169" cy="149" rx="4" ry="5.5" transform="rotate(-25 169 149)" fill="#FCE7D6" />
          </motion.g>

          {/* 왼손 & 작은 붓 포인트 */}
          <motion.g
            animate={{ rotate: [2, -4, 2] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '62px 190px' }}
          >
            <path
              d="M70 186C58 190 50 198 48 210"
              stroke="#6E94BA"
              strokeWidth="18"
              strokeLinecap="round"
            />
            {/* 작은 붓 */}
            <line
              x1="44"
              y1="204"
              x2="64"
              y2="162"
              stroke="#C49A76"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M62 164L67 154C70 156 71 160 68 164Z"
              fill="#4B7299"
            />
            <circle cx="48" cy="197" r="9.5" fill="#FCE7D6" />
          </motion.g>

          {/* 머리 & 표정 (살짝 고개 갸웃 모션) */}
          <motion.g
            animate={{ rotate: [-1.6, 1.8, -1.6] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '110px 144px' }}
          >
            {/* 귀 */}
            <circle cx="70" cy="112" r="8.5" fill="#F7D8C3" />
            <circle cx="150" cy="112" r="8.5" fill="#F7D8C3" />
            {/* 작은 파스텔 블루 귀걸이 */}
            <circle cx="70" cy="120" r="2.6" fill="#4B7299" />
            <circle cx="150" cy="120" r="2.6" fill="#4B7299" />

            {/* 얼굴형 */}
            <path
              d="M72 103C72 78 88 64 110 64C132 64 148 78 148 103C148 128 131 146 110 146C89 146 72 128 72 103Z"
              fill="#FCE7D6"
            />

            {/* 볼터치 */}
            <motion.ellipse
              cx="84"
              cy="118"
              rx="8.5"
              ry="4.8"
              fill="#F2A3A5"
              animate={{ opacity: [0.45, 0.72, 0.45] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.ellipse
              cx="136"
              cy="118"
              rx="8.5"
              ry="4.8"
              fill="#F2A3A5"
              animate={{ opacity: [0.45, 0.72, 0.45] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* 눈썹 */}
            <path
              d="M84 95C88 92 94 92 98 94.5"
              stroke="#2D394A"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M122 94.5C126 92 132 92 136 95"
              stroke="#2D394A"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />

            {/* 눈 (자연스러운 눈 깜박임) */}
            <motion.g
              animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                times: [0, 0.46, 0.5, 0.54, 1],
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '110px 107px' }}
            >
              {/* 왼쪽 눈 */}
              <circle cx="91" cy="107" r="4.6" fill="#232E3D" />
              <circle cx="92.5" cy="105.4" r="1.5" fill="#FFFFFF" />
              {/* 오른쪽 눈 */}
              <circle cx="129" cy="107" r="4.6" fill="#232E3D" />
              <circle cx="130.5" cy="105.4" r="1.5" fill="#FFFFFF" />
            </motion.g>

            {/* 동그란 안경 */}
            <g>
              {/* 왼쪽 렌즈 & 프레임 */}
              <circle
                cx="91"
                cy="107"
                r="13.5"
                fill="#FFFFFF"
                fillOpacity="0.2"
                stroke="#364659"
                strokeWidth="2.3"
              />
              {/* 오른쪽 렌즈 & 프레임 */}
              <circle
                cx="129"
                cy="107"
                r="13.5"
                fill="#FFFFFF"
                fillOpacity="0.2"
                stroke="#364659"
                strokeWidth="2.3"
              />
              {/* 안경 브릿지 & 다리 */}
              <path
                d="M104.5 106.5C108 104.2 112 104.2 115.5 106.5"
                stroke="#364659"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M77.5 106L72 105M142.5 106L148 105"
                stroke="#364659"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* 은은한 렌즈 빛 반사 */}
              <path
                d="M83 101.5L87.5 97M121 101.5L125.5 97"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.65"
              />
            </g>

            {/* 코 */}
            <path
              d="M109 112.5C109 114.2 110.2 115 111.5 115"
              stroke="#DFB398"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* 환하게 미소 짓는 입 */}
            <path
              d="M100 122C104 128 116 128 120 122"
              stroke="#C96B6B"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M103 123.2C106.5 127.5 113.5 127.5 117 123.2Z"
              fill="#E58B8B"
              opacity="0.7"
            />

            {/* 앞머리 & 옆머리 */}
            <path
              d="M68 96C68 68 86 52 110 52C134 52 152 68 152 96C146 86 138 78 128 77C123 86 114 91 103 91C94 91 87 86 84 79C77 83 72 89 68 96Z"
              fill="#273242"
            />
            <path
              d="M72 92C70 104 71 118 75 127C77 115 77 104 78 94Z"
              fill="#273242"
            />
            <path
              d="M148 92C150 104 149 118 145 127C143 115 143 104 142 94Z"
              fill="#273242"
            />

            {/* 미술 전공 느낌의 시원한 블루 베레모 */}
            <path
              d="M72 68C76 46 98 37 122 41C144 45 154 58 149 71C134 64 90 62 72 68Z"
              fill="#4B7299"
            />
            <path
              d="M114 39C115 35 119 34 122 36"
              stroke="#3B5C7E"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M71 69C92 61 132 62 150 71"
              stroke="#3B5C7E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </motion.g>
        </motion.g>
      </g>
    </svg>
  );
}

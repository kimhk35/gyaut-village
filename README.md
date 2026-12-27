# 갸웃마을 (Tilt Village)

유치원부터 고등학교까지, 한 학기 동안 함께 갸웃하며 배우는 AI 리터러시 수업입니다. 진짜 AI에 연결하지 않으며, 학생이 적은 글은 각자의 기기에만 남습니다.

## 바로 열기
- `갸웃마을-수업.html`: 17주 수업판. 3D 마을, 차시 활동 600가지, 소개 영상이 파일 하나에 들어 있습니다.
- `갸웃마을.html`: 먼저 만든 활동 110가지 판
- `갸웃마을-예고편.mp4`(72초), `갸웃마을-티저.mp4`(46초)

내려받은 뒤 두 번 누르면 브라우저에서 열립니다. 인터넷 주소는 https://literacy.mathmckay.kr 입니다(`course/web.mjs`가 웹판을 만들고 공개 저장소의 gh-pages 가지에 올립니다).

## 원본
- `course/`: 수업판 원본. `tales.js`는 초3~6 마을 사건의 글, 놀이는 `village3d/games.js`. 초1~2는 글 `tales1.js`, 놀이 `village3d/games1.js`(틀은 `stage.js`, 셈은 `logic.mjs`), `world.js`는 OECD·유럽연합 AI 리터러시 기준(2026, CC BY 4.0)을 참고해 새로 재구성한 교실 활동 57가지. `course/village3d/`는 실시간 3D 마을(three.js)
- 유치원 놀이: 글 `course/tales0.js`, 놀이 `course/village3d/games2.js`. 덤 수업 둘(13 스스로 일하는 AI, 14 마을 지식 지도)은 다섯 수준 모두 `course/plus.js`와 `course/village3d/games3.js`에 있고, 17주 시간표와 따로 연다(`#학교급/plus`).
- 중학교 놀이: 글 `course/tales2.js`, 놀이 `course/village3d/games4.js`(자료는 `units`의 실험, 셈은 `core.js`를 그대로 씁니다).
- 고등학교 놀이: 글 `course/tales3.js`, 놀이 `course/village3d/games5.js`(휴대폰에서는 화면판과 같은 내용을 위쪽에 글로 보여 줍니다).
- 나에게 맞게: `course/fit.js`(글자 크기, 읽어 주기, 또렷한 색, 움직임 줄이기, 번호 단추로 마을 놀이 하기, 단추 하나로 하기). 쉬운 길: `course/easy.js`(초3~6과 화면), `easy1.js`(유치원, 초1~2), `easy2.js`(중·고). 점검은 `course/easy.walk.mjs`를 `path`, `one`, `fit`, 그리고 `lv <학교급>`으로 나란히 돌립니다. 마을 놀이는 `course/games.walk.mjs`를 `LIST=1`(번호 단추만)이나 `SCAN=1`(스페이스 하나만)로 돌려 봅니다.
- `src/`: 110가지 판 원본과 그림, 글꼴
- `teaser/`: 영상을 만드는 코드와 3D 부품
- `art-src/`: 그림 원본

## 다시 만들기
```
node course/village3d/build.mjs   # 3D 마을을 고쳤을 때
node course/build.mjs             # 묶고 끝까지 해 보는 자동 점검
node --test course/check.test.mjs # 내용 점검
node course/games.walk.mjs         # 걸어 다니는 놀이 열한 개를 끝까지 해 보기 (2차시는 play.walk.mjs)
node course/play.walk.mjs          # 걸어 다니며 하는 2차시 놀이를 끝까지 해 보기
node course/games.walk.mjs - 1,2,3,4,5,6,7,8,9,10,11,12 s1   # 초1~2학년 놀이 열두 개를 끝까지 해 보기
node course/games.walk.mjs - 1,2,3,4,5,6,7,8,9,10,11,12 seed   # 유치원 놀이
node course/games.walk.mjs - 1,2,3,4,5,6,7,8,9,10,11,12 b   # 중학교 놀이
node course/games.walk.mjs - 1,2,3,4,5,6,7,8,9,10,11,12 f   # 고등학교 놀이
node course/games.walk.mjs - 13,14 b   # 덤 수업(seed, s1, s2, b, f). 한꺼번에 여러 개를 돌리면 느려져 시간 초과가 난다
```
묶는 도구(vite, three, playwright-core)는 옆 프로젝트 `P04-게임존(Game Zone)`의 `node_modules`를 빌려 씁니다. 글꼴 줄이기에는 Python의 fonttools가 필요합니다.

## 모든 활동의 안내판

활동마다 맨 위에 할 일, 하는 법, 끝나는 때가 나온다. 글은 `course/todo.js`(실험, 점검, 더 해 보기)와 `course/aims.js`(놀이)에 있다. 빠지면 `node --test course/check.test.mjs`가 알려 준다.

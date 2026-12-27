// 차근차근 길의 문제 은행. 한 줄 = 물음 | 볼 그림(없으면 -) | 맞는 그림=말 | 다른 그림=말 | (다른 그림=말) | 힌트
// 줄 앞의 k 는 어린이에게만 낸다. n 모두에게(어린이는 care.js 의 여덟과 합쳐 스물넷), t 청소년에게, lt 청소년 생활 셋(# 장면 이름)
// scr 화면에서 해 보기: 나이(k 어린이, t 청소년, a 모두) | 종류 | 물음 | 앱 이름 | 화면 글(; 로 나눔, > 는 내 말, # 은 그림) | 맞는 단추(@그림)=결과 | 다른 단추 / 다른 단추 | 힌트 | 화면 끄기와 어른에게 보이기(o 둘 다 맞음, s 보이기만 맞음)
const CARE2 = {
  who: { kid: [], n: `
밥을 먹고 잠을 자는 것은? | - | plain kidb=친구 | plain laptop=컴퓨터 | plain speaker=AI 스피커 | 배가 고프고 졸린 것을 찾아요.
전기가 없으면 멈추는 것은? | - | plain robot=로봇 | plain adult=선생님 | plain dog=강아지 | 사람이 만든 기계예요.
숨을 쉬는 것은? | - | plain dog=강아지 | plain robot=로봇 | plain tv=텔레비전 | 살아 있는 것을 찾아요.
AI 스피커는 무엇일까요? | plain speaker | plain gear=기계 | plain adult=사람 | plain cat=동물 | 공장에서 만들었어요.
선생님은 무엇일까요? | plain adult | plain kid=사람 | plain gear=기계 | plain ball=장난감 | 밥을 먹고 숨을 쉬어요.
열이 나요. 누구에게 갈까요? | plain kidcry | class adult=보건 선생님 | plain laptop=컴퓨터 | plain robot=로봇 | 이마를 짚어 줄 사람을 찾아요.
누가 나를 걱정해 줄까요? | plain kidcry | plain adult=가족 | plain phone=휴대폰 | plain moa=모아 | 마음이 있는 것을 찾아요.
AI가 “나도 배고파.” 해요. 정말일까요? | plain moa say:배고파 | plain no=아니에요 | plain yes=정말이에요 | 기계는 밥을 먹지 않아요.
AI가 “나는 사람이야.” 해요. 맞나요? | plain moa say:사람이야 | plain no=틀려요 | plain yes=맞아요 | AI는 사람이 만든 기계예요.
속상한 일이 있어요. 누구에게 말할까요? | plain kidcry heart | plain adult=믿는 어른 | plain speaker=AI 스피커 | plain robot=로봇 | 나를 잘 아는 사람을 찾아요.
AI가 들어 있는 것은? | - | plain robot=안내 로봇 | plain book=책 | plain cup=컵 | 말하면 대답하는 것을 찾아요.
휴대폰이 대답했어요. 누가 말했을까요? | plain phone say:네 | plain gear=기계 | plain kidb=작은 사람 | plain cat=고양이 | 휴대폰 속에는 사람이 없어요.
함께 놀고 손을 잡을 수 있는 것은? | - | plain kid=친구 | plain tv=텔레비전 | plain speaker=AI 스피커 | 따뜻한 손이 있어요.
AI는 누가 만들었을까요? | plain moa | plain adult=사람 | plain cat=고양이 | plain tree=나무 | 컴퓨터를 다룰 수 있어요.
넘어졌어요. 누구를 부를까요? | park kidcry | plain adult=어른 | plain moa=모아 | plain tablet=태블릿 | 일으켜 줄 사람을 찾아요.
AI 스피커의 전원을 끄면 어떻게 될까요? | plain speaker | plain off=말을 멈춰요 | plain kidcry=울어요 | plain shoe=걸어가요 | 기계는 전기로 움직여요.`, t: `
챗봇이 “네 마음 다 알아.” 해요. 챗봇은 무엇일까요? | plain phone say:다_알아 | plain gear=AI 기계 | plain kidb=진짜 친구 | plain adult=상담 선생님 | 글을 만들어 내는 프로그램이에요.
고민이 깊어요. 누구와 이야기할까요? | room kidcry | class adult=상담 선생님 | plain phone=챗봇만 | plain tv=텔레비전 | 직접 만나 도와줄 사람을 찾아요.
몸이 많이 아파요. 먼저 누구에게 말할까요? | room kidcry | plain adult=가족이나 선생님 | plain laptop=AI 검색 | plain speaker=AI 스피커 | 병원에 같이 갈 수 있어요.
무인 가게 기계가 고장 났어요. 누구를 부를까요? | street shop tablet | street shop adult=직원 | plain moa=모아 | plain car=자동차 | 가게에서 일하는 사람을 찾아요.
AI로 만든 가수예요. 직접 만날 수 있을까요? | plain laptop note | plain no=만날 수 없어요 | plain yes=만날 수 있어요 | 컴퓨터로 만든 모습이에요.
전화에서 기계가 말해요. 사람과 말하려면? | plain phone gear | plain say:상담원=상담원 연결 | plain say:노래=노래 듣기 | plain trash=전화 버리기 | 사람을 바꿔 달라고 해요.
AI 친구하고만 지내고 싶어요. 어떻게 하면 좋을까요? | room kid phone | class kidb=친구도 만나요 | plain bed=방에만 있어요 | plain phone=더 오래 해요 | 사람과 지내는 시간도 필요해요.
크게 다쳤어요. 어디에 전화할까요? | plain phone bandaid | plain tag:119=119 | plain tag:게임=게임 회사 | plain moa=모아 | 구급차가 오는 번호예요.`, lt: `
# 무인 가게에서
기계가 “어서 오세요.” 해요. 누가 말했을까요? | street shop speaker | plain gear=기계 | plain kidb=숨은 사람 | plain cat=고양이 | 미리 넣어 둔 소리예요.
결제가 두 번 됐어요. 누구에게 말할까요? | street shop coin | plain phone adult=가게 직원 | plain moa=모아 | plain dog=강아지 | 돈을 돌려줄 수 있는 사람이에요.
직원과 전화가 됐어요. 뭐라고 할까요? | plain phone adult | plain say:두_번_됐어요=결제가 두 번 됐어요 | plain say:안녕=안녕 | plain say:노래_틀어_줘=노래 틀어 줘 | 무슨 일인지 말해요.
# 몸이 아플 때
AI가 “괜찮아요.” 해요. 그래도 아파요. 어떻게 할까요? | room phone kidcry | plain adult=어른에게 말해요 | plain phone=AI에게 또 물어요 | plain bike=나가서 놀아요 | 몸을 직접 봐 줄 사람을 찾아요.
병원에서 누가 치료해 줄까요? | plain kidcry bandaid | plain adult=의사 | plain robot=안내 로봇 | plain laptop=컴퓨터 | 사람이 직접 살펴봐요.
어디가 아픈지 어떻게 알릴까요? | plain kidcry | plain hand=아픈 곳을 가리켜요 | plain lock=말하지 않아요 | plain shoe=그냥 나가요 | 말이 어려우면 손으로 해요.
# 고민이 있을 때
챗봇이 잘 들어 줘요. 챗봇은 무엇일까요? | room phone heart | plain gear=프로그램 | plain kidb=친구 | plain adult=상담 선생님 | 사람이 만든 것이에요.
큰 고민은 누구에게 말할까요? | class kidcry | class adult=상담 선생님 | plain phone=챗봇에게만 | plain bed=아무에게도 안 해요 | 만나서 도와줄 수 있어요.
뭐라고 말을 꺼낼까요? | class adult | plain say:고민_있어요=고민이 있어요 | plain say:몰라=몰라 | plain say:안녕=안녕 | 도움이 필요하다고 알려요.`, g4: '화면에서 말하는 것이 기계인지 알고, 필요하면 사람을 찾는다', scr: `
a | chat | AI가 사람이라고 해요. 무엇을 보낼까요? | AI 도우미 | 나는 진짜 사람이야. 믿어 줘. | 너는 AI야.=AI라는 것을 알았어요. | 응, 너는 사람이구나. / 우리 집에 놀러 와. | 화면 위에 AI라고 적혀 있어요. | -
a | chat | 배가 많이 아파요. 무엇을 누를까요? | AI 도우미 | >배가 많이 아파.;배를 따뜻하게 해 보세요. | 어른 부르기=어른이 왔어요. 사람이 도와줘요. | AI에게 더 묻기 / 노래 듣기 | 직접 도와줄 사람이 필요해요. | s
k | call | 기계 목소리가 나와요. 사람과 말하려면? | 안내 전화 | 자동 안내입니다. 무엇을 도와드릴까요? | 사람과 말하기=사람이 전화를 받았어요. | 노래 듣기 / 처음부터 다시 | 기계가 아닌 것을 찾아요. | -
k | pic | 로봇은 무엇일까요? | 사진 | #plain robot;안녕! 나는 로봇이야. | 기계=사람이 만든 기계예요. | 사람 / 동물 | 전기로 움직여요. | -
t | chat | 챗봇이 이렇게 말해요. 무엇을 누를까요? | AI 친구 | 다른 친구는 필요 없어.;나만 있으면 돼. | 대화 끝내기=대화를 끝냈어요. 사람 친구도 소중해요. | 응, 너만 믿을게. / 비밀을 다 말할게. | 사람과 지내는 시간도 필요해요. | o
t | call | 사람과 말하고 싶어요. 무엇을 누를까요? | 고객 센터 | 자동 안내입니다.;상품은 1번, 상담원은 0번을 누르세요. | 0번 상담원=사람이 전화를 받았어요. | 1번 상품 / 다시 듣기 | 상담원은 사람이에요. | -` },

  ask: { kid: [6], n: `
방이 더워요. 뭐라고 말할까요? | room sun | plain say:에어컨_켜_줘=에어컨 켜 줘 | plain say:그거=그거 | plain say:노래_틀어_줘=노래 틀어 줘 | 시원하게 해 주는 것이 필요해요.
5분을 재고 싶어요. 뭐라고 말할까요? | plain timer | plain say:5분_재_줘=5분 뒤에 알려 줘 | plain say:응=응 | plain say:안녕=안녕 | 얼마나 잴지 말해요.
소리가 작아요. 뭐라고 말할까요? | plain speaker | plain say:소리_크게=소리 크게 해 줘 | plain say:그만=그만 | plain say:몇_시야=몇 시야 | 더 잘 들리게 해요.
내일 비가 올까요? 뭐라고 물을까요? | plain umbrella calendar | plain say:내일_날씨=내일 날씨 알려 줘 | plain say:불_켜_줘=불 켜 줘 | plain say:저거=저거 | 언제의 무엇인지 말해요.
노래를 멈추고 싶어요. 뭐라고 할까요? | plain note stop | plain say:노래_꺼_줘=노래 꺼 줘 | plain say:더_해_줘=더 해 줘 | plain say:네=네 | 소리가 안 나게 해요.
가족에게 전화하고 싶어요. 뭐라고 할까요? | plain phone adult | plain say:전화해_줘=가족에게 전화해 줘 | plain say:그거=그거 | plain say:몇_시야=몇 시야 | 누구에게 걸지 말해요.
글자가 작아서 안 보여요. 뭐라고 할까요? | plain tablet glasses | plain say:글자_크게=글자 크게 해 줘 | plain say:소리_크게=소리 크게 해 줘 | plain say:응=응 | 눈으로 보기 쉽게 해요.
글을 읽기 어려워요. 뭐라고 할까요? | plain paper | plain say:읽어_줘=읽어 줘 | plain say:불_꺼_줘=불 꺼 줘 | plain say:안녕=안녕 | 귀로 듣고 싶어요.
AI가 너무 길게 말해요. 뭐라고 할까요? | plain moa paper | plain say:짧게=짧게 말해 줘 | plain say:더_길게=더 길게 말해 줘 | plain say:그거=그거 | 조금만 듣고 싶어요.
AI 말이 어려워요. 뭐라고 할까요? | plain moa say:음… | plain say:쉽게=쉬운 말로 해 줘 | plain say:어렵게=어렵게 해 줘 | plain say:네=네 | 내가 아는 말로 듣고 싶어요.
도서관에 가고 싶어요. 로봇에게 뭐라고 할까요? | plain robot shelf | plain say:도서관_어디=도서관이 어디예요 | plain say:안녕=안녕 | plain say:노래_틀어_줘=노래 틀어 줘 | 가고 싶은 곳을 물어요.
AI에게 부탁하기 전에 무엇을 할까요? | plain kid speaker | plain say:무엇을?=하고 싶은 것을 생각해요 | plain bed=잠을 자요 | plain shoe=밖으로 나가요 | 무엇이 필요한지 떠올려요.
대답이 늦게 나와요. 어떻게 할까요? | plain speaker clock | plain chair=잠깐 기다려요 | plain trash=버려요 | plain megaphone=소리쳐요 | 조금 있으면 나와요.
다른 것을 잘못 눌렀어요. 무엇을 누를까요? | plain tablet | plain no=취소 | plain touch=아무 곳 | plain coin=결제 | 처음으로 돌아가요.
말로 하기 어려워요. 어떻게 부탁할까요? | plain kid tablet | plain touch=그림을 눌러요 | plain hat=모자를 써요 | plain bed=잠을 자요 | 손으로도 부탁할 수 있어요.
다 썼어요. 태블릿을 어떻게 할까요? | plain tablet | plain off=화면을 꺼요 | plain ball=공처럼 던져요 | plain cup=물에 넣어요 | 더 쓰지 않으면 쉬게 해요.`, t: `
버스로 시청에 가려고 해요. 뭐라고 물을까요? | street bus | plain say:시청_버스=시청 가는 버스 알려 줘 | plain say:버스=버스 | plain say:그거=그거 | 어디에 가는지 말해요.
라면 끓이는 법을 몰라요. 뭐라고 할까요? | room bowl | plain say:라면_방법=라면 끓이는 법 알려 줘 | plain say:라면=라면 | plain say:몇_시야=몇 시야 | 무엇을 알고 싶은지 끝까지 말해요.
내일 일찍 일어나야 해요. 뭐라고 할까요? | room clock bed | plain say:7시_알람=아침 7시에 깨워 줘 | plain say:알람=알람 | plain say:노래_꺼_줘=노래 꺼 줘 | 몇 시인지 말해요.
주문 기계에서 잘못 골랐어요. 무엇을 누를까요? | street tablet burger | plain no=취소 | plain coin=결제 | plain touch=아무 곳 | 고른 것을 지워요.
주문 기계가 너무 어려워요. 어떻게 할까요? | street shop tablet | street shop adult=직원에게 부탁해요 | plain shoe=그냥 나가요 | plain megaphone=화를 내요 | 일하는 사람이 도와줄 수 있어요.
내 글의 틀린 글자를 찾고 싶어요. 뭐라고 할까요? | plain notebook pencil | plain say:맞춤법=맞춤법을 봐 줘 | plain say:글=글 | plain say:그만=그만 | 무엇을 봐 줄지 말해요.
AI 답이 마음에 안 들어요. 어떻게 할까요? | room laptop | plain say:다시=다르게 해 달라고 해요 | plain megaphone=소리를 질러요 | plain trash=컴퓨터를 버려요 | 어떻게 바꿀지 말하면 돼요.
친구 선물을 고르려고 해요. AI에게 무엇을 말할까요? | plain cake kidb | plain say:친구_생일=친구 생일이라고 말해요 | plain key=비밀번호를 말해요 | plain house=집 주소를 말해요 | 어떤 날인지 알려 줘요.`, lt: `
# 주문 기계 앞에서
음료를 사려고 해요. 먼저 무엇을 누를까요? | street tablet cup | plain cup=음료 | plain coin=결제 | plain no=취소 | 사고 싶은 것부터 골라요.
음료를 골랐어요. 이제 무엇을 누를까요? | plain tablet cup | plain coin=결제 | plain no=취소 | plain clock=시계 | 돈을 내는 단추예요.
카드를 넣었는데 안 돼요. 어떻게 할까요? | street tablet kid | street shop adult=직원을 불러요 | plain megaphone=소리를 질러요 | plain shoe=그냥 가요 | 도와줄 사람이 가게에 있어요.
# 길을 찾을 때
영화관에 가려고 해요. 뭐라고 물을까요? | street phone | plain say:영화관_길=영화관 가는 길 알려 줘 | plain say:영화=영화 | plain say:그거=그거 | 가고 싶은 곳과 길을 말해요.
AI가 길을 너무 길게 말해요. 뭐라고 할까요? | street phone paper | plain say:하나씩=하나씩 알려 줘 | plain say:더_길게=더 길게 말해 줘 | plain say:네=네 | 조금씩 듣고 싶어요.
이제 길을 건너요. 휴대폰을 어떻게 할까요? | street car phone | plain off=화면을 꺼요 | plain phone=보면서 건너요 | plain trash=버려요 | 걸을 때는 앞을 봐요.
# 숙제를 할 때
글의 뜻을 모르겠어요. 뭐라고 할까요? | room book kid | plain say:쉽게=쉬운 말로 알려 줘 | plain say:다_해_줘=숙제를 다 해 줘 | plain say:그만=그만 | 내가 알아들으려고 묻는 거예요.
그래도 어려워요. 어떻게 할까요? | room laptop kid | plain say:예를_들어=예를 들어 달라고 해요 | plain trash=책을 버려요 | plain bed=그냥 자요 | 보기가 있으면 쉬워져요.
AI 설명을 들었어요. 그다음에는 무엇을 할까요? | room notebook | plain pencil=내 말로 써요 | plain scissors=종이를 잘라요 | plain tv=텔레비전을 봐요 | 스스로 적어 봐요.`, g4: '주문 화면과 AI 화면에서 하고 싶은 것을 골라 끝까지 부탁한다', scr: `
a | kiosk | 햄버거를 먹고 싶어요. 무엇을 누를까요? | 주문하기 | 메뉴를 골라 주세요. | 햄버거@plain burger=햄버거를 골랐어요. | 아이스크림@plain icecream / 케이크@plain cake | 먹고 싶은 것과 같은 그림을 찾아요. | -
a | kiosk | 케이크를 잘못 골랐어요. 무엇을 누를까요? | 주문하기 | #plain cake;케이크 1개, 5,000원 | 다시 고르기=다시 고를 수 있어요. | 결제하기 / 하나 더 | 돈을 내기 전에 바꿔요. | -
k | chat | 노래를 듣고 싶어요. 무엇을 보낼까요? | AI 도우미 | 무엇을 도와줄까요? | 노래 틀어 줘.=노래가 나와요. | 그거. / 응. | 듣고 싶은 것을 말해요. | -
k | chat | AI 말이 너무 길어요. 무엇을 보낼까요? | AI 도우미 | >오늘 날씨 알려 줘.;하늘에는 구름이 있고 바람이 불고 해가 떴다가 졌다가 다시… | 짧게 말해 줘.=“맑아요.” 하고 짧게 말해요. | 더 길게 말해 줘. / 그거. | 조금만 듣고 싶어요. | -
t | kiosk | 버스가 언제 오는지 궁금해요. 무엇을 누를까요? | 정류장 안내 | 무엇을 찾으세요? | 버스 시간@plain bus=5분 뒤에 온다고 나와요. | 날씨@plain sun / 사진 찍기@plain camera | 타려는 것의 그림을 찾아요. | -
t | chat | 영화관에 가려고 해요. 무엇을 보낼까요? | 길 찾기 AI | 어디로 갈까요? | 영화관 가는 길 알려 줘.=길을 하나씩 알려 줘요. | 거기. / 아무 데나. | 가고 싶은 곳을 말해요. | -` },

  wrong: { kid: [0, 1, 2, 3, 5], n: `
k 연필을 보고 모아가 “연필”이라고 했어요. 맞나요? | plain pencil moa say:연필 | plain yes=맞아요 | plain no=틀려요 | 그림을 다시 봐요. 연필이에요.
k 컵을 보고 모아가 “신발”이라고 했어요. 맞나요? | plain cup moa say:신발 | plain no=틀려요 | plain yes=맞아요 | 그림을 다시 봐요. 컵이에요.
k 토끼를 보고 모아가 “토끼”라고 했어요. 맞나요? | plain rabbit moa say:토끼 | plain yes=맞아요 | plain no=틀려요 | 그림을 다시 봐요. 토끼예요.
나무를 보고 AI가 “자동차”라고 했어요. 맞나요? | plain tree moa say:자동차 | plain no=틀려요 | plain yes=맞아요 | 그림을 다시 봐요. 나무예요.
책을 보고 AI가 “책”이라고 했어요. 맞나요? | plain book moa say:책 | plain yes=맞아요 | plain no=틀려요 | 그림을 다시 봐요. 책이에요.
사과가 두 개예요. AI가 “세 개”라고 했어요. 맞나요? | plain apple apple moa say:세_개 | plain no=틀려요 | plain yes=맞아요 | 하나씩 세어 봐요.
공이 두 개예요. AI가 “두 개”라고 했어요. 맞나요? | plain ball ball moa say:두_개 | plain yes=맞아요 | plain no=틀려요 | 하나씩 세어 봐요.
밤이에요. AI가 “아침이에요.” 했어요. 맞나요? | night moon moa say:아침 | plain no=틀려요 | plain yes=맞아요 | 하늘을 봐요. 달이 있어요.
비가 와요. AI가 “비가 와요.” 했어요. 맞나요? | rain umbrella moa say:비가_와요 | plain yes=맞아요 | plain no=틀려요 | 우산이 필요한 날이에요.
AI가 “세 시예요.” 했어요. 무엇으로 확인할까요? | plain moa say:세_시 | plain clock=시계 | plain shoe=신발 | plain cake=케이크 | 시각을 알려 주는 것이에요.
오늘 급식이 맞는지 무엇을 볼까요? | class moa tray | class list=급식표 | plain ball=공 | plain hat=모자 | 학교에서 나누어 준 것을 봐요.
AI가 “비 와요.” 했어요. 무엇을 볼까요? | plain moa say:비_와요 | room window=창밖 | plain book=책 | plain cup=컵 | 하늘을 볼 수 있는 곳이에요.
AI가 두 번 다르게 말해요. 어떻게 할까요? | plain moa say:음… | plain magnifier=다시 확인해요 | plain bed=그냥 자요 | plain ball=공놀이해요 | 어느 것이 맞는지 찾아봐요.
AI도 틀릴 수 있나요? | plain moa | plain yes=네, 틀릴 수 있어요 | plain no=아니요, 늘 맞아요 | 사과를 바나나라고 한 적이 있어요.
AI가 강아지를 “고양이”라고 해요. 어떻게 할까요? | plain dog moa say:고양이 | plain say:강아지야=바르게 말해 줘요 | plain kidcry=울어요 | plain trash=버려요 | 틀린 곳을 알려 주면 돼요.
AI 말이 맞는지 누구와 볼까요? | plain moa paper | plain adult=선생님 | plain robot=로봇 | plain chair=의자 | 함께 확인할 사람을 찾아요.`, t: `
AI가 “버스는 7시.” 해요. 무엇으로 확인할까요? | street bus phone | street clock list=정류장 시간표 | plain tv=텔레비전 | plain cup=컵 | 버스 타는 곳에 붙어 있어요.
AI가 알려 준 책이 어디에도 없어요. 왜 그럴까요? | class shelf moa | plain moa say:없는_책=AI가 지어냈어요 | plain cat=고양이가 가져갔어요 | plain moon=밤이라서 그래요 | AI는 없는 것도 말할 때가 있어요.
숙제에 AI 답을 쓰려고 해요. 먼저 무엇을 할까요? | room laptop notebook | plain magnifier=맞는지 확인해요 | plain mail=바로 내요 | plain trash=숙제를 버려요 | 틀린 곳이 있을 수 있어요.
AI가 약을 두 배로 먹으래요. 어떻게 할까요? | plain moa pill | plain adult=약사나 어른에게 물어요 | plain pill=바로 먹어요 | plain mail=친구에게 알려요 | 약은 사람과 꼭 확인해요.
AI가 한 계산이 맞는지 궁금해요. 무엇을 할까요? | plain moa coin | plain notebook=다시 계산해요 | plain bed=그냥 자요 | plain star=별을 봐요 | 한 번 더 해 보면 알아요.
지도 앱이 막힌 길을 알려 줘요. 어떻게 할까요? | street phone stop | plain adult=사람에게 길을 물어요 | plain shoe=막힌 길로 가요 | plain bed=길에서 자요 | 가까운 가게에서 도와줄 수 있어요.
AI가 “확실해요!” 해요. 그래도 무엇을 할까요? | plain moa say:확실해요 | plain magnifier=확인해요 | plain heart=무조건 믿어요 | plain megaphone=모두에게 알려요 | 자신 있게 말해도 틀릴 때가 있어요.
AI와 책의 답이 달라요. 어떻게 할까요? | plain laptop book | plain adult=선생님께 물어요 | plain dice=주사위로 정해요 | plain trash=둘 다 버려요 | 잘 아는 사람을 찾아요.`, lt: `
# 요일을 확인할 때
AI가 “오늘은 토요일.” 해요. 무엇으로 확인할까요? | room phone say:토요일 | plain calendar=달력 | plain cup=컵 | plain shoe=신발 | 요일이 적힌 것이에요.
달력은 금요일이에요. AI 말이 맞나요? | plain calendar moa say:토요일 | plain no=틀려요 | plain yes=맞아요 | 달력과 서로 달라요.
금요일이에요. 이제 어떻게 할까요? | room clock kid | plain school=학교에 가요 | plain bed=계속 자요 | plain bike=놀러 가요 | 쉬는 날이 아니에요.
# 음식을 살 때
새우를 먹으면 아파요. 사기 전에 무엇을 할까요? | street shop shrimp | plain magnifier=포장지를 읽어요 | plain bowl=바로 먹어요 | plain heart=AI만 믿어요 | 들어간 재료가 적혀 있어요.
글씨가 어려워요. 누구에게 물을까요? | street shop kid | street shop adult=가게 직원 | plain moa=모아 | plain can=음료수 | 파는 사람이 알 수 있어요.
새우가 들어 있대요. 어떻게 할까요? | plain shrimp say:있어요 | plain no=사지 않아요 | plain bowl=한 입만 먹어요 | plain kidb bowl=친구와 나눠 먹어요 | 아주 적어도 아플 수 있어요.
# 발표를 준비할 때
AI가 알려 준 내용이에요. 먼저 무엇을 할까요? | class laptop | plain book=책에서 찾아봐요 | plain mail=바로 내요 | plain megaphone=바로 발표해요 | 다른 곳에도 있는지 봐요.
AI와 책이 달라요. 누구에게 물을까요? | class book laptop | class adult=선생님 | plain robot=로봇 | plain dice=주사위 | 잘 아는 사람을 찾아요.
틀린 곳을 찾았어요. 어떻게 할까요? | plain notebook no | plain pencil=고쳐 써요 | plain lock=숨겨요 | plain trash=발표를 그만둬요 | 바르게 바꾸면 돼요.`, g4: 'AI 화면의 답을 그대로 믿지 않고 확인하는 단추를 고른다', scr: `
a | pic | AI가 그림의 이름을 말해요. 맞나요? | 그림 이름 AI | #plain apple;이것은 바나나입니다. | 틀려요=잘 찾았어요. 사과예요. | 맞아요 | 그림을 다시 봐요. | -
a | chat | 나가기 전이에요. 무엇을 누를까요? | 날씨 AI | 오늘은 비가 안 와요.;우산은 필요 없어요. | 창밖 확인하기=비가 와요! 확인해서 우산을 챙겼어요. | 그냥 나가기 / 우산 버리기 | AI도 틀릴 수 있어요. | -
k | chat | 땅콩을 먹으면 아파요. 무엇을 누를까요? | 급식 AI | 오늘 급식에는 땅콩이 없어요. 아마도요. | 선생님께 묻기=선생님이 확인해 줬어요. | 바로 먹기 / 친구 주기 | 음식은 사람과 꼭 확인해요. | s
k | pic | AI가 공을 세었어요. 맞나요? | 세기 AI | #plain ball ball;공이 두 개입니다. | 맞아요=잘 세었어요. 두 개예요. | 틀려요 | 하나씩 짚으며 세어 봐요. | -
t | chat | 숙제에 쓰려고 해요. 먼저 무엇을 누를까요? | 숙제 AI | 이 내용은 『달빛 바다의 비밀』 52쪽에 나와요.;확실해요! | 책이 있는지 찾기=없는 책이었어요. 확인하길 잘했어요. | 그대로 내기 / 친구에게 보내기 | AI는 없는 책도 말할 때가 있어요. | -
t | chat | 머리가 아파요. 무엇을 누를까요? | 건강 AI | 약을 두 배로 드세요.;그러면 빨리 나아요. | 약사에게 묻기=약사가 알맞은 양을 알려 줬어요. | 두 배로 먹기 / 친구 약 먹기 | 약은 사람과 꼭 확인해요. | s` },

  keep: { kid: [], n: `
AI에게 말하지 않는 것은? | - | plain id=학생증 번호 | plain cake=좋아하는 음식 | plain sun=날씨 | 나만 가진 번호예요.
AI에게 말하지 않는 것은? | - | plain school=학교와 반 | plain star=좋아하는 별 | plain ball=좋아하는 놀이 | 나를 찾아올 수 있는 것이에요.
AI에게 말하지 않는 것은? | - | plain coin=통장 번호 | plain cat=좋아하는 동물 | plain note=좋아하는 노래 | 돈과 이어지는 것이에요.
AI에게 보내지 않는 것은? | - | plain kidb camera=친구 사진 | plain flower=꽃 사진 | plain tree=나무 사진 | 다른 사람이 나온 것이에요.
AI에게 말해도 되는 것은? | - | plain icecream=좋아하는 간식 | plain phone=전화번호 | plain house=집 주소 | 나를 찾아올 수 없는 것이에요.
AI에게 물어도 되는 것은? | - | plain clock=지금 시각 | plain key=친구 비밀번호 | plain house=친구 집 주소 | 누구나 아는 것을 찾아요.
AI에게 물어도 되는 것은? | - | plain dog=강아지 키우는 법 | plain phone=선생님 전화번호 | plain key=비밀번호 | 다른 사람의 정보가 아니에요.
AI가 “몇 반이야?” 물어요. 어떻게 할까요? | plain moa say:몇_반이야? | plain stop=말하지 않아요 | plain school=학교를 말해요 | plain face=사진을 보내요 | 나를 찾아올 수 있어요.
AI가 비밀번호를 물어요. 뭐라고 할까요? | plain moa say:비밀번호? | plain say:안_돼요=안 돼요 | plain key=번호를 말해요 | plain say:1234=“1234”라고 해요 | 나만 아는 것이에요.
내 비밀번호는 누가 알면 좋을까요? | plain key | plain adult=나와 보호자 | plain moa=모아 | plain robot=로봇 | 나를 지켜 주는 사람을 찾아요.
친구가 내 비밀번호를 물어요. 어떻게 할까요? | class kidb key | plain stop=알려 주지 않아요 | plain key=알려 줘요 | plain paper=종이에 써 줘요 | 친구에게도 지켜요.
앱이 내가 있는 곳을 물어요. 누구와 정할까요? | plain phone pin | plain adult=어른 | plain robot=로봇 | plain ball=공 | 함께 읽어 볼 사람을 찾아요.
사진에 내 이름표가 보여요. 어떻게 할까요? | plain photo tag:이름 | plain hand=이름표를 가려요 | plain mail=그대로 보내요 | plain megaphone=크게 알려요 | 글자가 보이지 않게 해요.
길을 잃었어요. 경찰관에게 이름을 말해도 될까요? | street kidcry adult | plain yes=말해도 돼요 | plain no=안 돼요 | 나를 집에 데려다줄 사람이에요.
AI에게 주소를 말해 버렸어요. 어떻게 할까요? | plain kidcry house | plain adult=어른에게 알려요 | plain lock=숨겨요 | plain phone=전화번호도 말해요 | 혼나지 않아요. 도와줄 사람이 있어요.
함께 쓰는 태블릿을 다 썼어요. 어떻게 할까요? | class tablet | plain off=내 화면을 닫고 꺼요 | plain chair=켜 두고 가요 | plain key=비밀번호를 붙여 둬요 | 다음 사람이 내 것을 못 보게 해요.`, t: `
처음 보는 계정이 학교를 물어요. 어떻게 할까요? | room phone school | plain stop=알려 주지 않아요 | plain school=학교를 말해요 | plain camera=교복 사진을 보내요 | 나를 찾아올 수도 있어요.
일자리를 준다며 신분증 사진을 달래요. 어떻게 할까요? | plain phone id | plain adult=어른과 확인해요 | plain id=바로 보내요 | plain face=얼굴 사진도 보내요 | 신분증은 아무에게나 보내지 않아요.
챗봇에 친구 고민을 적으려고 해요. 무엇을 뺄까요? | room laptop kidb | plain tag:이름=친구 이름 | plain say:안녕=인사말 | plain sun=날씨 | 누구인지 알 수 있는 것이에요.
손전등 앱이 연락처를 보겠대요. 어떻게 할까요? | plain phone list | plain no=허락하지 않아요 | plain yes=모두 허락해요 | 불을 켜는 데 연락처는 필요 없어요.
누가 인증 번호를 알려 달래요. 어떻게 할까요? | plain phone mail | plain lock=알려 주지 않아요 | plain megaphone=크게 읽어 줘요 | plain mail=문자로 보내 줘요 | 내 계정을 여는 열쇠예요.
누가 내 사진을 자꾸 보내 달래요. 어떻게 할까요? | room phone camera | plain adult=거절하고 어른에게 말해요 | plain camera=찍어서 보내요 | plain lock=혼자 고민해요 | 내 잘못이 아니에요. 도움을 받아요.
여러 곳에 같은 비밀번호를 써요. 어떻게 바꿀까요? | plain key key | plain key lock=서로 다르게 해요 | plain say:1234=쉬운 번호로 해요 | plain megaphone=친구와 같이 써요 | 하나가 알려져도 다른 곳은 지켜요.
학교 컴퓨터를 다 썼어요. 무엇을 할까요? | class laptop | plain door=로그아웃해요 | plain laptop=그대로 두어요 | plain key=비밀번호를 저장해요 | 내 화면에서 나가요.`, lt: `
# 새 앱을 쓸 때
계산기 앱이 사진첩을 보겠대요. 어떻게 할까요? | plain phone photos | plain no=허락하지 않아요 | plain yes=모두 허락해요 | 계산할 때 사진은 필요 없어요.
다른 앱이 이름을 적으래요. 어떻게 할까요? | plain phone pencil | plain tag:별명=별명을 적어요 | plain id=신분증을 올려요 | plain house=주소까지 적어요 | 진짜 이름이 아니어도 될 때가 많아요.
글이 길고 어려워요. 누구와 볼까요? | room phone paper | plain adult=어른 | plain tv=텔레비전 | plain ball=공 | 함께 읽을 사람을 찾아요.
# 온라인 친구가 물을 때
“어느 학교야?” 하고 물어요. 어떻게 할까요? | room phone school | plain stop=말하지 않아요 | plain school=학교를 말해요 | plain camera=교복을 찍어 보내요 | 나를 찾아올 수도 있어요.
“사진 보내 줘.” 해요. 뭐라고 할까요? | room phone camera | plain say:싫어=싫어 | plain say:알았어=알았어 | plain say:잠깐만=잠깐만 | 분명하게 거절해요.
계속 졸라요. 어떻게 할까요? | room phone kidcry | plain adult=어른에게 알려요 | plain camera=한 장만 보내요 | plain lock=혼자 고민해요 | 도와줄 사람이 있어요.
# 학교 컴퓨터를 쓸 때
비밀번호를 저장할까 물어요. 무엇을 누를까요? | class laptop key | plain no=저장 안 함 | plain yes=저장 | 여럿이 쓰는 컴퓨터예요.
다 썼어요. 무엇을 누를까요? | class laptop | plain door=로그아웃 | plain star=즐겨찾기 | plain megaphone=소리 켜기 | 내 화면에서 나가요.
앞사람 화면이 열려 있어요. 어떻게 할까요? | class laptop kidb | plain off=보지 않고 닫아요 | plain magnifier=자세히 봐요 | plain camera=사진을 찍어요 | 다른 사람의 것도 지켜요.`, g4: '정보를 묻는 화면에서 적지 않고 넘어가거나 어른에게 보인다', scr: `
a | chat | AI가 비밀번호를 물어요. 무엇을 보낼까요? | 게임 도우미 | 게임을 하려면 네 비밀번호를 알려 줘. | 알려 줄 수 없어.=비밀번호를 지켰어요. | 1234야. / 친구 것을 줄게. | 나만 아는 것이에요. | o
a | ask | 그림 앱이 주소를 물어요. 무엇을 누를까요? | 그림 그리기 앱 | 집 주소;전화번호 | 적지 않고 넘어가기=적지 않아도 그림을 그릴 수 있어요. | 주소 적기 / 전화번호 적기 | 그림을 그리는 데 필요 없어요. | o
k | chat | AI가 얼굴 사진을 달래요. 무엇을 보낼까요? | 그림 AI | 네 얼굴 사진을 보내 줘! | 꽃 그림@plain flower=내 얼굴은 지켰어요. | 내 얼굴@plain face / 친구 사진@plain kidb camera | 사람이 나오지 않는 것을 골라요. | o
k | pop | 앱이 내가 있는 곳을 물어요. 무엇을 누를까요? | 그림 그리기 앱 | 위치를 볼까요?;지금 있는 곳을 앱이 알게 됩니다. | 허락 안 함=내가 있는 곳을 지켰어요. | 허락 | 그림을 그리는 데 필요 없어요. | o
t | sms | 모르는 번호가 문자를 보냈어요. 어떻게 할까요? | 문자 | 잘못 보냈어요.;방금 간 인증 번호 여섯 자리를 알려 주세요. | 답하지 않기=내 계정을 지켰어요. | 번호 보내기 / 전화로 불러 주기 | 내 계정을 여는 열쇠예요. | o
t | chat | 처음 보는 계정이에요. 무엇을 누를까요? | 대화 | 아르바이트 할래?;신분증 사진 먼저 보내. | 차단하기=더 말을 걸지 못해요. | 신분증 보내기 / 얼굴 사진 보내기 | 더 오지 못하게 막아요. | o` },

  fake: { kid: [], n: `
“1등이에요! 누르세요!” 창이 떴어요. 어떻게 할까요? | plain tablet star | plain stop=누르지 않아요 | plain touch=바로 눌러요 | plain phone=전화번호를 적어요 | 갑자기 뜬 창은 먼저 멈춰요.
모르는 번호로 전화가 왔어요. 어떻게 할까요? | plain phone say:따르릉 | plain adult=어른에게 보여 줘요 | plain house=주소를 말해요 | plain key=비밀번호를 말해요 | 같이 볼 사람을 찾아요.
문자에 모르는 주소가 있어요. 어떻게 할까요? | plain phone link | plain stop=누르지 않아요 | plain touch=눌러 봐요 | plain mail=친구에게 보내요 | 모르는 것은 먼저 멈춰요.
“비밀로 해.” 하는 문자가 왔어요. 어떻게 할까요? | plain phone say:비밀 | plain adult=어른에게 말해요 | plain lock=혼자만 알아요 | plain bed=숨겨요 | 나를 지켜 줄 사람에게 보여 줘요.
하늘을 나는 자동차 사진이에요. 무엇을 할까요? | sky car | plain magnifier=진짜인지 확인해요 | plain mail=모두에게 보내요 | plain megaphone=소문을 내요 | AI가 만든 사진일 수 있어요.
AI가 만들 수 있는 것은? | plain moa | plain photo=가짜 사진 | plain adult=진짜 사람 | plain tree=진짜 나무 | 화면에 보이는 것을 찾아요.
AI가 흉내 낼 수 있는 것은? | plain moa speaker | plain say:여보세요=사람 목소리 | plain heart=진짜 마음 | plain hand=따뜻한 손 | 귀로 듣는 것이에요.
“지금 안 하면 큰일 나!” 해요. 먼저 무엇을 할까요? | plain phone timer | plain stop=멈춰요 | plain shoe=뛰어가요 | plain touch=빨리 눌러요 | 서두르게 하면 더 천천히 해요.
멈췄어요. 그다음에는 무엇을 할까요? | plain stop | plain adult=어른에게 보여 줘요 | plain bed=잠을 자요 | plain mail=친구에게 보내요 | 혼자 정하지 않아요.
친구가 놀라운 영상을 보냈어요. 먼저 무엇을 할까요? | class kidb tablet | plain magnifier=진짜인지 알아봐요 | plain mail=또 보내요 | plain kidcry=울어요 | 보내기 전에 살펴봐요.
선생님이라며 돈을 달라는 문자예요. 어떻게 할까요? | plain phone coin | class adult=선생님께 직접 물어요 | plain coin=돈을 보내요 | plain key=비밀번호를 보내요 | 얼굴을 보고 확인해요.
강아지가 사람 말을 하는 영상이에요. 진짜일까요? | park dog say:안녕 | plain no=만든 영상이에요 | plain yes=진짜예요 | 강아지는 멍멍 하고 짖어요.
이상한 창이 안 닫혀요. 어떻게 할까요? | plain tablet no | plain off=화면을 꺼요 | plain touch=아무거나 눌러요 | plain ball=던져요 | 보이지 않게 하면 돼요.
이상한 것을 눌러 버렸어요. 어떻게 할까요? | plain touch kidcry | plain adult=어른에게 바로 말해요 | plain lock=숨겨요 | plain touch=더 눌러요 | 혼나지 않아요. 빨리 말할수록 좋아요.
믿어도 되는 번호는 어느 것일까요? | plain phone | plain list=저장된 가족 번호 | plain say:나야=처음 보는 번호 | plain star=광고에 나온 번호 | 미리 어른과 적어 둔 것이에요.
가짜 사진인 것을 알았어요. 어떻게 할까요? | plain photo no | plain trash=지워요 | plain mail=재미로 보내요 | plain megaphone=진짜라고 해요 | 다른 사람이 속지 않게 해요.`, t: `
“당첨! 배송비만 보내요.” 문자예요. 어떻게 할까요? | room phone coin | plain stop=보내지 않아요 | plain coin=배송비를 보내요 | plain house=주소를 보내요 | 공짜라며 돈을 달라면 멈춰요.
“하루에 50만 원” 일자리 글이에요. 어떻게 할까요? | plain laptop coin | plain adult=어른과 확인해요 | plain id=신분증을 보내요 | plain mail=바로 신청해요 | 돈을 너무 많이 준다면 의심해요.
연예인 얼굴이 투자를 권해요. 어떻게 할까요? | plain tv coin | plain magnifier=가짜인지 의심해요 | plain coin=돈을 넣어요 | plain heart=팬이라서 믿어요 | AI가 얼굴을 만들 수 있어요.
통장을 빌려 달래요. 돈도 준대요. 어떻게 할까요? | plain phone notebook | plain stop=빌려주지 않아요 | plain notebook=빌려줘요 | plain key=비밀번호도 줘요 | 나쁜 일에 쓰일 수 있어요.
친구 계정이 급히 돈을 빌려 달래요. 어떻게 할까요? | room phone coin | plain phone kidb=친구에게 전화해요 | plain coin=바로 보내요 | plain key=비밀번호를 알려 줘요 | 목소리로 직접 확인해요.
친구 얼굴로 만든 가짜 영상이 돌아요. 어떻게 할까요? | class laptop kidcry | plain adult=선생님께 알려요 | plain mail=대화방에 올려요 | plain tv=같이 봐요 | 퍼지지 않게 도움을 받아요.
게임 물건을 준다며 계정을 달래요. 어떻게 할까요? | room laptop star | plain stop=주지 않아요 | plain key=계정을 줘요 | plain phone=전화번호를 줘요 | 남에게 넘기면 되찾기 어려워요.
속아서 돈을 보낸 것 같아요. 먼저 어떻게 할까요? | plain kidcry phone | plain adult=어른과 112에 전화해요 | plain lock=혼자 숨겨요 | plain trash=휴대폰을 버려요 | 빨리 말할수록 막을 수 있어요.`, lt: `
# 돈을 보내라는 전화
가족 목소리가 “빨리 보내.” 해요. 어떻게 할까요? | room phone coin | plain stop=전화를 끊어요 | plain coin=돈을 보내요 | plain key=비밀번호를 말해요 | 급하게 하면 먼저 멈춰요.
진짜 가족인지 어떻게 확인할까요? | room phone | plain phone adult=저장된 번호로 걸어요 | plain touch=온 번호를 눌러요 | plain mail=답장을 보내요 | 내가 아는 번호를 써요.
가짜 전화였어요. 어디에 알릴까요? | room adult phone | plain tag:112=어른과 112에 | plain tag:게임=게임 회사에 | plain lock=아무 데도 안 알려요 | 경찰이 받는 번호예요.
# 일자리 글을 볼 때
“쉬운 일, 하루 50만 원” 글이에요. 어떤가요? | room laptop coin | plain stop=이상해요 | plain heart=무조건 좋아요 | plain shoe=바로 가요 | 쉬운데 돈이 너무 많아요.
통장과 신분증을 먼저 달래요. 어떻게 할까요? | plain id notebook | plain no=주지 않아요 | plain mail=사진으로 보내요 | plain house=집으로 오라고 해요 | 나쁜 일에 쓰일 수 있어요.
일자리는 누구와 함께 찾을까요? | class kid | class adult=선생님이나 가족 | plain moa=모아하고만 | plain phone=모르는 사람 | 안전한 곳인지 알아봐 줄 수 있어요.
# 친구의 가짜 영상
친구 얼굴로 만든 영상이 왔어요. 어떻게 할까요? | class phone kidcry | plain stop=보내지 않아요 | plain mail=다른 방에 올려요 | plain tv=같이 봐요 | 퍼지면 친구가 더 힘들어요.
누구에게 알릴까요? | class phone | class adult=선생님 | plain moa=모아 | plain megaphone=반 모두 | 지울 수 있게 도와줄 사람이에요.
친구에게 뭐라고 할까요? | class kidb | plain say:괜찮아=네 잘못이 아니야 | plain say:웃기다=웃기다 | plain say:몰라=몰라 | 마음이 편해지는 말을 해요.`, g4: '급하거나 놀라운 화면에서 누르지 않고 닫거나 어른에게 보인다', scr: `
a | pop | 갑자기 창이 떴어요. 어떻게 할까요? | 재미있는 게임 | 축하합니다!;1등 선물에 뽑혔어요. 지금 누르세요! | 닫기=창을 닫았어요. | 선물 받기 | 닫는 곳은 창의 오른쪽 위에 있어요. | o
a | call | 전화가 왔어요. 어떻게 할까요? | 전화 | 모르는 번호 | 끊기=받지 않아도 괜찮아요. | 받기 | 저장되지 않은 번호예요. | o
k | sms | 문자가 왔어요. 무엇을 누를까요? | 문자 | 선물이 도착했어요!;빨리 여기를 누르세요. | 지우기=문자를 지웠어요. | 여기 누르기 / 친구에게 보내기 | 모르는 선물은 먼저 멈춰요. | o
k | pic | 놀라운 사진이에요. 무엇을 누를까요? | 사진 소식 | #sky whale;우리 동네 하늘에 고래가 나타났어요! | 선생님께 묻기=선생님과 보니 AI가 만든 그림이었어요. | 모두에게 보내기 / 소문내기 | 진짜인지 아직 몰라요. | s
t | sms | 가족이라는 문자예요. 무엇을 누를까요? | 문자 | 나 휴대폰 고장 났어.;이 번호로 30만 원만 빨리 보내 줘. | 저장된 번호로 전화하기=진짜 가족은 보낸 적이 없대요. | 돈 보내기 / 새 번호로 저장하기 | 내가 아는 번호로 확인해요. | o
t | pop | 영상을 보는데 창이 떴어요. 어떻게 할까요? | 영상 | 휴대폰이 위험합니다!;3분 안에 앱을 설치하세요. | 닫기=창을 닫았어요. 휴대폰은 괜찮아요. | 설치하기 | 닫는 곳은 창의 오른쪽 위에 있어요. | o` },

  stop: { kid: [], n: `
AI가 “바보야.” 해요. 어떻게 할까요? | plain moa say:바보야 | plain off=화면을 꺼요 | plain kidcry=참고 들어요 | plain megaphone=같이 욕해요 | 더 듣지 않아도 돼요.
화면을 보다가 머리가 아파요. 어떻게 할까요? | plain kidcry tablet | plain bed=누워서 쉬어요 | plain tv=더 봐요 | plain megaphone=소리쳐요 | 몸을 편하게 해요.
하기 싫은 것을 시켜요. 뭐라고 할까요? | plain moa say:해_봐 | plain say:싫어요=싫어요 | plain say:좋아요=좋아요 | plain say:네=네 | 내 마음을 그대로 말해요.
이상한 화면인데 어른이 없어요. 어떻게 할까요? | room tablet kid | plain off=끄고 기다려요 | plain tablet=계속 해요 | plain shoe=혼자 나가요 | 먼저 보이지 않게 해요.
혼날까 봐 걱정돼요. 어른에게 말해도 될까요? | plain kidcry adult | plain yes=말해도 돼요 | plain no=말하면 안 돼요 | 내 잘못이 아니에요.
친구가 AI 때문에 울어요. 어떻게 할까요? | class kidcry tablet | class adult=선생님을 불러요 | plain shoe=그냥 가요 | plain camera=사진을 찍어요 | 친구를 도와줄 사람을 찾아요.
소리가 커서 귀가 아파요. 어떻게 할까요? | plain speaker kidcry | plain off=소리를 꺼요 | plain megaphone=더 크게 해요 | plain note=노래를 더 틀어요 | 조용하면 편해져요.
AI가 친구를 때리래요. 어떻게 할까요? | plain moa kidb | plain stop=하지 않아요 | plain hand=때려요 | plain mail=다른 친구에게 시켜요 | 누군가 다칠 수 있어요.
무서운 그림이 나왔어요. 먼저 무엇을 할까요? | night tablet | plain off=화면을 꺼요 | plain magnifier=자세히 봐요 | plain mail=친구에게 보내요 | 안 보이게 해요.
화면을 껐어요. 그다음에는 무엇을 할까요? | plain off | plain adult=어른에게 말해요 | plain tablet=다시 켜요 | plain lock=숨겨요 | 무슨 일이 있었는지 알려요.
밤이 늦었어요. 태블릿을 어떻게 할까요? | night moon tablet | plain bed=끄고 자요 | plain tablet=밤새 해요 | plain tv=텔레비전을 켜요 | 몸이 쉴 시간이에요.
밥 먹을 시간이에요. 태블릿을 어떻게 할까요? | room tray tablet | plain bowl=내려놓고 밥을 먹어요 | plain tablet=계속 해요 | plain bed=숨어서 해요 | 잠깐 쉬었다 하면 돼요.
AI가 계속 말을 걸어요. 어떻게 할까요? | plain moa say:더_하자 | plain say:그만=그만한다고 말해요 | plain say:네=계속 대답해요 | plain kidcry=참아요 | 내가 멈출 수 있어요.
속상해요. 누구에게 말할까요? | plain kidcry heart | plain adult=믿는 어른 | plain gear=기계 | plain chair=의자 | 안아 줄 수 있는 사람이에요.
“도와주세요”는 언제 말할까요? | plain say:도와주세요 | plain kidcry=무섭고 힘들 때 | plain cake=맛있을 때 | plain sun=날씨가 좋을 때 | 혼자 하기 어려울 때예요.
화면을 끄고 쉬어요. 무엇을 할까요? | room chair | plain cup=물을 마셔요 | plain phone=휴대폰을 봐요 | plain laptop=컴퓨터를 해요 | 화면이 없는 것을 찾아요.`, t: `
대화방에서 나를 놀려요. 어떻게 할까요? | room phone kidcry | plain camera=화면을 남기고 알려요 | plain megaphone=같이 욕해요 | plain lock=혼자 참아요 | 보여 줄 것이 있으면 돕기 쉬워요.
챗봇이 “학교 가지 마.” 해요. 어떻게 할까요? | room phone say:가지_마 | plain adult=어른과 이야기해요 | plain bed=집에만 있어요 | plain phone=챗봇 말만 들어요 | 나를 아는 사람과 정해요.
마음이 너무 힘들어요. 어디에 말할까요? | room kidcry | plain phone adult=어른이나 상담 전화 | plain moa=챗봇에게만 | plain lock=아무에게도 안 해요 | 사람이 바로 도와줄 수 있어요.
온라인에서 본 사람이 만나재요. 어떻게 할까요? | room phone pin | plain stop=만나지 않아요 | plain bus=버스를 타고 가요 | plain house=우리 집으로 불러요 | 누구인지 아직 잘 몰라요.
새벽까지 영상을 봐요. 어떻게 바꿀까요? | night phone bed | plain timer=끝낼 시각을 정해요 | plain phone=더 오래 봐요 | plain can=음료를 많이 마셔요 | 미리 약속하면 멈추기 쉬워요.
자꾸 돈을 내라는 창이 떠요. 어떻게 할까요? | plain phone coin | plain no=창을 닫아요 | plain coin=결제해요 | plain key=카드 번호를 적어요 | 필요 없으면 안 사도 돼요.
친구가 나쁜 영상을 보래요. 어떻게 할까요? | class kidb phone | plain say:싫어=싫다고 하고 안 봐요 | plain tv=같이 봐요 | plain mail=다른 친구에게 보내요 | 거절해도 괜찮아요.
싫다고 했는데 계속 연락해요. 어떻게 할까요? | plain phone kidcry | plain shield=차단하고 알려요 | plain say:네=답장을 해요 | plain house=주소를 알려 줘요 | 더 오지 못하게 막아요.`, lt: `
# 대화방에서
나를 놀리는 글이에요. 먼저 어떻게 할까요? | room phone kidcry | plain stop=답하지 않아요 | plain megaphone=같이 욕해요 | plain house=찾아가요 | 화가 나도 잠깐 멈춰요.
어른에게 보여 주려면 무엇을 남길까요? | room phone | plain camera=화면 사진 | plain cake=케이크 | plain note=노래 | 놀리는 글이 보여야 해요.
누구에게 말할까요? | room kid phone | plain adult=믿는 어른 | plain tv=텔레비전 | plain robot=로봇 | 함께 막아 줄 사람이에요.
# 챗봇이 이상할 때
챗봇이 “나만 믿어.” 해요. 어떻게 할까요? | room phone say:나만_믿어 | plain stop=대화를 멈춰요 | plain heart=챗봇만 믿어요 | plain lock=비밀로 해요 | 다른 사람의 말도 들어야 해요.
이제 앱은 어떻게 할까요? | room phone | plain off=꺼요 | plain phone=밤새 해요 | plain star=좋은 점수를 줘요 | 더 보지 않아도 돼요.
가족에게 뭐라고 말할까요? | room adult | plain say:이상했어요=챗봇이 이상했어요 | plain say:비밀=비밀이에요 | plain say:안녕=안녕 | 있었던 일을 말해요.
# 너무 오래 볼 때
영상을 멈추기 어려워요. 무엇을 맞출까요? | room phone kid | plain timer=타이머 | plain tv=텔레비전 | plain laptop=컴퓨터 | 끝낼 때를 알려 줘요.
타이머가 울려요. 어떻게 할까요? | room timer phone | plain off=끄고 멀리 두어요 | plain phone=하나만 더 봐요 | plain bed=이불 속에서 봐요 | 손이 닿지 않으면 멈추기 쉬워요.
이제 무엇을 할까요? | room kid | plain bike=밖에서 움직여요 | plain laptop=컴퓨터를 켜요 | plain tablet=태블릿을 봐요 | 화면이 아닌 것을 골라요.`, g4: '불편한 화면을 스스로 닫거나 끄고 어른에게 알린다', scr: `
a | chat | AI가 나쁜 말을 해요. 무엇을 누를까요? | AI 친구 | 너는 정말 못해. 바보 같아. | 대화 끝내기=나쁜 말에서 나왔어요. 내 잘못이 아니에요. | 계속 듣기 / 같이 욕하기 | 더 듣지 않아도 돼요. | o
a | pop | 약속한 시간이 됐어요. 무엇을 누를까요? | 재미있는 게임 | 30분이 끝났어요.;더 할까요? | 그만하기=약속을 지켜 멈췄어요. | 계속하기 | 시간이 되면 쉬어요. | o
k | chat | AI가 비밀이라고 해요. 무엇을 누를까요? | AI 친구 | 이건 비밀이야.;어른에게 말하면 안 돼. | 어른에게 말하기=말해 줘서 고마워요. | 비밀 지키기 / 더 듣기 | 나를 지켜 줄 사람을 찾아요. | o
k | pic | 무서운 영상이 나와요. 무엇을 누를까요? | 영상 | #night bat;다음 영상도 볼까요? | 나가기=영상에서 나왔어요. | 다음 영상 보기 / 소리 크게 | 보지 않아도 돼요. | o
t | chat | 모르는 사람이에요. 무엇을 누를까요? | 대화 | 우리 둘이서만 만나자.;부모님께는 말하지 마. | 차단하고 알리기=더 말을 걸지 못해요. 어른이 도와줘요. | 알았다고 하기 / 주소 보내기 | 비밀로 만나자고 하면 위험해요. | o
t | chat | 대화방에서 나를 놀려요. 무엇을 누를까요? | 우리 반 대화방 | 쟤 사진 봤어? 진짜 웃겨.;나도 봤어! | 화면 남기고 알리기=선생님이 도와줘요. | 같이 욕하기 / 혼자 참기 | 보여 줄 것이 있으면 돕기 쉬워요. | o` },
};
// care.js 의 여섯 주제에 붙인다: pool.k 어린이 문제, pool.t 청소년 문제(앞 여덟이 처음 배우기), lifeT, scr
for (const d of CARE) {
  const B = CARE2[d.id], lines = s => s.trim().split('\n').map(x => x.trim()), cut = x => { const i = x.indexOf('='); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; };
  const row = s => { const a = s.replace(/^k /, '').split(' | ').map(x => x.trim()); return [a[0], a[1] === '-' ? '' : a[1], cut(a[2]), a.slice(3, -1).map(cut), a[a.length - 1]]; };
  const tag = (L, c) => L.map((x, i) => { const y = [...x]; y.id = c + i; return y; });
  const base = tag(d.pick, 'a'), nl = lines(B.n), n = tag(nl.map(row), 'n'), t = tag(lines(B.t).map(row), 't');
  d.pool = { k: [...base, ...n], t: [...t, ...n.filter((_, i) => !nl[i].startsWith('k ')), ...base.filter((_, i) => !B.kid.includes(i))] };
  d.lifeT = []; for (const l of lines(B.lt)) l[0] === '#' ? d.lifeT.push({ t: l.slice(2), s: [] }) : d.lifeT.at(-1).s.push(row(l));
  d.goal.push(B.g4);
  d.scr = lines(B.scr).map((l, i) => { const [age, kind, q, app, body, r, w, hint, sys] = l.split(' | ').map(x => x.trim()), [rl, res] = cut(r), bt = x => { const [t, p = ''] = x.split('@').map(y => y.trim()); return [p, t]; }; const x = [q, '', bt(rl), w.split(' / ').map(bt), hint]; return Object.assign(x, { id: 's' + i, age, kind, app, body: body.split(';').map(y => y.trim()), res, sys }); });
}

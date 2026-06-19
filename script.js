/* ================================================
   본문용 명조체 수집 — Script
   ================================================

   ★ 이미지 추가 방법:

   각 폰트의 image 필드에 적힌 파일명 그대로
   해당 폰트사 폴더(images/{폰트사ID}/)에 이미지를 넣으면 끝.

   예: images/agfont/310-jeonginja.png
       images/onul/galmaetbit.png
       images/noonnu/maru-buri.png

   .png든 .jpg든 자동으로 둘 다 시도해. 새로고침만 하면 됨.

   ================================================ */


/* ================================================
   [1] DATA
   ================================================ */

const aboutText = `이 웹사이트는 국내 폰트 파운드리에서 마케팅적으로 '부리'가 있다고 항목화한 일종의 명조체들을 수집해왔다. 오늘날 디지털 매체 안에서 텍스트를 읽는 환경이 조성되며 한글 서체의 디자인도 과거에 비하면 많이 달라졌다. 휴대폰이나 컴퓨터 같은 환경 안에서 눈의 피로도를 줄이기 위해 상대적으로 획의 밀도가 낮은 고딕체가 활성화 되어가며 활용되고, 명조체라고 불리운 서체들도 점차 현대적으로 각색되어 획의 처리들이 다소 인위적으로 변화되고있다. 이렇게 시대가 변함에 따라 중점적 활용 서체가 변화되어가는건 바람직하다고 생각하나, 명조체라 위장하고 기존의 명조체가 가진 특성들을 과감히 어기는 사례들을 보면 과연 명조체는 어디서부터 어디까지 명조체라고 정의될 수 있는가 라는 의문이 든다. 이 사이트는 그 고민의 시작점에 있고 영원히 명조체의 분류기준에 대해 깊게 알아가고자 한다.`;


const foundries = [

  /* ─── 산돌 (157개) ───
     폰트 이름이 이미지 캡처본에서 읽기 어려워 데이터를 비워뒀어요.
     너의 자료에서 폰트 이름과 image 파일명을 채워넣으면 됩니다.
     빈 채로 둬도 카드 157개가 placeholder로 자동 표시되며,
     images/sandoll/1.png, 2.png ... 식으로 저장하면 자동 매핑됩니다.
  */
  {
    id: 'sandoll',
    name: '산돌',
    total: 157,
    fonts: []
  },


  /* ─── AG Font ─── */
  {
    id: 'agfont',
    name: 'AG Font',
    total: 30,
    fonts: [
      { name: '310 정인자', image: '310-jeonginja.png' },
      { name: '노말바탕 패밀리', image: 'normal-batang.png' },
      { name: '아르바나 패밀리', image: 'arvana.png' },
      { name: '출애', image: 'chulae.png' },
      { name: 'AG 최정호 스크린 패밀리', image: 'ag-choijeongho-screen.png' },
      { name: 'AG 최정호체 Std.', image: 'ag-choijeongho-std.png' },
      { name: 'CT범나비 패밀리', image: 'ct-beomnabi.png' },
      { name: 'NU 묘법 패밀리', image: 'nu-myobeop.png' },
      { name: '310 된부리', image: '310-doenburi.png' },
      { name: '310 마실 패밀리', image: '310-masil.png' },
      { name: '310 안삼열체', image: '310-ansamyeol.png' },
      { name: 'NU 숲 패밀리', image: 'nu-sup.png' },
      { name: '기파란 패밀리', image: 'giparan.png' },
      { name: '노말고짓구 패밀리', image: 'normal-gojitku.png' },
      { name: '둥켈세리프 디스플레이 패밀리', image: 'dunkel-serif-display.png' },
      { name: '둥켈세리프 패밀리', image: 'dunkel-serif.png' },
      { name: '드래곤 패밀리', image: 'dragon.png' },
      { name: '반야 패밀리', image: 'banya.png' },
      { name: '본본 패밀리', image: 'bonbon.png' },
      { name: '붕어 패밀리', image: 'bungeo.png' },
      { name: '블레이즈페이스 한글 패밀리', image: 'blazeface-hangul.png' },
      { name: '옵티크 디스플레이 패밀리', image: 'optique-display.png' },
      { name: '우마모아', image: 'umamoa.png' },
      { name: 'AG 놀림체', image: 'ag-nollim.png' },
      { name: 'AG 초록태명조 V1.0', image: 'ag-chorok-tae-myeongjo.png' },
      { name: 'AG 최정호 순명조 패밀리', image: 'ag-choijeongho-sun-myeongjo.png' },
      { name: 'CT상아', image: 'ct-sanga.png' },
      { name: 'NU 하바네라 패밀리', image: 'nu-habanera.png' }
    ]
  },


  /* ─── 직지 소프트 ─── */
  {
    id: 'jikji',
    name: '직지 소프트',
    total: 25,
    fonts: [
      { name: 'J블랙로즈', image: 'j-black-rose.png' },
      { name: 'J빨간구두', image: 'j-bbalganguduo.png' },
      { name: 'J소예', image: 'j-soye.png' },
      { name: 'J송명', image: 'j-songmyeong.png' },
      { name: 'J연남동명조', image: 'j-yeonnamdong-myeongjo.png' },
      { name: 'J오륜', image: 'j-oryun.png' },
      { name: 'J출판명조-Regular', image: 'j-chulpan-myeongjo-regular.png' },
      { name: 'SM태명조', image: 'sm-tae-myeongjo.png' },
      { name: 'J하얀마음', image: 'j-hayan-maeum.png' },
      { name: 'NewSM견출명조', image: 'new-sm-gyeonchul-myeongjo.png' },
      { name: 'NewSM세명조', image: 'new-sm-se-myeongjo.png' },
      { name: 'SM세명조', image: 'sm-se-myeongjo.png' },
      { name: 'SM3견출명조', image: 'sm3-gyeonchul-myeongjo.png' },
      { name: 'SM3세명조', image: 'sm3-se-myeongjo.png' },
      { name: 'SM3신신명조', image: 'sm3-shinshin-myeongjo.png' },
      { name: 'SM3세명조 (Light)', image: 'sm3-se-myeongjo-light.png' },
      { name: 'SM3신명조', image: 'sm3-shin-myeongjo.png' },
      { name: 'SM3신신명조 (2)', image: 'sm3-shinshin-myeongjo-2.png' },
      { name: 'SM순명조', image: 'sm-sun-myeongjo.png' },
      { name: 'SM3태명조', image: 'sm3-tae-myeongjo.png' },
      { name: 'SM3중명조', image: 'sm3-jung-myeongjo.png' },
      { name: 'SM신명조', image: 'sm-shin-myeongjo.png' },
      { name: 'SM신신명조', image: 'sm-shinshin-myeongjo.png' },
      { name: 'SM중명조', image: 'sm-jung-myeongjo.png' }
    ]
  },


  /* ─── 오늘 ─── */
  {
    id: 'onul',
    name: '오늘',
    total: 43,
    fonts: [
      { name: '219', image: '219.png' },
      { name: '갈맷빛', image: 'galmaetbit.png' },
      { name: '강산', image: 'gangsan.png' },
      { name: '겨늘', image: 'gyeoneul.png' },
      { name: '고래실', image: 'goraesil.png' },
      { name: '공한채', image: 'gonghanchae.png' },
      { name: '광인', image: 'gwangin.png' },
      { name: '광장', image: 'gwangjang.png' },
      { name: '구보씨', image: 'gubossi.png' },
      { name: '길상', image: 'gilsang.png' },
      { name: '깃나래', image: 'gitnarae.png' },
      { name: '깊은', image: 'gipeun.png' },
      { name: '꽃길', image: 'kkotgil.png' },
      { name: '누벨', image: 'nubel.png' },
      { name: '단연', image: 'danyeon.png' },
      { name: '담재', image: 'damjae.png' },
      { name: '대길', image: 'daegil.png' },
      { name: '데이지12', image: 'daisy-12.png' },
      { name: '도담', image: 'dodam.png' },
      { name: '도트점점', image: 'dot-jeomjeom.png' },
      { name: '됴웅', image: 'dyoung.png' },
      { name: '마음보', image: 'maeumbo.png' },
      { name: '바람21', image: 'baram-21.png' },
      { name: '바람', image: 'baram.png' },
      { name: '버들', image: 'beodeul.png' },
      { name: '봄맞이', image: 'bommaji.png' },
      { name: '사려', image: 'saryeo.png' },
      { name: '삼화고딕', image: 'samhwa-gothic.png' },
      { name: '새순명조', image: 'saesun-myeongjo.png' },
      { name: '서각', image: 'seogak.png' },
      { name: '서산', image: 'seosan.png' },
      { name: '시작', image: 'sijak.png' },
      { name: '식목', image: 'sikmok.png' },
      { name: '아래아', image: 'araea.png' },
      { name: '아티클', image: 'article.png' },
      { name: '월아', image: 'wola.png' },
      { name: '이랑', image: 'irang.png' },
      { name: '일맥 부리', image: 'ilmaek-buri.png' },
      { name: '일서', image: 'ilseo.png' },
      { name: '제아', image: 'jea.png' },
      { name: '존재', image: 'jonjae.png' },
      { name: '처음', image: 'cheoeum.png' },
      { name: '흑단', image: 'heukdan.png' }
    ]
  },


  /* ─── 폰코 (98개) ───
     폰코도 이미지 캡처본 읽기 어려워 데이터 비워뒀어요.
     자료에서 폰트 이름·image 채워넣으면 됩니다.
  */
  {
    id: 'fonco',
    name: '폰코',
    total: 98,
    fonts: []
  },


  /* ─── Rix폰트 ─── */
  {
    id: 'rix',
    name: 'Rix폰트',
    total: 56,
    fonts: [
      { name: '가비아고스란', image: 'gabiagoslan.png' },
      { name: '가평한석봉', image: 'gapyeonghanseokbong.png' },
      { name: '경남군함이', image: 'gyeongnam-fc-Gunhami.png' },
      { name: '경남투혼경남', image: 'gyeongnam-fc-touhongyeongnam.png' },
      { name: '교보손글씨2020a', image: 'kyoboHandwriting2020a.png' },
      { name: '네이처엣지세리프', image: 'nature-edge-serif.png' },
      { name: '단조', image: 'danjo.png' },
      { name: '던파연단된칼날', image: 'dnf-forged-blade.png' },
      { name: '마루부리-OTF', image: 'maru-buri-otf.png' },
      { name: '밝은', image: 'bright.png' },
      { name: '속초바다바탕체', image: 'sokcho-bada-batang.png' },
      { name: '순바탕', image: 'sun-batang.png' },
      { name: '열린명조', image: 'yeolrin-myeongjo.png' },
      { name: '연덕해안로', image: 'yeongdeok-blueroad.png' },
      { name: '연덕해파랑', image: 'yeongdeok-haeparang.png' },
      { name: '윤신궁체', image: 'yoonsingungche.png' },
      { name: '타이포-서울숲', image: 'typo-seoulforest.png' },
      { name: '타이포-연희동', image: 'typo-yeonhuidong.png' },
      { name: '타이포-정조pro', image: 'typo-jeongjopro.png' },
      { name: '타이포-촐라체', image: 'typo-chola.png' },
      { name: '태안미술사', image: 'taean-misulsa.png' },
      { name: '학교안심-바른바탕체', image: 'hakgyoansim-bareonbatang.png' },
      { name: '학교안심-산뜻바탕체', image: 'hakgyoansim-santteutbatang.png' },
      { name: '학교안심-상장-TTF', image: 'hakgyoansim-sangjangttf.png' },
      { name: '학교안심-확장-바른바탕체', image: 'hakgyoansim-hwanchang-bareunbatang.png' },
      { name: '학교안심-확장-산뜻바탕체', image: 'hakgyoansim-hwanchang-santteutbatang.png' },
      { name: '한글재민체-4.0', image: 'hanguljaeminche4.0.png' },
      { name: '한림명조', image: 'hanlim-myeongjoche.png' },
      { name: 'and장난감명조', image: 'andjangnamgammyeongjo.png' },
      { name: 'diphylleia', image: 'diphylleia.png' },
      { name: 'gf-꽃사슴', image: 'gf-kkotsaseum.png' },
      { name: '김정철명조', image: 'kimjungchul-myungjo.png' },
      { name: 'tsc-미라클세리프', image: 'tsc-miracle-Serif.png' },
      { name: 'yoon-가시나무2', image: 'yoon-gasinamoo2.png' },
      { name: 'yoon-개항로', image: 'yoon-gaehangro.png' },
      { name: 'yoon-게임스타트', image: 'yoon-gamestart.png' },
      { name: 'yoon-곧은붓', image: 'yoon-godeunbut.png' },
      { name: 'yoon-곰팡이', image: 'yoon-gompangi.png' },
      { name: 'yoon-국형', image: 'yoon-gukhyeong.png' },
      { name: 'yoon-그리모어', image: 'yoon-grimoire.png' },
      { name: 'yoon-기사의맹세', image: 'yoon-gisauimaengse.png' },
      { name: 'yoon-누드펀치', image: 'yoon-nudepunch.png' },
      { name: 'yoon-달팽이', image: 'yoon-dalpaengi.png' },
      { name: 'yoon-대한', image: 'yoon-daehan.png' },
      { name: 'yoon-머리삐침', image: 'yoon-meoribichim.png' },
      { name: 'yoon-머리정체2s', image: 'yoon-meorijeongche2S.png' },
      { name: 'yoon-머리정체2s-variable', image: 'yoon-meorijeongche2SVariable.png' },
      { name: 'yoon-머리정체2-variable', image: 'yoon-meorijeongche2Variable.png' },
      { name: 'yoon-명조400', image: 'yoon-myeongjo400.png' },
      { name: 'yoon-목린', image: 'yoon-mokrin.png' },
      { name: 'yoon-미소', image: 'yoon-miso.png' },
      { name: 'yoon-보림', image: 'yoon-boram.png' },
      { name: 'yoon-사파이어2', image: 'yoon-sapphire2.png' },
      { name: '310-정인자', image: '310-jeonginja.png' },
      { name: 'yoon-성왕체-가로', image: 'yoon-seonggwangcheGaro.png' },
      { name: 'yoon-성왕체-세로', image: 'yoon-seonggwangcheSero.png' },
      { name: 'yoon-소망', image: 'yoon-somang.png' },
      { name: 'yoon-소망2', image: 'yoon-somang2' },
      { name: 'yoon-솔잎', image: 'yoon-solip.png' },
      { name: 'yoon-송침', image: 'yoon-songchim.png' },
      { name: 'yoon-쉬리', image: 'yoon-swiri.png' },
      { name: 'yoon-아이리스', image: 'yoon-iris.png' },
      { name: 'yoon-연꽃', image: 'yoon-yeonkkot.png' },
      { name: 'yoon-오늘은맑음', image: 'yoon-oneulunmalkeum.png' },
      { name: 'yoon-욜루', image: 'yoon-yollu.png' },
      { name: 'yoon-우리의신문', image: 'yoon-our-newspaper.png' },
      { name: 'yoon-유리별', image: 'yoon-yuribyeol.png' },
      { name: 'yoon-윤명조100', image: 'yoon-yoonmyeongjo100.png' },
      { name: 'yoon-윤800', image: 'yoon-yoon800.png' },
      { name: 'yoon-윤명조200', image: 'yoon-yoonmyeongjo200.png' },
      { name: 'yoon-윤명조300', image: 'yoon-yoonmyeongjo300.png' },
      { name: 'yoon-윤명조500', image: 'yoon-yoonmyeongjo500.png' },
      { name: 'yoon-윤명조700', image: 'yoon-yoonmyeongjo700.png' },
      { name: 'yoon-윤시궁체-가로', image: 'yoon-Yoonshingungche-garo.png' },
      { name: 'yoon-윤시궁체-세로', image: 'yoon-yoonshingungche-sero.png' },
      { name: 'yoon-윤신문', image: 'yoon-yoonshinmun.png' },
      { name: 'yoon-참명조', image: 'yoon-chammyeongjo.png' },
      { name: 'yoon-청춘', image: 'yoon-cheongchun.png' },
      { name: 'yoon-청기와', image: 'yoon-cheonggiwa.png' },
      { name: 'yoon-초월', image: 'yoon-chowol.png' },
      { name: 'yoon-춘풍', image: 'yoon-chunpung.png' },
      { name: 'yoon-탐명조', image: 'yoon-tamyeongjo.png' },
      { name: 'yoon-탈명조', image: 'yoon-talmyeongjo.png' },
      { name: 'yoon-탈명조2', image: 'yoon-talmyeongjo2.png' }, 
      { name: 'yoon-파랑새', image: 'yoon-parangsae.png' },
      { name: 'yoon-펀치', image: 'yoon-punch.png' }, 
      { name: 'yoon-풍경', image: 'yoon-punggyeong.png' },
      { name: 'yoon-해호빌리지', image: 'yoon-hahoe-village.png' }, 
      { name: 'yoon-헤븐명조', image: 'yoon-heaven-Myeongjo.png' },
      { name: 'yoon-허상2', image: 'yoon-hoesang2.png' }, 
      { name: 'yoon-흑배경화', image: 'yoon-heukbaegyeonghwa.png' },
      { name: 'yoon-흔적', image: 'yoon-heonjeok.png' }, 
      { name: 'yoon-px-카시오페아', image: 'yoon-px-cassiopeia.png' },
      { name: 'yoon-px-퍼가요', image: 'yoon-px-pergayo.png' },
      { name: 'yoon-px-픽셀바탕', image: 'yoon-px-pixelbatang.png' },
      { name: 'yoon-px-퍼가요', image: 'yoon-px-pergayo.png' },
      { name: '독립 바탕', image: 'dokrip-batang.png' },
      { name: '독립 명조', image: 'dokrip-myeongjo.png' },
      { name: '락-세리프', image: 'rak-serif.png' },
      { name: '명조SE', image: 'myeongjo-se.png' },
      { name: '모던명조SE', image: 'modern-myeongjo-se.png' },
      { name: 'Rix신화', image: 'rix-shinhwa.png' },
      { name: '타이포_촐라체', image: 'typo-chola.png' },
      { name: 'CDR석류', image: 'cdr-seokryu.png' },
      { name: 'DR셀럽마일드', image: 'dr-celeb-mild.png' },
      { name: 'DR셀럽움므', image: 'dr-celeb-umm.png' },
      { name: 'Rak-VF 퓨전그래픽', image: 'rak-vf-fusion-graphic.png' },
      { name: 'Rak-VF 명조', image: 'rak-vf-myeongjo.png' },
      { name: 'Rak-VF 어울림', image: 'rak-vf-eoullim.png' },
      { name: 'Rak-VF 우아', image: 'rak-vf-ua.png' },
      { name: 'Rak-VF 퓨전궁서', image: 'rak-vf-fusion-gungseo.png' },
      { name: 'Rak 명조', image: 'rak-myeongjo.png' },
      { name: 'Rak 스마트명조', image: 'rak-smart-myeongjo.png' },
      { name: 'Rak 어울림', image: 'rak-eoullim.png' },
      { name: 'Rak 엘레강스', image: 'rak-elegance.png' },
      { name: 'Rak 엣지명조', image: 'rak-edge-myeongjo.png' },
      { name: 'Rak 우아', image: 'rak-ua.png' },
      { name: 'Rak 퓨전궁서', image: 'rak-fusion-gungseo.png' },
      { name: 'Rak 퓨전그래픽', image: 'rak-fusion-graphic.png' },
      { name: 'Rix 글라디우스', image: 'rix-gladius.png' },
      { name: 'Rix 뉴트롯', image: 'rix-newtrot.png' },
      { name: '도로롱슬랩', image: 'dororong-slab.png' },
      { name: 'Rix 럭베리어블', image: 'rix-luck-variable.png' },
      { name: 'Rix 리멤버', image: 'rix-remember.png' },
      { name: 'Rix 명조', image: 'rix-myeongjo.png' },
      { name: 'Rix 모던명조', image: 'rix-modern-myeongjo.png' },
      { name: 'Rix 모던타임즈', image: 'rix-modern-times.png' },
      { name: 'Rix 밝은명조', image: 'rix-balgeun-myeongjo.png' },
      { name: 'Rix 비타민', image: 'rix-vitamin.png' },
      { name: 'Rix 사브르', image: 'rix-sabre.png' },
      { name: 'Rix 신문명조', image: 'rix-shinmun-myeongjo.png' },
      { name: 'Rix 신문명조 SE', image: 'rix-shinmun-myeongjo-se.png' },
      { name: 'Rix 아테네', image: 'rix-athene.png' },
      { name: 'Rix 아프리카', image: 'rix-africa.png' },
      { name: 'Rix 앙상블', image: 'rix-ensemble.png' },
      { name: 'Rix 연예일기', image: 'rix-yeonye-ilgi.png' },
      { name: 'Rix 정의의유혹', image: 'rix-jeongui-yuhok.png' },
      { name: 'Rix 조각공원', image: 'rix-jogak-gongwon.png' },
      { name: 'Rix 종로삼거리', image: 'rix-jongno-samgeori.png' },
      { name: 'Rix 지우개명조 Blur', image: 'rix-jiuage-myeongjo-blur.png' },
      { name: 'Rix 파란만장', image: 'rix-paran-manjang.png' },
      { name: 'Rix 파란만장 SE', image: 'rix-paran-manjang-se.png' },
      { name: 'Rix 프리미엄', image: 'rix-premium.png' },
      { name: 'Rix 헤라클레스', image: 'rix-heracles.png' },
      { name: 'Tlab 더클래식', image: 'tlab-the-classic.png' },
      { name: 'Tlab 더클래식이탤릭', image: 'tlab-the-classic-italic.png' },
      { name: 'Tlab 바탕', image: 'tlab-batang.png' },
      { name: 'Tlab 부활', image: 'tlab-buhwal.png' },
      { name: 'Tlab 엣지세리프', image: 'tlab-edge-serif.png' },
      { name: 'Tlab 월광소나타', image: 'tlab-walgwang-sonata.png' },
      { name: 'Tlab 월광포르테', image: 'tlab-walgwang-forte.png' }
    ]
  },


  /* ─── 눈누 ─── */
  {
    id: 'noonnu',
    name: '눈누',
    total: 25,
    fonts: [
      { name: '경기천년바탕', image: 'gyeonggi-cheonnyeon-batang.png' },
      { name: '고운 바탕', image: 'goun-batang.png' },
      { name: '김정철 명조', image: 'kim-jeongchul-myeongjo.png' },
      { name: '나눔명조', image: 'nanum-myeongjo.png' },
      { name: '나눔명조옛한글', image: 'nanum-myeongjo-yet-hangeul.png' },
      { name: '마루 부리', image: 'maru-buri.png' },
      { name: '마포꽃섬', image: 'mapo-kkotseom.png' },
      { name: '본명조', image: 'bon-myeongjo.png' },
      { name: '부크크 명조', image: 'bookk-myeongjo.png' },
      { name: '성동 명조', image: 'seongdong-myeongjo.png' },
      { name: '순바탕', image: 'sun-batang.png' },
      { name: '아리따 부리', image: 'aritta-buri.png' },
      { name: '예스 명조', image: 'yes-myeongjo.png' },
      { name: '을유1945', image: 'eulyu-1945.png' },
      { name: '이롭게바탕체', image: 'iropge-batang.png' },
      { name: '제주 명조', image: 'jeju-myeongjo.png' },
      { name: '조선궁서체', image: 'joseon-gungseo.png' },
      { name: '조선일보명조체', image: 'joseon-ilbo-myeongjo.png' },
      { name: '함초롱바탕체', image: 'hamchorong-batang.png' },
      { name: 'HS활공명조', image: 'hs-hwalgong-myeongjo.png' },
      { name: 'HS 활공명조', image: 'hs-hwalgong-myeongjo-2.png' },
      { name: 'Kopub 바탕 2.0', image: 'kopub-batang-2-0.png' },
      { name: 'Kopub World 바탕', image: 'kopub-world-batang.png' },
      { name: 'Kopub바탕', image: 'kopub-batang.png' },
      { name: 'LXGW 문해', image: 'lxgw-munhae.png' }
    ]
  },


  /* ─── 아시아폰트 ─── */
  {
    id: 'asia',
    name: '아시아폰트',
    total: 12,
    fonts: [
      { name: '동백꽃', image: 'dongbaek-kkot.png' },
      { name: '명월', image: 'myeongwol.png' },
      { name: '밀레니엄', image: 'millennium.png' },
      { name: '바른결', image: 'bareungyeol.png' },
      { name: '본문명조', image: 'bonmun-myeongjo.png' },
      { name: '시월구일수필', image: 'siwol-guil-supil.png' },
      { name: '신신명조', image: 'shinshin-myeongjo.png' },
      { name: '영명조', image: 'yeong-myeongjo.png' },
      { name: '옛날교과서', image: 'yetnal-gyogwaseo.png' },
      { name: '조합명조', image: 'johap-myeongjo.png' },
      { name: '좋아하나봄', image: 'joahanabom.png' },
      { name: '한글나라A', image: 'hangeulnara-a.png' }
    ]
  }

];


/* ================================================
   [2] LOGIC
   ================================================ */

/* 이미지 로드 실패 시 다른 확장자 시도, 그래도 실패하면 placeholder */
window.mjImageFallback = function(img, fallbackSrc, fontName) {
  if (fallbackSrc && !img.dataset.fb) {
    img.dataset.fb = '1';
    img.src = fallbackSrc;
  } else {
    img.parentElement.innerHTML = '<div class="placeholder">' + (fontName || '') + '</div>';
  }
};

function renderSidebar() {
  const list = document.getElementById('foundriesList');
  list.innerHTML = foundries.map(f =>
    `<a class="foundry-link" data-id="${f.id}">${f.name} (${f.total})</a>`
  ).join('');
}

function attachListeners() {
  document.getElementById('aboutLink').addEventListener('click', showAbout);
  document.querySelectorAll('.foundry-link').forEach(link => {
    link.addEventListener('click', () => showFoundry(link.dataset.id));
  });
}

function setActive(target) {
  document.getElementById('aboutLink').classList.remove('active');
  document.querySelectorAll('.foundry-link').forEach(l => l.classList.remove('active'));
  if (target) target.classList.add('active');
}

function showAbout() {
  setActive(document.getElementById('aboutLink'));
  document.getElementById('content').innerHTML =
    `<div class="about-text">${aboutText}</div>`;
}

function makeCard(font, foundryId, index) {
  const baseNum = index + 1;
  const name = font.name || '';
  const escName = name.replace(/"/g, '&quot;').replace(/'/g, "\\'");

  // 이미지 경로 결정:
  //   - image 명시 → 그 파일 사용 + 다른 확장자 자동 fallback
  //   - 없으면 자동 매핑: {순번}.png → {순번}.jpg → placeholder
  let primarySrc, fallbackSrc;
  if (font.image) {
    primarySrc = `images/${foundryId}/${font.image}`;
    // 확장자 자동 swap (.png ↔ .jpg)
    const extMatch = font.image.match(/\.(png|jpg|jpeg)$/i);
    if (extMatch) {
      const currentExt = extMatch[0].toLowerCase();
      const otherExt = currentExt === '.png' ? '.jpg' : '.png';
      fallbackSrc = `images/${foundryId}/${font.image.replace(/\.(png|jpg|jpeg)$/i, otherExt)}`;
    } else {
      fallbackSrc = '';
    }
  } else {
    primarySrc = `images/${foundryId}/${baseNum}.png`;
    fallbackSrc = `images/${foundryId}/${baseNum}.jpg`;
  }

  const nameDisplay = name || '&nbsp;';

  return `
    <div class="font-card">
      <div class="font-name">${nameDisplay}</div>
      <div class="font-image-wrapper">
        <img src="${primarySrc}" alt="${escName}"
             onerror="mjImageFallback(this, '${fallbackSrc}', '${escName}')">
      </div>
    </div>
  `;
}

function getDisplayFonts(foundry) {
  const result = [...foundry.fonts];
  while (result.length < foundry.total) {
    result.push({ name: '' });
  }
  return result;
}

function showFoundry(id) {
  const foundry = foundries.find(f => f.id === id);
  if (!foundry) return;

  setActive(document.querySelector(`[data-id="${id}"]`));

  const fonts = getDisplayFonts(foundry);
  const cards = fonts.map((font, i) => makeCard(font, id, i)).join('');

  document.getElementById('content').innerHTML =
    `<div class="font-grid">${cards}</div>`;

  window.scrollTo({ top: 0, behavior: 'instant' });
}


/* ================================================
   [3] INIT
   ================================================ */

function init() {
  renderSidebar();
  attachListeners();
  document.getElementById('content').innerHTML = '';
}

init();

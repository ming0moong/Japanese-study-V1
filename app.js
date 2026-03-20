
    const kanaBaseHira = [
      { kana: 'あ', romaji: 'a', meaning: '아' },
      { kana: 'い', romaji: 'i', meaning: '이' },
      { kana: 'う', romaji: 'u', meaning: '우' },
      { kana: 'え', romaji: 'e', meaning: '에' },
      { kana: 'お', romaji: 'o', meaning: '오' },
      { kana: 'か', romaji: 'ka', meaning: '카' },
      { kana: 'き', romaji: 'ki', meaning: '키' },
      { kana: 'く', romaji: 'ku', meaning: '쿠' },
      { kana: 'け', romaji: 'ke', meaning: '케' },
      { kana: 'こ', romaji: 'ko', meaning: '코' },
      { kana: 'さ', romaji: 'sa', meaning: '사' },
      { kana: 'し', romaji: 'shi', meaning: '시' },
      { kana: 'す', romaji: 'su', meaning: '스' },
      { kana: 'せ', romaji: 'se', meaning: '세' },
      { kana: 'そ', romaji: 'so', meaning: '소' },
      { kana: 'た', romaji: 'ta', meaning: '타' },
      { kana: 'ち', romaji: 'chi', meaning: '치' },
      { kana: 'つ', romaji: 'tsu', meaning: '츠' },
      { kana: 'て', romaji: 'te', meaning: '테' },
      { kana: 'と', romaji: 'to', meaning: '토' }
    ];

    const kanaBaseKata = [
      { kana: 'ア', romaji: 'a', meaning: '아' },
      { kana: 'イ', romaji: 'i', meaning: '이' },
      { kana: 'ウ', romaji: 'u', meaning: '우' },
      { kana: 'エ', romaji: 'e', meaning: '에' },
      { kana: 'オ', romaji: 'o', meaning: '오' },
      { kana: 'カ', romaji: 'ka', meaning: '카' },
      { kana: 'キ', romaji: 'ki', meaning: '키' },
      { kana: 'ク', romaji: 'ku', meaning: '쿠' },
      { kana: 'ケ', romaji: 'ke', meaning: '케' },
      { kana: 'コ', romaji: 'ko', meaning: '코' },
      { kana: 'サ', romaji: 'sa', meaning: '사' },
      { kana: 'シ', romaji: 'shi', meaning: '시' },
      { kana: 'ス', romaji: 'su', meaning: '스' },
      { kana: 'セ', romaji: 'se', meaning: '세' },
      { kana: 'ソ', romaji: 'so', meaning: '소' },
      { kana: 'タ', romaji: 'ta', meaning: '타' },
      { kana: 'チ', romaji: 'chi', meaning: '치' },
      { kana: 'ツ', romaji: 'tsu', meaning: '츠' },
      { kana: 'テ', romaji: 'te', meaning: '테' },
      { kana: 'ト', romaji: 'to', meaning: '토' }
    ];

    const kanaChallengeHira = [
      ...kanaBaseHira,
      { kana: 'な', romaji: 'na', meaning: '나' },
      { kana: 'に', romaji: 'ni', meaning: '니' },
      { kana: 'ぬ', romaji: 'nu', meaning: '누' },
      { kana: 'ね', romaji: 'ne', meaning: '네' },
      { kana: 'の', romaji: 'no', meaning: '노' },
      { kana: 'は', romaji: 'ha', meaning: '하' },
      { kana: 'ひ', romaji: 'hi', meaning: '히' },
      { kana: 'ふ', romaji: 'fu', meaning: '후' },
      { kana: 'へ', romaji: 'he', meaning: '헤' },
      { kana: 'ほ', romaji: 'ho', meaning: '호' },
      { kana: 'れ', romaji: 're', meaning: '레' },
      { kana: 'わ', romaji: 'wa', meaning: '와' },
      { kana: 'を', romaji: 'wo', meaning: '오/조사' },
      { kana: 'ん', romaji: 'n', meaning: '응/ㄴ' },
      { kana: 'が', romaji: 'ga', meaning: '가' },
      { kana: 'ぎ', romaji: 'gi', meaning: '기' },
      { kana: 'ぐ', romaji: 'gu', meaning: '구' },
      { kana: 'げ', romaji: 'ge', meaning: '게' },
      { kana: 'ご', romaji: 'go', meaning: '고' },
      { kana: 'ぱ', romaji: 'pa', meaning: '파' },
      { kana: 'ぴ', romaji: 'pi', meaning: '피' },
      { kana: 'ぷ', romaji: 'pu', meaning: '푸' },
      { kana: 'ぺ', romaji: 'pe', meaning: '페' },
      { kana: 'ぽ', romaji: 'po', meaning: '포' },
      { kana: 'きゃ', romaji: 'kya', meaning: '캬' },
      { kana: 'しゅ', romaji: 'shu', meaning: '슈' },
      { kana: 'ちょ', romaji: 'cho', meaning: '초' }
    ];

    const kanaChallengeKata = [
      ...kanaBaseKata,
      { kana: 'ナ', romaji: 'na', meaning: '나' },
      { kana: 'ニ', romaji: 'ni', meaning: '니' },
      { kana: 'ヌ', romaji: 'nu', meaning: '누' },
      { kana: 'ネ', romaji: 'ne', meaning: '네' },
      { kana: 'ノ', romaji: 'no', meaning: '노' },
      { kana: 'ハ', romaji: 'ha', meaning: '하' },
      { kana: 'ヒ', romaji: 'hi', meaning: '히' },
      { kana: 'フ', romaji: 'fu', meaning: '후' },
      { kana: 'ヘ', romaji: 'he', meaning: '헤' },
      { kana: 'ホ', romaji: 'ho', meaning: '호' },
      { kana: 'レ', romaji: 're', meaning: '레' },
      { kana: 'ワ', romaji: 'wa', meaning: '와' },
      { kana: 'ヲ', romaji: 'wo', meaning: '오/조사' },
      { kana: 'ン', romaji: 'n', meaning: '응/ㄴ' },
      { kana: 'ガ', romaji: 'ga', meaning: '가' },
      { kana: 'ギ', romaji: 'gi', meaning: '기' },
      { kana: 'グ', romaji: 'gu', meaning: '구' },
      { kana: 'ゲ', romaji: 'ge', meaning: '게' },
      { kana: 'ゴ', romaji: 'go', meaning: '고' },
      { kana: 'パ', romaji: 'pa', meaning: '파' },
      { kana: 'ピ', romaji: 'pi', meaning: '피' },
      { kana: 'プ', romaji: 'pu', meaning: '푸' },
      { kana: 'ペ', romaji: 'pe', meaning: '페' },
      { kana: 'ポ', romaji: 'po', meaning: '포' },
      { kana: 'キャ', romaji: 'kya', meaning: '캬' },
      { kana: 'シュ', romaji: 'shu', meaning: '슈' },
      { kana: 'チョ', romaji: 'cho', meaning: '초' }
    ];

    const quizTierData = {
      beginner: {
        label: '초급',
        rewardCorrect: 22,
        rewardWrong: 6,
        guide: '초급은 여행·식당·일상회화에서 바로 쓰는 문장을 푸는 단계야.',
        phrases: [
          { jp: 'この近くに コンビニは ありますか', roma: 'kono chikaku ni conbini wa arimasu ka', ko: '이 근처에 편의점 있나요?', memo: '위치 물어볼 때 바로 써먹기 좋음.' },
          { jp: 'もう 一杯 お水を もらえますか', roma: 'mou ippai omizu o moraemasu ka', ko: '물 한 잔 더 받을 수 있을까요?', memo: '가게에서 공손하게 부탁할 때.' },
          { jp: 'おすすめは 何ですか', roma: 'osusume wa nan desu ka', ko: '추천은 뭐예요?', memo: '맛집 가면 필수.' },
          { jp: 'ここに 座っても いいですか', roma: 'koko ni suwatte mo ii desu ka', ko: '여기 앉아도 될까요?', memo: '허락 표현 기본형.' },
          { jp: '日本の ご飯を 食べてみたいです', roma: 'nihon no gohan o tabete mitai desu', ko: '일본 음식을 먹어 보고 싶어요', memo: '〜てみたい = 해 보고 싶다.' },
          { jp: '何時まで 開いていますか', roma: 'nanji made aiteimasu ka', ko: '몇 시까지 열어요?', memo: '가게 영업시간 물을 때.' },
          { jp: '少し 日本語が わかります', roma: 'sukoshi nihongo ga wakarimasu', ko: '일본어를 조금 알아요', memo: '가능 여부를 부드럽게 말할 때.' }
        ],
        questions: [
          {
            question: '今日は ちょっと 疲れています 의 뜻은?',
            choices: ['오늘은 좀 피곤해요', '오늘은 꽤 신나요', '어제는 많이 바빴어요', '지금 바로 잘게요'],
            answer: '오늘은 좀 피곤해요',
            note: '疲れています = 피곤한 상태예요.'
          },
          {
            question: 'この近くに コンビニは ありますか 의 뜻은?',
            choices: ['이 근처에 편의점 있나요?', '편의점은 몇 시에 닫나요?', '편의점에서 뭐 샀어요?', '이 길은 어디로 가나요?'],
            answer: '이 근처에 편의점 있나요?',
            note: 'この近くに = 이 근처에.'
          },
          {
            question: 'もう 一杯 お水を もらえますか 의 느낌으로 가장 가까운 것은?',
            choices: ['물 한 잔 더 받을 수 있을까요?', '물은 차갑게 주세요', '물 말고 차 주세요', '물을 마시면 안 돼요'],
            answer: '물 한 잔 더 받을 수 있을까요?',
            note: 'もらえますか 는 정중한 부탁 표현이야.'
          },
          {
            question: '辛いものは あまり 食べられません 의 뜻은?',
            choices: ['매운 것은 별로 못 먹어요', '매운 것만 먹고 싶어요', '오늘은 매운 게 당겨요', '매운 건 괜찮아요'],
            answer: '매운 것은 별로 못 먹어요',
            note: 'あまり ~ ません = 그다지 ~하지 않다.'
          },
          {
            question: '店員さんに おすすめを 聞きたいです 에서 聞きたいです 의 뜻은?',
            choices: ['묻고 싶어요', '사고 싶어요', '기다리고 있어요', '만들고 있어요'],
            answer: '묻고 싶어요',
            note: '〜たいです = ~하고 싶어요.'
          },
          {
            question: '来週 友達と 映画を 見に 行きます 의 뜻은?',
            choices: ['다음 주 친구와 영화 보러 가요', '어제 친구랑 영화 봤어요', '친구가 다음 주에 와요', '다음 주 혼자 공부해요'],
            answer: '다음 주 친구와 영화 보러 가요',
            note: '見に行きます = 보러 갑니다.'
          },
          {
            question: '少し 日本語が わかります 의 느낌으로 맞는 것은?',
            choices: ['일본어를 조금 알아요', '일본어를 전혀 못해요', '일본어를 가르쳐요', '일본어 책이 있어요'],
            answer: '일본어를 조금 알아요',
            note: 'わかります = 이해하다/알다.'
          },
          {
            question: '電車が 少し 遅れている みたいです 의 뜻은?',
            choices: ['전철이 조금 늦는 것 같아요', '전철은 이미 떠났어요', '전철이 너무 빨라요', '전철이 오늘 없어요'],
            answer: '전철이 조금 늦는 것 같아요',
            note: 'みたいです = ~인 것 같아요.'
          },
          {
            question: 'ここに 座っても いいですか 의 뜻은?',
            choices: ['여기 앉아도 될까요?', '여기서 자도 될까요?', '의자를 가져와 주세요', '여기 자리 없어요?'],
            answer: '여기 앉아도 될까요?',
            note: '〜てもいいですか = ~해도 될까요?'
          },
          {
            question: '日本の ご飯を 食べてみたいです 의 뜻은?',
            choices: ['일본 음식을 먹어 보고 싶어요', '일본 밥은 너무 비싸요', '일본에서 밥을 먹었어요', '일본 음식을 만들고 있어요'],
            answer: '일본 음식을 먹어 보고 싶어요',
            note: '〜てみたい = 한번 해 보고 싶다.'
          },
          {
            question: '今日は 家で ゆっくり します 의 뜻은?',
            choices: ['오늘은 집에서 푹 쉴 거예요', '오늘은 밖에서 놀 거예요', '집에 늦게 들어갈게요', '오늘은 바빠서 못 쉬어요'],
            answer: '오늘은 집에서 푹 쉴 거예요',
            note: 'ゆっくりします = 느긋하게 보내다.'
          },
          {
            question: '何時まで 開いていますか 는 언제 쓰기 좋을까?',
            choices: ['가게 영업시간 물을 때', '길 찾을 때', '사과할 때', '이름 소개할 때'],
            answer: '가게 영업시간 물을 때',
            note: '開いていますか = 열려 있나요?'
          }
        ]
      },
      intermediate: {
        label: '중급',
        rewardCorrect: 28,
        rewardWrong: 8,
        guide: '중급은 문장 연결, 경험, 의무, 가능 표현까지 섞여 나와. 딱 “초보 탈출” 구간.',
        phrases: [
          { jp: '今日は 早く 帰りたいです', roma: 'kyou wa hayaku kaeritai desu', ko: '오늘은 빨리 돌아가고 싶어요', memo: '〜たい = ~하고 싶다.' },
          { jp: '日本に 行ったことが あります', roma: 'nihon ni itta koto ga arimasu', ko: '일본에 가 본 적이 있어요', memo: '경험 말할 때 쓰는 표현.' },
          { jp: 'ここで 写真を 撮っても いいですか', roma: 'koko de shashin o totte mo ii desu ka', ko: '여기서 사진 찍어도 될까요?', memo: '허락 표현 복습용.' },
          { jp: '明日は 七時に 起きなければ なりません', roma: 'ashita wa shichiji ni okinakereba narimasen', ko: '내일은 7시에 일어나야 해요', memo: '〜なければなりません = ~해야 한다.' },
          { jp: 'その映画は 思ったより 面白かったです', roma: 'sono eiga wa omotta yori omoshirokatta desu', ko: '그 영화는 생각보다 재미있었어요', memo: '〜より = ~보다.' },
          { jp: '日本語を 話せるように なりたいです', roma: 'nihongo o hanaseru you ni naritai desu', ko: '일본어를 말할 수 있게 되고 싶어요', memo: '능력 변화 표현.' },
          { jp: '雨が 降りそうです', roma: 'ame ga furi sou desu', ko: '비가 올 것 같아요', memo: '겉모습 보고 예상할 때.' }
        ],
        questions: [
          {
            question: '今日は 早く 帰りたいです 의 뜻은?',
            choices: ['오늘은 빨리 돌아가고 싶어요', '오늘은 늦게 들어갈 거예요', '집에 가기 싫어요', '오늘은 외출할 수 없어요'],
            answer: '오늘은 빨리 돌아가고 싶어요',
            note: '帰りたい = 돌아가고 싶다.'
          },
          {
            question: '日本に 行ったことが あります 의 뜻은?',
            choices: ['일본에 가 본 적이 있어요', '일본에 가고 싶어요', '지금 일본에 있어요', '일본에서 돌아왔어요'],
            answer: '일본에 가 본 적이 있어요',
            note: '〜たことがある = ~해 본 적이 있다.'
          },
          {
            question: 'ここで 写真を 撮っても いいですか 의 느낌으로 가장 가까운 것은?',
            choices: ['여기서 사진 찍어도 될까요?', '사진을 바로 보여 주세요', '사진은 금지예요', '여기 사진관이 있나요?'],
            answer: '여기서 사진 찍어도 될까요?',
            note: '撮ってもいいですか = 찍어도 될까요?'
          },
          {
            question: '宿題を してから 寝ます 의 뜻은?',
            choices: ['숙제를 하고 나서 잘 거예요', '자고 나서 숙제할 거예요', '숙제를 이미 끝냈어요', '숙제를 안 할 거예요'],
            answer: '숙제를 하고 나서 잘 거예요',
            note: '〜てから = ~한 뒤에.'
          },
          {
            question: '明日は 七時に 起きなければ なりません 의 뜻은?',
            choices: ['내일은 7시에 일어나야 해요', '내일은 7시에 자야 해요', '내일은 7시에 출발했어요', '내일은 늦잠 잘 거예요'],
            answer: '내일은 7시에 일어나야 해요',
            note: '〜なければなりません = 의무.'
          },
          {
            question: 'まだ 決めていません 의 뜻은?',
            choices: ['아직 정하지 않았어요', '이미 결정했어요', '지금 바꾸고 있어요', '절대 안 할 거예요'],
            answer: '아직 정하지 않았어요',
            note: 'まだ = 아직.'
          },
          {
            question: 'その映画は 思ったより 面白かったです 의 뜻은?',
            choices: ['그 영화는 생각보다 재미있었어요', '그 영화는 생각만큼 별로였어요', '그 영화는 너무 길었어요', '그 영화는 아직 안 봤어요'],
            answer: '그 영화는 생각보다 재미있었어요',
            note: '思ったより = 생각한 것보다.'
          },
          {
            question: '日本語を 話せるように なりたいです 의 뉘앙스로 맞는 것은?',
            choices: ['일본어를 할 수 있게 되고 싶어요', '일본어를 가르치고 싶어요', '일본어 듣기가 더 어려워졌어요', '일본어를 잠깐만 배우고 싶어요'],
            answer: '일본어를 할 수 있게 되고 싶어요',
            note: '〜ようになる = ~할 수 있게 되다.'
          },
          {
            question: '何か 飲み物でも 買ってきましょうか 의 뜻은?',
            choices: ['뭐라도 마실 것 사 올까요?', '음료는 사지 않는 게 좋겠어요', '같이 장 보러 갈까요?', '이미 음료를 샀어요'],
            answer: '뭐라도 마실 것 사 올까요?',
            note: '〜ましょうか = ~할까요? 제안/배려.'
          },
          {
            question: 'すみません、駅まで どうやって 行きますか 의 뜻은?',
            choices: ['실례합니다, 역까지 어떻게 가요?', '역은 언제 문 닫아요?', '역에서 누구를 만나요?', '역까지 얼마나 걸렸어요?'],
            answer: '실례합니다, 역까지 어떻게 가요?',
            note: 'どうやって = 어떻게.'
          },
          {
            question: '今日は 忙しいので、また 今度 お願いします 의 느낌으로 가장 가까운 것은?',
            choices: ['오늘은 바쁘니까 다음에 부탁드릴게요', '오늘 꼭 지금 해 주세요', '오늘은 한가해서 괜찮아요', '이번이 마지막 부탁이에요'],
            answer: '오늘은 바쁘니까 다음에 부탁드릴게요',
            note: 'ので = 이유 설명.'
          },
          {
            question: '雨が 降りそうです 의 뜻은?',
            choices: ['비가 올 것 같아요', '비가 이미 그쳤어요', '비가 정말 좋아요', '비를 피하고 싶어요'],
            answer: '비가 올 것 같아요',
            note: '〜そうです = 지금 보기에 ~할 것 같다.'
          }
        ]
      },
      advanced: {
        label: '상급',
        rewardCorrect: 36,
        rewardWrong: 10,
        guide: '상급은 뉘앙스, 후회, 규칙, 부분부정 같은 표현이 섞여. 슬슬 일본어다운 문장 맛이 나.',
        phrases: [
          { jp: '行くつもりだったのに', roma: 'iku tsumori datta noni', ko: '갈 생각이었는데', memo: '의도 + 아쉬움/반전.' },
          { jp: '〜てしまった', roma: 'te shimatta', ko: '그만 ~해 버렸다', memo: '실수/완료 느낌이 함께 남음.' },
          { jp: '〜ことになっている', roma: 'koto ni natte iru', ko: '~하기로 되어 있다', memo: '규칙·결정된 사항.' },
          { jp: '〜わけではない', roma: 'wake de wa nai', ko: '꼭 ~인 것은 아니다', memo: '부분 부정 표현.' },
          { jp: '〜ように している', roma: 'you ni shite iru', ko: '~하도록 하고 있다', memo: '습관적으로 신경 쓰는 행동.' },
          { jp: '〜ておく', roma: 'te oku', ko: '미리 ~해 두다', memo: '준비 느낌.' },
          { jp: '〜ふりをする', roma: 'furi o suru', ko: '~한 척하다', memo: '겉으로 그렇게 보이게 행동함.' }
        ],
        questions: [
          {
            question: '行くつもりだったのに、寝坊してしまった 의 뜻은?',
            choices: ['가려고 했는데 늦잠 자 버렸어요', '가고 싶지 않았는데 일찍 일어났어요', '이미 가는 중인데 피곤해요', '가야 했지만 미리 준비했어요'],
            answer: '가려고 했는데 늦잠 자 버렸어요',
            note: 'つもりだった = 그럴 생각이었다, 〜てしまった = 그만 ~해 버렸다.'
          },
          {
            question: '連絡してくれれば よかったのに 의 뉘앙스로 가장 가까운 것은?',
            choices: ['연락해 줬으면 좋았을 텐데', '연락해 줘서 고마워', '연락할 필요 없었어', '연락을 이미 했잖아'],
            answer: '연락해 줬으면 좋았을 텐데',
            note: '〜ばよかったのに = 아쉬움/살짝 원망 섞인 후회.'
          },
          {
            question: '明日までに 終わる はずです 의 뜻은?',
            choices: ['내일까지는 끝날 예정이에요', '내일까지 절대 못 끝내요', '내일 바로 시작할 거예요', '내일 끝내고 싶지 않아요'],
            answer: '내일까지는 끝날 예정이에요',
            note: 'はずです = 그럴 것으로 예상/확신.'
          },
          {
            question: '日本では 電車の中で 電話しないことに なっています 의 의미는?',
            choices: ['일본에서는 전철 안에서 전화하지 않기로 되어 있어요', '전철 안에서 꼭 전화해야 해요', '일본에서는 전철이 없어요', '전화기가 고장 났어요'],
            answer: '일본에서는 전철 안에서 전화하지 않기로 되어 있어요',
            note: 'ことになっている = 규칙·사회적 약속.'
          },
          {
            question: '高いからといって、おいしいわけではない 의 뜻은?',
            choices: ['비싸다고 해서 꼭 맛있는 건 아니에요', '비싸면 무조건 맛있어요', '싸면 절대 맛없어요', '맛있으니까 비싸요'],
            answer: '비싸다고 해서 꼭 맛있는 건 아니에요',
            note: '〜からといって ... わけではない = 그렇다고 해서 반드시 그런 건 아니다.'
          },
          {
            question: '時間があるうちに 予約しておいたほうがいい 의 뜻은?',
            choices: ['시간 있을 때 미리 예약해 두는 게 좋아요', '예약은 나중에 급하게 해도 돼요', '시간이 없으니 취소해야 해요', '예약보다 전화가 더 좋아요'],
            answer: '시간 있을 때 미리 예약해 두는 게 좋아요',
            note: '〜ておく = 미리 해 두다.'
          },
          {
            question: '彼は 来ると 言っていたのに、まだ 来ていない 의 느낌으로 맞는 것은?',
            choices: ['온다더니 아직 안 왔네', '안 온다고 했는데 벌써 왔네', '아직 안 왔지만 곧 포기할래', '오기 전에 먼저 떠났어'],
            answer: '온다더니 아직 안 왔네',
            note: '〜のに = 기대와 다른 결과.'
          },
          {
            question: 'そんなに 謝らなくても 大丈夫だよ 의 뜻은?',
            choices: ['그렇게까지 사과하지 않아도 괜찮아', '더 많이 사과해야 해', '지금 바로 설명해 줘', '다시는 말 걸지 마'],
            answer: '그렇게까지 사과하지 않아도 괜찮아',
            note: '〜なくても大丈夫 = 안 해도 괜찮다.'
          },
          {
            question: '雨が やんだように 見える 의 뜻은?',
            choices: ['비가 그친 것처럼 보여요', '비가 더 심해질 것 같아요', '비를 좋아해 보여요', '비가 이미 온다고 들었어요'],
            answer: '비가 그친 것처럼 보여요',
            note: 'ように見える = ~처럼 보이다.'
          },
          {
            question: '忙しいふりを しているだけかもしれない 의 뜻은?',
            choices: ['바쁜 척만 하고 있는 걸지도 몰라요', '정말 너무 바쁜 게 분명해요', '바쁘지 않으니 도와줄 거예요', '바쁜 이유를 설명하고 있어요'],
            answer: '바쁜 척만 하고 있는 걸지도 몰라요',
            note: 'ふりをする = ~한 척하다, かもしれない = ~일지도 모른다.'
          },
          {
            question: '忘れないように メモしておきます 의 뜻은?',
            choices: ['잊지 않도록 메모해 둘게요', '메모는 필요 없어요', '잊어버려도 괜찮아요', '메모를 이미 버렸어요'],
            answer: '잊지 않도록 메모해 둘게요',
            note: '〜ように = ~하도록 / ~하기 위해.'
          },
          {
            question: '遅れる場合は 必ず 連絡してください 는 어떤 상황에 어울릴까?',
            choices: ['늦을 것 같을 때 꼭 연락해 달라고 할 때', '약속을 취소한다고 말할 때', '바로 출발했다고 자랑할 때', '상대방이 이미 도착했을 때'],
            answer: '늦을 것 같을 때 꼭 연락해 달라고 할 때',
            note: '場合は = ~하는 경우에는.'
          }
        ]
      }
    };

    const gamePairsChallenge = [

      { jp: 'いただきます', ko: '잘 먹겠습니다' },
      { jp: 'おつかれさま', ko: '수고했어' },
      { jp: 'だいじょうぶ', ko: '괜찮아' },
      { jp: 'かわいい', ko: '귀여워' },
      { jp: 'いくらですか', ko: '얼마예요?' },
      { jp: 'どこ', ko: '어디' },
      { jp: 'でんしゃ', ko: '전철' },
      { jp: 'またね', ko: '또 보자' },
      { jp: 'もういちど', ko: '한 번 더' },
      { jp: 'おいしい', ko: '맛있다' }
    ];

    const mascotLines = [
      '오늘은 귀엽게 시작해서 살짝 진지하게 끝내는 날.',
      '조금 어렵다고? 좋아. 그럼 더 재밌어지지.',
      '맞히는 맛이 있어야 공부도 계속 하게 되더라.',
      '헷갈린 거 체크해두면 그게 나중에 제일 강해짐.',
      '도전 모드인데도 잘하고 있네. 은근 잘 맞는다.'
    ];

    const storageKey = 'nihongo-yumyum-v3';
    const todayKey = new Date().toISOString().slice(0, 10);

    const defaultState = {
      xp: 0,
      coins: 0,
      correct: 0,
      streak: 1,
      lastStudyDate: todayKey,
      difficulty: 'challenge',
      quizTier: 'intermediate',
      kanaMode: 'hira',
      kanaIndex: 0,
      kanaSeenToday: 0,
      quizIndex: 0,
      quizSolvedToday: 0,
      gamePlayedToday: 0,
      bestTimeEasy: null,
      bestTimeChallenge: null,
      dailyDone: {
        cards: false,
        quiz: false,
        game: false
      }
    };

    let state = loadState();
    let currentKanaDeck = getKanaDeck();
    let currentQuizOrder = shuffle([...getQuizPool()]);
    let currentQuiz = currentQuizOrder[state.quizIndex % currentQuizOrder.length];
    let memoryDeck = [];
    let revealedMemory = [];
    let matchedCount = 0;
    let lockMemory = false;
    let deferredPrompt = null;
    let gameTimerInterval = null;
    let gameStartTime = null;
    let currentPairsCount = 6;

    const el = (id) => document.getElementById(id);
    const tabs = document.querySelectorAll('.tab-btn');
    const sections = document.querySelectorAll('.section');
    const difficultyButtons = document.querySelectorAll('[data-difficulty]');
    const quizTierButtons = document.querySelectorAll('[data-quiz-tier]');

    function loadState() {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        const merged = { ...defaultState, ...(saved || {}) };
        merged.dailyDone = { ...defaultState.dailyDone, ...((saved || {}).dailyDone || {}) };
        if (merged.lastStudyDate !== todayKey) {
          const diff = dateDiffDays(merged.lastStudyDate, todayKey);
          merged.streak = diff === 1 ? (merged.streak || 1) + 1 : 1;
          merged.lastStudyDate = todayKey;
          merged.kanaSeenToday = 0;
          merged.quizSolvedToday = 0;
          merged.gamePlayedToday = 0;
          merged.dailyDone = { cards: false, quiz: false, game: false };
        }
        if (!['easy', 'challenge'].includes(merged.difficulty)) merged.difficulty = 'challenge';
        if (!['beginner', 'intermediate', 'advanced'].includes(merged.quizTier)) {
          merged.quizTier = merged.difficulty === 'challenge' ? 'intermediate' : 'beginner';
        }
        if (!['hira', 'kata', 'mix'].includes(merged.kanaMode)) merged.kanaMode = 'hira';
        if (merged.difficulty === 'easy' && merged.kanaMode === 'mix') merged.kanaMode = 'hira';
        return merged;
      } catch {
        return { ...defaultState };
      }
    }

    function saveState() {
      localStorage.setItem(storageKey, JSON.stringify(state));
    }

    function dateDiffDays(a, b) {
      const da = new Date(a + 'T00:00:00');
      const db = new Date(b + 'T00:00:00');
      return Math.round((db - da) / 86400000);
    }

    function levelInfo(xp) {
      const level = Math.floor(xp / 100) + 1;
      const current = xp % 100;
      return { level, current, needed: 100 };
    }

    function getDailyTargets() {
      return state.difficulty === 'challenge'
        ? { cards: 8, quiz: 4, game: 1 }
        : { cards: 5, quiz: 3, game: 1 };
    }

    function getQuizTierConfig() {
      return quizTierData[state.quizTier] || quizTierData.intermediate;
    }

    function getPhrasePool() {
      return getQuizTierConfig().phrases;
    }

    function getQuizPool() {
      return getQuizTierConfig().questions;
    }

    function getKanaDeck() {
      const easyMode = state.difficulty === 'easy';
      const mode = easyMode && state.kanaMode === 'mix' ? 'hira' : state.kanaMode;
      if (mode === 'hira') return [...(easyMode ? kanaBaseHira : kanaChallengeHira)];
      if (mode === 'kata') return [...(easyMode ? kanaBaseKata : kanaChallengeKata)];
      return shuffle([
        ...shuffle([...kanaChallengeHira]).slice(0, 12),
        ...shuffle([...kanaChallengeKata]).slice(0, 12)
      ]);
    }

    function getBestTimeKey() {
      return state.difficulty === 'challenge' ? 'bestTimeChallenge' : 'bestTimeEasy';
    }

    function awardXP(amount, coin = 0, correct = 0) {
      const before = levelInfo(state.xp).level;
      state.xp += amount;
      state.coins += coin;
      state.correct += correct;
      const after = levelInfo(state.xp).level;
      if (after > before) {
        beep(880, 0.08);
        setMascotLine(`레벨 ${after} 됐어. 이제 슬슬 일본어한테 안 밀림.`);
      }
      saveState();
      renderStats();
      renderMissions();
    }

    function setMascotLine(text) {
      el('mascotBubble').textContent = text;
    }

    function formatTime(sec) {
      if (sec == null || !Number.isFinite(sec)) return '--:--';
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(Math.floor(sec % 60)).padStart(2, '0');
      return `${m}:${s}`;
    }

    function renderDifficultyButtons() {
      difficultyButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.difficulty === state.difficulty);
      });
      el('modeLabel').textContent = `현재: ${state.difficulty === 'challenge' ? '도전 모드' : '기본 모드'}`;
    }

    function renderQuizTierButtons() {
      const config = getQuizTierConfig();
      quizTierButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.quizTier === state.quizTier);
      });
      if (el('quizLevelBadge')) el('quizLevelBadge').textContent = `현재: ${config.label}`;
      if (el('quizRewardBadge')) el('quizRewardBadge').textContent = `정답 +${config.rewardCorrect}XP`;
    }

    function renderStats() {
      const lv = levelInfo(state.xp);
      el('levelValue').textContent = lv.level;
      el('xpValue').textContent = `${lv.current} / ${lv.needed}`;
      el('streakValue').textContent = `${state.streak}일`;
      el('coinValue').textContent = state.coins;
      el('correctValue').textContent = state.correct;
      el('levelBar').style.width = `${(lv.current / lv.needed) * 100}%`;

      const daily = getPhrasePool()[new Date().getDate() % getPhrasePool().length];
      el('dailyPhraseJp').textContent = daily.jp;
      el('dailyPhraseKo').textContent = daily.ko;
      el('dailyPhraseRoma').textContent = daily.roma;
      el('bestBadge').textContent = `베스트 ${formatTime(state[getBestTimeKey()])}`;
      renderDifficultyButtons();
      renderQuizTierButtons();
    }

    function renderMissions() {
      const targets = getDailyTargets();
      const missions = [
        {
          id: 'cards',
          done: state.dailyDone.cards,
          title: `글자 카드 ${targets.cards}개 보기`,
          desc: `${Math.min(state.kanaSeenToday, targets.cards)} / ${targets.cards} 진행 중`
        },
        {
          id: 'quiz',
          done: state.dailyDone.quiz,
          title: `퀴즈 ${targets.quiz}문제 맞히기`,
          desc: `${Math.min(state.quizSolvedToday, targets.quiz)} / ${targets.quiz} 진행 중`
        },
        {
          id: 'game',
          done: state.dailyDone.game,
          title: '매칭 게임 1판 끝내기',
          desc: `${Math.min(state.gamePlayedToday, 1)} / 1 진행 중`
        }
      ];

      const doneCount = missions.filter(m => m.done).length;
      el('dailyTag').textContent = `${doneCount} / 3 완료`;
      el('missionList').innerHTML = missions.map(m => `
        <div class="mission ${m.done ? 'done' : ''}">
          <div class="mission-check">${m.done ? '✓' : '•'}</div>
          <div>
            <strong>${m.title}</strong>
            <small>${m.desc}</small>
          </div>
          <div class="badge">${m.done ? '완료' : '진행중'}</div>
        </div>
      `).join('');
    }

    function updateDailyMission(type) {
      const targets = getDailyTargets();
      if (type === 'cards' && state.kanaSeenToday >= targets.cards && !state.dailyDone.cards) {
        state.dailyDone.cards = true;
        awardXP(state.difficulty === 'challenge' ? 28 : 20, 5);
        setMascotLine('글자 카드 미션 완료. 이제 눈치가 꽤 생겼어.');
      }
      if (type === 'quiz' && state.quizSolvedToday >= targets.quiz && !state.dailyDone.quiz) {
        state.dailyDone.quiz = true;
        awardXP(state.difficulty === 'challenge' ? 32 : 25, 8);
        setMascotLine('퀴즈 미션 완료. 표현 감 꽤 올라왔는데?');
      }
      if (type === 'game' && state.gamePlayedToday >= 1 && !state.dailyDone.game) {
        state.dailyDone.game = true;
        awardXP(state.difficulty === 'challenge' ? 35 : 25, 8);
        setMascotLine('매칭 미션 완료. 오늘 머리 잘 도네.');
      }
      saveState();
      renderMissions();
    }

    function showTab(id) {
      sections.forEach(sec => sec.classList.toggle('active', sec.id === id));
      tabs.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === id));
      if (id === 'home') setMascotLine(mascotLines[Math.floor(Math.random() * mascotLines.length)]);
    }

    tabs.forEach(btn => btn.addEventListener('click', () => showTab(btn.dataset.tab)));
    document.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => showTab(btn.dataset.go)));

    quizTierButtons.forEach(btn => btn.addEventListener('click', () => {
      const nextTier = btn.dataset.quizTier;
      if (state.quizTier === nextTier) return;
      state.quizTier = nextTier;
      state.quizIndex = 0;
      currentQuizOrder = shuffle([...getQuizPool()]);
      saveState();
      renderStats();
      renderQuiz();
      renderPhraseList();
      const levelLine = {
        beginner: '표현 퀴즈를 초급으로 바꿨어. 몸 풀기 좋음.',
        intermediate: '중급으로 올렸어. 이제 문장 구조도 좀 물어봄.',
        advanced: '상급으로 올렸어. 이제 뉘앙스까지 들어간다.'
      };
      setMascotLine(levelLine[nextTier]);
    }));

    difficultyButtons.forEach(btn => btn.addEventListener('click', () => {
      const next = btn.dataset.difficulty;
      if (state.difficulty === next) return;
      state.difficulty = next;
      if (state.difficulty === 'easy' && state.kanaMode === 'mix') state.kanaMode = 'hira';
      state.kanaIndex = 0;
      state.quizIndex = 0;
      currentKanaDeck = getKanaDeck();
      currentQuizOrder = shuffle([...getQuizPool()]);
      clearGameTimer();
      buildMemoryGame();
      saveState();
      renderAll();
      setMascotLine(state.difficulty === 'challenge'
        ? '좋아. 도전 모드로 올렸어. 이제 살짝 매워짐.'
        : '기본 모드로 내렸어. 템포 편하게 가자.');
    }));

    function renderKana() {
      currentKanaDeck = getKanaDeck();
      const entry = currentKanaDeck[state.kanaIndex % currentKanaDeck.length];
      const isChallenge = state.difficulty === 'challenge';
      const labels = {
        hira: isChallenge ? '도전 히라가나 스프린트' : '히라가나 스프린트',
        kata: isChallenge ? '도전 가타카나 스프린트' : '가타카나 스프린트',
        mix: '혼합 카나 스프린트'
      };
      const buttonLabels = {
        hira: '지금: 히라가나',
        kata: '지금: 가타카나',
        mix: '지금: 혼합 덱'
      };
      el('kanaModeLabel').textContent = labels[state.kanaMode];
      el('toggleSetBtn').textContent = buttonLabels[state.kanaMode];
      el('kanaCounter').textContent = `${(state.kanaIndex % currentKanaDeck.length) + 1} / ${currentKanaDeck.length}`;
      el('kanaSymbol').textContent = entry.kana;
      el('kanaRomaji').textContent = entry.romaji;
      el('kanaMeaning').textContent = entry.meaning;
      el('kanaGuide').textContent = isChallenge
        ? '도전 모드면 비슷한 글자, 탁음/반탁음, 가끔은 혼합 덱까지 섞여 나와.'
        : '기본 모드에서는 익숙해지기 좋은 기본 카나 위주로 나와.';
      el('easyBtn').textContent = isChallenge ? '맞혔어 +18XP' : '쉬웠어 +15XP';
      el('hardBtn').textContent = isChallenge ? '헷갈렸어 +10XP' : '헷갈렸어 +8XP';
      el('kanaReveal').classList.add('hidden');
      el('revealBtn').classList.remove('hide');
      el('easyBtn').classList.add('hide');
      el('hardBtn').classList.add('hide');
      renderKanaTips();
    }

    function renderKanaTips() {
      const tips = state.difficulty === 'challenge'
        ? [
            'ぬ / め / ね / れ 같은 <strong>비슷한 곡선 글자</strong>는 한 세트로 묶어서 보면 빨라.',
            'が / ぱ 같이 점과 동그라미가 붙으면 <strong>소리도 같이 바뀐다</strong>고 같이 외워.',
            'きゃ / しゅ / ちょ 같은 건 두 글자로 보지 말고 <strong>한 번에 한 덩어리</strong>로 읽어.'
          ]
        : [
            '히라가나는 <strong>부드러운 필기체 느낌</strong>, 가타카나는 <strong>각진 느낌</strong>으로 보면 빨리 구분돼.',
            '정답 보기 전에 꼭 한 번 소리 내서 읽어봐. 입으로 하면 기억이 훨씬 오래 감.',
            '헷갈리는 글자는 스샷 찍듯이 모양을 통째로 기억해도 의외로 잘 외워져.'
          ];
      el('kanaTips').innerHTML = tips.map(text => `<div class="tip">${text}</div>`).join('');
    }

    el('revealBtn').addEventListener('click', () => {
      el('kanaReveal').classList.remove('hidden');
      el('revealBtn').classList.add('hide');
      el('easyBtn').classList.remove('hide');
      el('hardBtn').classList.remove('hide');
      beep(660, 0.05);
    });

    function finishKana(amount, line) {
      state.kanaSeenToday += 1;
      awardXP(amount, state.difficulty === 'challenge' ? 3 : 2);
      updateDailyMission('cards');
      setMascotLine(line);
      saveState();
      nextKana();
    }

    el('easyBtn').addEventListener('click', () => finishKana(
      state.difficulty === 'challenge' ? 18 : 15,
      '오 좋다. 이 카나는 이제 거의 네 편.'
    ));

    el('hardBtn').addEventListener('click', () => finishKana(
      state.difficulty === 'challenge' ? 10 : 8,
      '헷갈리는 것도 정상. 지금 기억 흔적 남는 중.'
    ));

    function nextKana() {
      state.kanaIndex = (state.kanaIndex + 1) % currentKanaDeck.length;
      saveState();
      renderKana();
    }

    el('nextKanaBtn').addEventListener('click', () => {
      setMascotLine('다음 카드 가자. 템포 안 끊는 게 중요함.');
      nextKana();
    });

    el('toggleSetBtn').addEventListener('click', () => {
      const order = state.difficulty === 'challenge' ? ['hira', 'kata', 'mix'] : ['hira', 'kata'];
      const idx = order.indexOf(state.kanaMode);
      state.kanaMode = order[(idx + 1) % order.length];
      state.kanaIndex = 0;
      currentKanaDeck = getKanaDeck();
      saveState();
      renderKana();
      const line = state.kanaMode === 'mix'
        ? '혼합 덱으로 바꿨어. 이제 진짜 집중 좀 해야 됨.'
        : state.kanaMode === 'hira'
          ? '히라가나로 왔어.'
          : '가타카나 모드로 바꿨다. 각진 애들 나옴.';
      setMascotLine(line);
    });

    el('shuffleKanaBtn').addEventListener('click', () => {
      currentKanaDeck = shuffle([...getKanaDeck()]);
      state.kanaIndex = 0;
      renderKanaFromDeck(currentKanaDeck);
      saveState();
      setMascotLine('카드 섞었어. 이제 기억 말고 실력으로 간다.');
    });

    function renderKanaFromDeck(deck) {
      currentKanaDeck = deck;
      const entry = currentKanaDeck[state.kanaIndex % currentKanaDeck.length];
      const isChallenge = state.difficulty === 'challenge';
      el('kanaModeLabel').textContent = {
        hira: isChallenge ? '도전 히라가나 스프린트' : '히라가나 스프린트',
        kata: isChallenge ? '도전 가타카나 스프린트' : '가타카나 스프린트',
        mix: '혼합 카나 스프린트'
      }[state.kanaMode];
      el('toggleSetBtn').textContent = { hira: '지금: 히라가나', kata: '지금: 가타카나', mix: '지금: 혼합 덱' }[state.kanaMode];
      el('kanaCounter').textContent = `${(state.kanaIndex % currentKanaDeck.length) + 1} / ${currentKanaDeck.length}`;
      el('kanaSymbol').textContent = entry.kana;
      el('kanaRomaji').textContent = entry.romaji;
      el('kanaMeaning').textContent = entry.meaning;
      el('kanaReveal').classList.add('hidden');
      el('revealBtn').classList.remove('hide');
      el('easyBtn').classList.add('hide');
      el('hardBtn').classList.add('hide');
      renderKanaTips();
    }

    function renderQuiz() {
      if (!currentQuizOrder.length) {
        currentQuizOrder = shuffle([...getQuizPool()]);
      }
      const config = getQuizTierConfig();
      currentQuiz = currentQuizOrder[state.quizIndex % currentQuizOrder.length];
      el('quizCounter').textContent = `${(state.quizIndex % currentQuizOrder.length) + 1}문제째`;
      el('quizGuide').textContent = `${config.guide} 전체 모드와 별개로 여기만 따로 조절 가능해.`;
      el('quizQuestion').textContent = currentQuiz.question;
      el('quizFeedback').textContent = '준비 완료. 정답 하나 눌러봐.';
      el('quizOptions').innerHTML = '';
      renderQuizTierButtons();
      shuffle([...currentQuiz.choices]).forEach(choice => {
        const button = document.createElement('button');
        button.className = 'btn btn-soft';
        button.textContent = choice;
        button.addEventListener('click', () => answerQuiz(choice));
        el('quizOptions').appendChild(button);
      });
      renderPhraseList();
    }

    function answerQuiz(choice) {
      const config = getQuizTierConfig();
      const correct = choice === currentQuiz.answer;
      const buttons = [...el('quizOptions').querySelectorAll('button')];
      buttons.forEach(btn => btn.disabled = true);
      if (correct) {
        el('quizFeedback').textContent = `정답. ${currentQuiz.note}`;
        awardXP(config.rewardCorrect, state.difficulty === 'challenge' ? 5 : 4, 1);
        state.quizSolvedToday += 1;
        updateDailyMission('quiz');
        setMascotLine(
          state.quizTier === 'advanced'
            ? '오, 이건 좀 어려운데 잘 맞혔네.'
            : state.quizTier === 'intermediate'
              ? '좋아. 이제 초보 구간은 거의 지났어.'
              : '좋아. 이 표현은 이제 바로 써먹을 수 있겠다.'
        );
        beep(720, 0.06);
      } else {
        el('quizFeedback').textContent = `아깝다. 정답은 “${currentQuiz.answer}”. ${currentQuiz.note}`;
        awardXP(config.rewardWrong, 1, 0);
        setMascotLine(
          state.quizTier === 'advanced'
            ? '상급은 원래 좀 꼬여 있어. 틀리면서 감 잡는 구간이야.'
            : '괜찮아. 지금 헷갈린 포인트 찾은 거라 오히려 이득.'
        );
        beep(330, 0.08);
      }
      saveState();
    }

    el('nextQuizBtn').addEventListener('click', () => {
      state.quizIndex = (state.quizIndex + 1) % currentQuizOrder.length;
      if (state.quizIndex === 0) currentQuizOrder = shuffle([...getQuizPool()]);
      saveState();
      renderQuiz();
    });

    el('restartQuizBtn').addEventListener('click', () => {
      state.quizIndex = 0;
      currentQuizOrder = shuffle([...getQuizPool()]);
      saveState();
      renderQuiz();
      setMascotLine(`${getQuizTierConfig().label} 퀴즈 다시 시작. 이번엔 더 많이 맞힐 듯.`);
    });

    function renderPhraseList() {
      const config = getQuizTierConfig();
      el('phraseList').innerHTML = config.phrases.map(item => `
        <div class="tip"><strong>${item.jp}</strong> <span style="color:var(--sub)">(${item.roma})</span><br>${item.ko}<br><small style="color:var(--sub)">${item.memo}</small></div>
      `).join('');
    }

    function clearGameTimer() {
      if (gameTimerInterval) {
        clearInterval(gameTimerInterval);
        gameTimerInterval = null;
      }
    }

    function startGameTimer() {
      clearGameTimer();
      gameStartTime = Date.now();
      el('timerBadge').textContent = '⏱ 00:00';
      gameTimerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - gameStartTime) / 1000);
        el('timerBadge').textContent = `⏱ ${formatTime(elapsed)}`;
      }, 1000);
    }

    function finishGameTimer() {
      clearGameTimer();
      return Math.floor((Date.now() - gameStartTime) / 1000);
    }

    function renderGameMeta() {
      const isChallenge = state.difficulty === 'challenge';
      el('gameModeBadge').textContent = isChallenge ? '도전 모드 · 단어 ↔ 뜻' : '기본 모드 · 카나 ↔ 로마자';
      el('gameGuide').textContent = isChallenge
        ? '도전 모드면 일본어 단어와 한국어 뜻을 짝지어야 돼. 기억력 테스트 시작.'
        : '기본 모드면 같은 발음의 카나와 로마자를 맞춰봐.';
      const tips = isChallenge
        ? [
            '일본어 단어를 보면 먼저 <strong>뜻</strong>이 떠오르는지 확인해.',
            '한 판 8쌍이라 살짝 길어. 대신 끝내면 보상도 더 큼.',
            '빨리 끝낼수록 베스트 기록 갱신됨. 은근 승부욕 자극함.'
          ]
        : [
            '카드 두 장을 기억하면서 <strong>소리</strong>를 연결해.',
            '기본 모드는 6쌍이라 가볍게 돌리기 좋다.',
            '몇 판 하다 보면 카나-로마자 연결이 꽤 빨라져.'
          ];
      el('gameTips').innerHTML = tips.map(text => `<div class="tip">${text}</div>`).join('');
      el('bestBadge').textContent = `베스트 ${formatTime(state[getBestTimeKey()])}`;
    }

    function buildMemoryGame() {
      const cards = [];
      const isChallenge = state.difficulty === 'challenge';
      if (isChallenge) {
        currentPairsCount = 8;
        const picks = shuffle([...gamePairsChallenge]).slice(0, currentPairsCount);
        picks.forEach(item => {
          cards.push({ id: cryptoRandom(), pair: item.jp, label: item.jp, hint: '일본어' });
          cards.push({ id: cryptoRandom(), pair: item.jp, label: item.ko, hint: '뜻' });
        });
      } else {
        currentPairsCount = 6;
        const picks = shuffle([...kanaBaseHira]).slice(0, currentPairsCount);
        picks.forEach(item => {
          cards.push({ id: cryptoRandom(), pair: item.romaji, label: item.kana, hint: item.romaji });
          cards.push({ id: cryptoRandom(), pair: item.romaji, label: item.romaji, hint: '로마자' });
        });
      }
      memoryDeck = shuffle(cards);
      revealedMemory = [];
      matchedCount = 0;
      lockMemory = false;
      renderGameMeta();
      renderMemory();
      startGameTimer();
    }

    function renderMemory() {
      el('memoryGrid').innerHTML = '';
      el('matchStatus').textContent = `${matchedCount} / ${currentPairsCount} 매치`;
      memoryDeck.forEach(card => {
        const button = document.createElement('button');
        button.className = 'memory-card';
        if (card.revealed) button.classList.add('revealed');
        if (card.matched) button.classList.add('matched');
        button.innerHTML = `<div class="front">${card.label}<small>${card.hint}</small></div>`;
        button.addEventListener('click', () => flipCard(card.id));
        el('memoryGrid').appendChild(button);
      });
    }

    function flipCard(id) {
      if (lockMemory) return;
      const card = memoryDeck.find(c => c.id === id);
      if (!card || card.matched || card.revealed) return;
      card.revealed = true;
      revealedMemory.push(card);
      beep(580, 0.04);
      renderMemory();

      if (revealedMemory.length === 2) {
        lockMemory = true;
        const [a, b] = revealedMemory;
        const isMatch = a.pair === b.pair && a.id !== b.id;
        setTimeout(() => {
          if (isMatch) {
            a.matched = true;
            b.matched = true;
            matchedCount += 1;
            if (matchedCount >= currentPairsCount) {
              const elapsed = finishGameTimer();
              const baseXP = state.difficulty === 'challenge' ? 55 : 40;
              const bonusXP = state.difficulty === 'challenge' && elapsed <= 45 ? 10 : 0;
              awardXP(baseXP + bonusXP, state.difficulty === 'challenge' ? 20 : 15);
              state.gamePlayedToday += 1;
              const bestKey = getBestTimeKey();
              if (state[bestKey] == null || elapsed < state[bestKey]) state[bestKey] = elapsed;
              updateDailyMission('game');
              setMascotLine(bonusXP
                ? `클리어. ${formatTime(elapsed)}라 보너스까지 챙겼네.`
                : `클리어. ${formatTime(elapsed)} 걸렸어. 꽤 잘했는데?`);
              beep(900, 0.12);
              renderStats();
              renderGameMeta();
            } else {
              setMascotLine('매치 성공. 방금 그 기억 그대로 밀고 가자.');
            }
          } else {
            a.revealed = false;
            b.revealed = false;
            setMascotLine('아깝다. 그래도 방금 본 거라 다음엔 맞춤.');
          }
          revealedMemory = [];
          lockMemory = false;
          renderMemory();
          saveState();
        }, 650);
      }
    }

    el('newGameBtn').addEventListener('click', () => {
      buildMemoryGame();
      setMascotLine('새 판 깔았어. 이번엔 좀 더 빨리 해보자.');
    });

    el('resetDataBtn').addEventListener('click', () => {
      if (!confirm('진행도를 정말 리셋할까?')) return;
      clearGameTimer();
      localStorage.removeItem(storageKey);
      state = loadState();
      currentKanaDeck = getKanaDeck();
      currentQuizOrder = shuffle([...getQuizPool()]);
      buildMemoryGame();
      renderAll();
      setMascotLine('초기화 완료. 다시 처음부터 귀엽게 시작하자.');
    });

    function shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function cryptoRandom() {
      return Math.random().toString(36).slice(2) + Date.now().toString(36).slice(-4);
    }

    function beep(freq = 660, duration = 0.05) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.frequency.value = freq;
        oscillator.type = 'sine';
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);
        oscillator.start();
        oscillator.stop(ctx.currentTime + duration);
      } catch {}
    }

    function renderAll() {
      renderStats();
      renderMissions();
      renderKana();
      renderQuiz();
      renderPhraseList();
      renderGameMeta();
      renderMemory();
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      el('installBtn').textContent = '앱으로 설치';
    });

    el('installBtn').addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else {
        setMascotLine('iPhone이면 공유 버튼 눌러서 홈 화면에 추가하면 돼.');
      }
    });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    buildMemoryGame();
    renderAll();
  
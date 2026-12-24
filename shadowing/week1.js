/* EJ English · 쉐도잉 — 1주차 (2027-01-04 ~ 01-08, 기사는 2026년 12월 뉴스)
   레벨: low = 초등 저학년, high = 초등 고학년, mid = 중등
   초등: 뉴스 3 + 문학 2 / 중등: 비문학(뉴스) 5
   뉴스 기사는 실제 최근 뉴스를 바탕으로 새로 쓴 글이고, 문학은 저작권이 끝난 작품(이솝, 오 헨리, 안데르센)을 쉽게 다시 쓴 글이에요.
   quiz.a = 정답 번호 (0부터 시작, 보기 5개)
   thinking.hint / writing.starters = 초등만 화면에 보여요 (중등 데이터에는 넣지 않음) */
window.SHADOW_WEEK = {
  id: 'w1',
  title: '1주차',
  start: '2027-01-04',
  articles: [

  /* ===================== 초등 저학년 ===================== */
  { id: 'w1-low-1', level: 'low', day: 1, genre: 'news', topic: '새로운 동물 발견',
    title: 'A Tiny New Animal',
    source: '2026년 12월 뉴스: 미국 콜로라도에서 88년 만에 새로운 육지 포유류 발견',
    sentences: [
      'Scientists found a new animal in Colorado, a state in America.',
      'It is a tiny shrew.',
      'A shrew looks a little like a mouse.',
      'It has a long, pointy nose and very small eyes.',
      'This shrew is about as long as your finger.',
      'It is even lighter than a coin!',
      'It lives high up in the mountains, where it is cold.',
      'A scientist first saw it in 2012.',
      'She looked closely and saw that its head was smaller than the heads of other shrews.',
      'She and her team studied it for many years.',
      'At last, they knew it was a new kind of animal.',
      'They named it with a word that means "tiny."',
      'The word comes from the Ute people, who have lived on that land for a long time.',
      'It is the first new land mammal found in America in 88 years.',
      'There are still new things to find on Earth!'
    ],
    vocab: [['scientist','과학자'],['tiny','아주 작은'],['shrew','뒤쥐'],['mountain','산'],['mammal','포유류']],
    quiz: [
      { q: 'What did scientists find?', ko: '과학자들은 무엇을 찾았나요?', o: ['a new kind of fish', 'a tiny new shrew', 'a big brown bear', 'a new flower', 'a new bird'], a: 1 },
      { q: 'When did a scientist first see the shrew?', ko: '과학자는 언제 처음 뒤쥐를 보았나요?', o: ['in 1938', 'in 2020', 'in 2012', 'last week', 'in 1990'], a: 2 },
      { q: 'Where does the shrew live?', ko: '뒤쥐는 어디에 사나요?', o: ['in the sea', 'in a big city', 'in a hot desert', 'high up in the mountains', 'under a house'], a: 3 },
      { q: 'How did the scientist know it was different?', ko: '과학자는 어떻게 다른 뒤쥐라는 걸 알았나요?', o: ['Its tail was blue.', 'Its head was smaller.', 'It could fly.', 'It was very loud.', 'It had big ears.'], a: 1 },
      { q: '"It is even lighter than a coin." This means the shrew is ___.', ko: '"동전보다 가볍다"는 뒤쥐가 어떻다는 뜻일까요?', o: ['very heavy', 'very loud', 'very old', 'very fast', 'very light'], a: 4 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why do you think nobody found this shrew before?', ko: '왜 아무도 이 뒤쥐를 일찍 찾지 못했을까요?', hint: 'I think it was hard to find because it is very ___.' },
      { tag: 'Personalizing', q: 'Do you want to see this shrew? Why or why not?', ko: '이 뒤쥐를 보고 싶나요? 왜 그런가요?', hint: 'I want to see it because ___.' },
      { tag: 'Evaluating', q: 'Is "tiny" a good name for this animal? Why?', ko: '"tiny(아주 작은)"는 좋은 이름일까요? 왜요?', hint: 'I think it is a good name because the shrew is ___.' },
      { tag: 'Reflecting', q: 'What new animal would you like to find someday?', ko: '언젠가 어떤 새로운 동물을 찾고 싶나요?', hint: 'I would like to find a ___ that can ___.' }
    ],
    writing: { type: 'What if', ko: '만약에 나라면', prompt: 'What if you found a new animal? Write 2–3 sentences.',
      starters: ['If I found a new animal, I would name it ...', 'It would look like ...', 'I would ...'] },
    weekly: { prompt: 'You found a new animal! Tell us its name, what it looks like, where it lives, and what it eats.',
      starters: ['I found a new animal called ...', 'It looks like ...', 'It lives ...', 'It eats ...', 'I like it because ...'] } },

  { id: 'w1-low-2', level: 'low', day: 2, genre: 'literature', topic: '이솝 우화',
    title: 'The North Wind and the Sun',
    source: '이솝 우화 「북풍과 해님」 쉽게 다시 쓰기',
    sentences: [
      'One cold day, the North Wind and the Sun had an argument.',
      '"I am stronger than you," said the Wind.',
      '"Maybe you are, and maybe you are not," said the Sun.',
      '"Let\'s have a contest and find out."',
      'Just then, they saw a man walking down the road.',
      'He was wearing a big, warm coat.',
      '"Whoever can make that man take off his coat wins," said the Sun.',
      'The Wind went first.',
      'He blew and blew as hard as he could.',
      'The air got colder, so the man held his coat even tighter.',
      'At last, the Wind was tired and gave up.',
      'Then it was the Sun\'s turn.',
      'The Sun smiled and shined softly and warmly.',
      'Soon the man felt hot, so he took off his coat and sat under a tree.',
      'Being gentle and kind can be stronger than being rough.'
    ],
    vocab: [['argument','말다툼'],['stronger','더 강한'],['blow (blew)','(바람이) 불다'],['tighter','더 꽉'],['warmly','따뜻하게']],
    quiz: [
      { q: 'What did the Wind and the Sun argue about?', ko: '바람과 해님은 무엇 때문에 다투었나요?', o: ['who was bigger', 'who was older', 'who was stronger', 'who was faster', 'who was brighter'], a: 2 },
      { q: 'What was the man wearing?', ko: '남자는 무엇을 입고 있었나요?', o: ['a red hat', 'a big, warm coat', 'a raincoat', 'a T-shirt', 'a scarf'], a: 1 },
      { q: 'What did the man do when the Wind blew?', ko: '바람이 불자 남자는 어떻게 했나요?', o: ['He ran home.', 'He took off his coat.', 'He fell asleep.', 'He held his coat even tighter.', 'He sang a song.'], a: 3 },
      { q: 'Who won the contest?', ko: '누가 이겼나요?', o: ['the Sun', 'the Wind', 'the man', 'nobody', 'the tree'], a: 0 },
      { q: 'What is the lesson of the story?', ko: '이 이야기의 교훈은 무엇인가요?', o: ['Wind is always strong.', 'Coats are bad.', 'Never go outside.', 'Being gentle and kind can be strong.', 'Always go first.'], a: 3 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why did the man hold his coat tighter?', ko: '남자는 왜 코트를 더 꽉 잡았을까요?', hint: 'He held it tighter because he felt ___.' },
      { tag: 'Evaluating', q: 'Was the Sun smart? Why?', ko: '해님은 똑똑했나요? 왜요?', hint: 'Yes, the Sun was smart because ___.' },
      { tag: 'Personalizing', q: 'When were you kind to a friend?', ko: '친구에게 친절했던 때는 언제인가요?', hint: 'I was kind when I ___.' },
      { tag: 'Reflecting', q: 'How do you feel when someone is rough with you?', ko: '누가 나에게 거칠게 대하면 기분이 어떤가요?', hint: 'I feel ___ when someone is rough with me.' }
    ],
    writing: { type: 'Letter', ko: '편지 쓰기', prompt: 'Write a short letter to the North Wind. Give it some advice.',
      starters: ['Dear North Wind, ...', 'Next time, you should ...', 'From, ...'] },
    weekly: { prompt: 'Write a new story: the North Wind and the Sun have another contest. What is the contest, and who wins?',
      starters: ['One day, the Wind and the Sun had a new contest.', 'The contest was to ...', 'First, the Wind ...', 'Then, the Sun ...', 'In the end, ...'] } },

  { id: 'w1-low-3', level: 'low', day: 3, genre: 'news', topic: '우주 탐사',
    title: 'A Spaceship Visits Mercury',
    source: '2026년 11~12월 뉴스: 유럽·일본 탐사선 베피콜롬보, 수성 도착',
    sentences: [
      'Mercury is the planet closest to the Sun.',
      'It is the smallest planet, too.',
      'In the daytime, it is very, very hot.',
      'But at night, it gets very cold.',
      'A spaceship named BepiColombo flew to Mercury.',
      'The trip took eight long years!',
      'Getting close to the Sun is hard, because the Sun pulls things in fast.',
      'So the spaceship flew around other planets to slow down.',
      'In November, it finally got to Mercury.',
      'BepiColombo is really two spaceships in one.',
      'One is from Europe, and one is from Japan.',
      'Now the two will split and fly around Mercury on their own paths.',
      'They will take pictures and study the planet.',
      'Scientists want to know if there is ice in Mercury\'s dark holes.',
      'Who knows what they will find?'
    ],
    vocab: [['planet','행성'],['closest','가장 가까운'],['spaceship','우주선'],['finally','마침내'],['split','나누어지다']],
    quiz: [
      { q: 'Which planet is closest to the Sun?', ko: '태양에 가장 가까운 행성은?', o: ['Earth', 'Mars', 'Jupiter', 'Mercury', 'Venus'], a: 3 },
      { q: 'How long did the trip take?', ko: '여행은 얼마나 걸렸나요?', o: ['eight days', 'eight years', 'eight months', 'eight hours', 'eight weeks'], a: 1 },
      { q: 'Why did the spaceship fly around other planets?', ko: '우주선은 왜 다른 행성 주위를 돌았나요?', o: ['to slow down', 'to get food', 'to take a rest', 'to find friends', 'to go faster'], a: 0 },
      { q: 'Where are the two spaceships from?', ko: '두 우주선은 어디에서 왔나요?', o: ['America and China', 'Korea and Japan', 'Europe and Japan', 'Europe and Africa', 'Canada and Korea'], a: 2 },
      { q: 'What do scientists want to know?', ko: '과학자들은 무엇이 궁금한가요?', o: ['if Mercury has trees', 'if there is ice in Mercury\'s dark holes', 'if people live there', 'if Mercury has a moon', 'if it is cold in the day'], a: 1 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why did it take so long to get to Mercury?', ko: '수성까지 가는 데 왜 그렇게 오래 걸렸을까요?', hint: 'I think it took long because Mercury is ___.' },
      { tag: 'Evaluating', q: 'Is it good that two countries worked together? Why?', ko: '여러 나라가 함께 일한 것은 좋은 일일까요? 왜요?', hint: 'It is good because they can ___.' },
      { tag: 'Personalizing', q: 'Would you like to fly in a spaceship? Why?', ko: '우주선을 타고 싶나요? 왜요?', hint: 'I would like to fly because ___.' },
      { tag: 'Reflecting', q: 'What do you want to know about Mercury?', ko: '수성에 대해 무엇이 궁금한가요?', hint: 'I want to know if Mercury has ___.' }
    ],
    writing: { type: 'Postcard', ko: '엽서 쓰기', prompt: 'Imagine you are on BepiColombo. Write a postcard to your family.',
      starters: ['Hi, Mom and Dad! I am near Mercury.', 'I can see ...', 'I feel ...'] },
    weekly: { prompt: 'You are an astronaut going to Mercury. Write about your trip: what you pack, what you see, and how you feel.',
      starters: ['Today I am going to Mercury.', 'I will pack ...', 'From my window, I can see ...', 'Mercury looks ...', 'I feel ... because ...'] } },

  { id: 'w1-low-4', level: 'low', day: 4, genre: 'literature', topic: '겨울 이야기',
    title: 'Mina and Mr. Button',
    source: 'EJ English 창작 동화',
    sentences: [
      'It snowed all night long.',
      'In the morning, everything was white.',
      'Mina put on her boots and ran outside.',
      'She rolled a big snowball and a small snowball.',
      'Then she put the small one on top of the big one.',
      'She gave her snowman a carrot nose and a red hat.',
      'She used three black buttons for his coat.',
      '"I will call you Mr. Button," she said with a smile.',
      'The next day, the sun came out.',
      'Mr. Button began to melt, drop by drop.',
      'Mina felt very sad, and a tear rolled down her cheek.',
      'Her grandma hugged her and said, "Let\'s take a picture of him."',
      'They put the picture on the fridge.',
      'Now Mina can see Mr. Button every day.',
      'Happy days may end, but we can keep them in our hearts.'
    ],
    vocab: [['snowman','눈사람'],['carrot','당근'],['melt','녹다'],['picture','사진'],['heart','마음, 심장']],
    quiz: [
      { q: 'What did Mina make?', ko: '미나는 무엇을 만들었나요?', o: ['a sandcastle', 'a cake', 'a kite', 'a snowman', 'a card'], a: 3 },
      { q: 'What did Mina use for the snowman\'s coat?', ko: '눈사람 코트에 무엇을 썼나요?', o: ['three black buttons', 'three red apples', 'two stones', 'a blue scarf', 'a paper star'], a: 0 },
      { q: 'Why did Mr. Button begin to melt?', ko: 'Mr. Button은 왜 녹기 시작했나요?', o: ['It rained.', 'A dog ate him.', 'The sun came out.', 'Mina hugged him.', 'The wind blew.'], a: 2 },
      { q: 'Who helped Mina feel better?', ko: '누가 미나의 기분을 풀어 주었나요?', o: ['her teacher', 'her grandma', 'her friend', 'her dad', 'her cat'], a: 1 },
      { q: 'Where did they put the picture?', ko: '사진을 어디에 붙였나요?', o: ['in a book', 'on the wall at school', 'in the snow', 'on the fridge', 'in a box'], a: 3 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why did Mina feel sad?', ko: '미나는 왜 슬펐을까요?', hint: 'Mina felt sad because Mr. Button ___.' },
      { tag: 'Evaluating', q: 'Was Grandma\'s idea good? Why?', ko: '할머니의 생각은 좋은 생각이었나요? 왜요?', hint: 'Yes, it was good because Mina can ___.' },
      { tag: 'Personalizing', q: 'What would you name your snowman?', ko: '내 눈사람에게는 어떤 이름을 지어 줄까요?', hint: 'I would name my snowman ___ because ___.' },
      { tag: 'Reflecting', q: 'What happy day do you keep in your heart?', ko: '마음속에 간직하고 싶은 행복한 날은 언제인가요?', hint: 'I remember the day when I ___.' }
    ],
    writing: { type: 'Diary', ko: '일기 쓰기', prompt: 'You are Mina. Write a short diary about the day you made Mr. Button.',
      starters: ['Today it snowed a lot.', 'I made ...', 'I felt ...'] },
    weekly: { prompt: 'Write a new ending: Mr. Button comes back next winter. What happens?',
      starters: ['Next winter, it snowed again.', 'Mina went outside and ...', 'Mr. Button said, "..."', 'They ...', 'Mina was so ...'] } },

  { id: 'w1-low-5', level: 'low', day: 5, genre: 'news', topic: '음식과 과학',
    title: 'Flowers for Dinner?',
    source: '2026년 12월 뉴스: 버려지던 금잔화(마리골드)에서 단백질을 찾다',
    sentences: [
      'Marigolds are bright orange and yellow flowers.',
      'You may see them in gardens and parks.',
      'Many farms around the world grow lots of them.',
      'People use marigolds to make pretty yellow colors.',
      'But after that, many parts of the flowers get thrown away.',
      'That is a lot of waste!',
      'Now scientists found something surprising.',
      'The leftover parts have protein!',
      'Protein is in foods like eggs, beans, and meat.',
      'It helps our bodies grow big and strong.',
      'Scientists think marigold protein could go into our food someday.',
      'Maybe one day you will eat bread or snacks made with it.',
      'That means less waste and more food for people.',
      'But first, scientists must check that it is safe and tasty.',
      'Who knew flowers could be so useful?'
    ],
    vocab: [['flower','꽃'],['thrown away','버려진'],['leftover','남은'],['protein','단백질'],['waste','쓰레기, 낭비']],
    quiz: [
      { q: 'What color are marigolds?', ko: '마리골드는 무슨 색인가요?', o: ['blue and purple', 'black and white', 'pink and green', 'orange and yellow', 'red and blue'], a: 3 },
      { q: 'What do people make with marigolds?', ko: '사람들은 마리골드로 무엇을 만드나요?', o: ['paper', 'yellow colors', 'toys', 'shoes', 'glue'], a: 1 },
      { q: 'What did scientists find in the leftover parts?', ko: '과학자들은 남은 부분에서 무엇을 찾았나요?', o: ['gold', 'water', 'sugar', 'salt', 'protein'], a: 4 },
      { q: 'Which food has protein?', ko: '단백질이 들어 있는 음식은?', o: ['candy', 'water', 'eggs', 'ice', 'juice'], a: 2 },
      { q: 'What must scientists check first?', ko: '과학자들이 먼저 확인해야 하는 것은?', o: ['that it is safe and tasty', 'that it is blue', 'that it is cheap to throw away', 'that it grows fast', 'that it smells sweet'], a: 0 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why did people throw away parts of the flowers?', ko: '사람들은 왜 꽃의 일부를 버렸을까요?', hint: 'I think they threw them away because they did not know ___.' },
      { tag: 'Personalizing', q: 'Would you eat food made from flowers? Why?', ko: '꽃으로 만든 음식을 먹어 볼 건가요? 왜요?', hint: 'I would / would not eat it because ___.' },
      { tag: 'Evaluating', q: 'Why is it good to waste less food?', ko: '음식을 덜 버리는 것이 왜 좋을까요?', hint: 'It is good because ___.' },
      { tag: 'Reflecting', q: 'What food do you sometimes throw away?', ko: '내가 가끔 버리는 음식은 무엇인가요?', hint: 'I sometimes throw away ___ because ___.' }
    ],
    writing: { type: 'Opinion', ko: '내 생각 쓰기', prompt: 'Should we eat food made from flowers? Write your opinion in 2–3 sentences.',
      starters: ['I think we should / should not ...', 'This is because ...', 'Also, ...'] },
    weekly: { prompt: 'Invent a new food made from flowers. What is it called, how does it taste, and who would you share it with?',
      starters: ['My new food is called ...', 'It is made from ...', 'It tastes ...', 'I would share it with ...', 'People will love it because ...'] } },

  /* ===================== 초등 고학년 ===================== */
  { id: 'w1-high-1', level: 'high', day: 1, genre: 'news', topic: '새로운 동물 발견',
    title: 'The Smallest Surprise in the Mountains',
    source: '2026년 12월 뉴스: 콜로라도 대학 연구팀, 1938년 이후 첫 미국 신종 육지 포유류 발표',
    sentences: [
      'Scientists in Colorado have discovered a new kind of animal: a tiny shrew.',
      'It is the first new land mammal found in the United States since 1938.',
      'Shrews look like mice, but they are actually closer relatives of moles.',
      'This one is only about three inches long and weighs less than a dime.',
      'The story began in 2012, when a scientist named Christy McCain was studying small animals in the mountains.',
      'She noticed that one shrew had a much smaller skull than the others.',
      'At first, everyone thought it was one of Colorado\'s eleven known kinds of shrews.',
      'After years of careful study, the team proved that it was something new.',
      'They gave it a name from the Ute language that means "tiny."',
      'They chose this name to honor the Ute people, who have protected the land for centuries.',
      'So far, the shrew has been found in only two places, high in the San Juan Mountains.',
      'McCain plans to search more to learn how many of them there are.',
      'This discovery shows that nature still has secrets, even in places we think we know well.'
    ],
    vocab: [['discover','발견하다'],['relative','친척, 비슷한 종류'],['skull','두개골'],['honor','기리다, 존중하다'],['century','100년, 세기']],
    quiz: [
      { q: 'What is the main idea of the article?', o: ['Shrews are dangerous animals.', 'A new kind of shrew was found in Colorado.', 'Moles and mice are the same animal.', 'Colorado has too many shrews.', 'Scientists stopped studying animals.'], a: 1 },
      { q: 'What made Christy McCain think the shrew was different?', o: ['its long tail', 'its loud voice', 'its bright color', 'its sharp teeth', 'its much smaller skull'], a: 4 },
      { q: 'Why did the scientists choose a Ute word for the name?', o: ['because it was short', 'to honor the Ute people', 'because it was funny', 'because the shrew is Ute', 'because a law said so'], a: 1 },
      { q: 'The word "honor" in the article is closest in meaning to ___.', o: ['forget', 'laugh at', 'hide', 'show respect for', 'sell'], a: 3 },
      { q: 'What will McCain do next?', o: ['keep the shrew as a pet', 'stop studying shrews', 'search more to learn how many there are', 'move to another country', 'sell the shrew'], a: 2 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why do you think it took more than ten years to prove the shrew was new?', hint: 'I think it took a long time because scientists had to ___.' },
      { tag: 'Evaluating', q: 'Do you think it was a good idea to name the shrew with a Ute word? Explain.', hint: 'I think it was a good idea because ___.' },
      { tag: 'Analyzing', q: 'Why might an animal that lives in only two places be in danger?', hint: 'It might be in danger because if its home ___.' },
      { tag: 'Reflecting', q: 'Have you ever noticed something small that other people missed? Describe it.', hint: 'Once, I noticed that ___.' }
    ],
    writing: { type: 'What if', ko: '만약에 나라면', prompt: 'What if you were the scientist who found the shrew? Write 2–3 sentences about how you would feel and what you would do next.',
      starters: ['If I found the shrew, I would feel ...', 'First, I would ...', 'Then, I would ...'] },
    weekly: { prompt: 'Write a news report about a new animal that you discovered. Explain where you found it, what makes it special, and why it is important.',
      starters: ['A new animal was discovered in ...', 'It is special because ...', 'It was found when ...', 'Scientists think ...', 'This discovery is important because ...'] } },

  { id: 'w1-high-2', level: 'high', day: 2, genre: 'literature', topic: '크리스마스 단편',
    title: 'The Gift of the Magi',
    source: '오 헨리 「크리스마스 선물(The Gift of the Magi)」 쉽게 다시 쓰기',
    sentences: [
      'Della had only one dollar and eighty-seven cents.',
      'Tomorrow was Christmas, and she wanted to buy a gift for her husband, Jim.',
      'Jim had a beautiful gold watch, but it had no chain.',
      'Della had something special, too: her long, shining hair.',
      'She went to a shop and sold her hair for twenty dollars.',
      'With the money, she bought a fine chain for Jim\'s watch.',
      'That evening, Jim came home and stared at her short hair.',
      'Then he slowly handed her a small box.',
      'Inside were beautiful combs for her long hair.',
      'Jim had sold his watch to buy them.',
      'Now Della had no long hair, and Jim had no watch.',
      'But they smiled, because each had given away their greatest treasure.',
      'Their gifts showed how much they loved each other.'
    ],
    vocab: [['husband','남편'],['chain','(시계) 줄'],['stare','빤히 쳐다보다'],['comb','빗'],['treasure','보물']],
    quiz: [
      { q: 'Why did Della sell her hair?', o: ['She wanted short hair.', 'Jim asked her to.', 'Her hair was too heavy.', 'She needed money for Jim\'s gift.', 'She wanted to buy food.'], a: 3 },
      { q: 'What did Della buy for Jim?', o: ['a new watch', 'a hat', 'combs', 'a book', 'a chain for his watch'], a: 4 },
      { q: 'What did Jim buy for Della?', o: ['combs for her hair', 'a necklace', 'a dress', 'a watch', 'a coat'], a: 0 },
      { q: 'Why did Jim "stare" at Della?', o: ['He was angry about dinner.', 'He was surprised by her short hair.', 'He did not know her.', 'He wanted to sleep.', 'He saw a ghost.'], a: 1 },
      { q: 'What is the message of the story?', o: ['Money is the best gift.', 'Never cut your hair.', 'Watches are important.', 'Love is about giving, not about things.', 'Shopping is fun.'], a: 3 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'How do you think Jim felt when he opened Della\'s gift?', hint: 'I think Jim felt ___ because ___.' },
      { tag: 'Evaluating', q: 'Were their gifts useless or wonderful? Explain your opinion.', hint: 'I think the gifts were ___ because ___.' },
      { tag: 'Interpreting', q: 'What does "their greatest treasure" mean in this story?', hint: 'It means the thing each person ___.' },
      { tag: 'Personalizing', q: 'What is the best gift you have ever given or received? Why was it special?', hint: 'The best gift was ___. It was special because ___.' }
    ],
    writing: { type: 'Letter', ko: '편지 쓰기', prompt: 'You are Della. Write a short Christmas card to Jim.',
      starters: ['Dear Jim,', 'I sold my hair because ...', 'Merry Christmas, ...'] },
    weekly: { prompt: 'Write about a gift you want to give someone this Christmas. Who is it for, what is it, and why did you choose it?',
      starters: ['This Christmas, I want to give a gift to ...', 'The gift is ...', 'I chose it because ...', 'When they open it, I think they will ...', 'Giving gifts makes me feel ...'] } },

  { id: 'w1-high-3', level: 'high', day: 3, genre: 'news', topic: '어린이와 SNS',
    title: 'What Age Is Right for Social Media?',
    source: '2026년 12월 뉴스: 이탈리아, 13세 미만 SNS 계정 금지 법 통과',
    sentences: [
      'This month, Italy passed a new law about children and social media.',
      'Under the law, children under 13 cannot have their own social media accounts.',
      'Kids who are 13 or 14 can use social media only through an account linked to a parent.',
      'From age 15, teens can open accounts by themselves.',
      'Social media companies will have to check how old their users are.',
      'Italy is not the only country doing this.',
      'Australia banned accounts for children under 16 in 2025.',
      'Other countries, such as France and the United Kingdom, are thinking about similar rules.',
      'Many leaders worry that too much time online can hurt young people\'s sleep and mood.',
      'Others say social media helps kids stay in touch with friends and learn new things.',
      'They believe that teaching kids to use it wisely is better than a ban.',
      'What do you think is the right age to start?'
    ],
    vocab: [['law','법'],['account','계정'],['linked','연결된'],['ban','금지(하다)'],['wisely','현명하게']],
    quiz: [
      { q: 'What is the article mainly about?', o: ['how to make a social media account', 'a famous Italian singer', 'new rules about kids and social media', 'how to sleep better', 'a new kind of phone'], a: 2 },
      { q: 'Under Italy\'s law, who cannot have their own account?', o: ['children under 13', 'teens over 15', 'parents', 'teachers', 'everyone'], a: 0 },
      { q: 'What must social media companies do?', o: ['give free phones', 'close every account', 'pay children', 'check users\' ages', 'make new games'], a: 3 },
      { q: 'Which country banned accounts for children under 16?', o: ['Italy', 'France', 'the United Kingdom', 'Korea', 'Australia'], a: 4 },
      { q: 'Why do some people NOT like a ban?', o: ['They think phones are too expensive.', 'They think teaching kids to use it wisely is better.', 'They think kids should sleep less.', 'They think social media is boring.', 'They want more ads.'], a: 1 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why do you think the law lets 13- and 14-year-olds use accounts linked to a parent?', hint: 'I think it is because parents can ___.' },
      { tag: 'Evaluating', q: 'Do you agree with Italy\'s new law? Why or why not?', hint: 'I agree / disagree because ___.' },
      { tag: 'Analyzing', q: 'How can too much time online hurt sleep?', hint: 'It can hurt sleep because when we use phones at night, ___.' },
      { tag: 'Personalizing', q: 'How much time do you spend online each day? Is it too much?', hint: 'I spend about ___ online. I think it is ___.' }
    ],
    writing: { type: 'Opinion', ko: '주장하는 글', prompt: 'What is the right age to start using social media? Give your opinion and one reason.',
      starters: ['I think the right age is ...', 'This is because ...', 'For example, ...'] },
    weekly: { prompt: 'Make a set of rules for kids using phones and social media. Explain each rule and why it matters.',
      starters: ['Here are my rules for using phones.', 'First, kids should ...', 'Second, ...', 'Third, ...', 'These rules are important because ...'] } },

  { id: 'w1-high-4', level: 'high', day: 4, genre: 'news', topic: '우주 탐사',
    title: 'At Last, a Visitor for Mercury',
    source: '2026년 11~12월 뉴스: 베피콜롬보, 8년 비행 끝에 수성 궤도 진입',
    sentences: [
      'After a journey of eight years, a spacecraft has finally arrived at Mercury.',
      'Its name is BepiColombo, and Europe and Japan built it together.',
      'Mercury is the smallest planet and the closest one to the Sun.',
      'It is very hard to reach, because the Sun\'s strong pull makes spacecraft go faster and faster.',
      'To slow down, BepiColombo flew past Earth, Venus, and Mercury many times.',
      'On November 21, it began to circle Mercury.',
      'In December, the team planned to split it into two orbiters.',
      'The European orbiter will map the planet\'s surface.',
      'The Japanese orbiter, called Mio, will study Mercury\'s magnetic field.',
      'Their main science work will begin in the spring of 2027.',
      'Scientists hope to solve mysteries, such as how ice can hide in Mercury\'s dark craters.',
      'Even a small, sun-baked planet can hold big surprises.'
    ],
    vocab: [['journey','여행, 여정'],['reach','도착하다, 닿다'],['orbiter','궤도선'],['surface','표면'],['crater','분화구']],
    quiz: [
      { q: 'What is the main idea of the article?', o: ['Mercury is bigger than Earth.', 'Japan built a new airport.', 'A spacecraft reached Mercury after a long trip.', 'People will live on Mercury.', 'The Sun is getting smaller.'], a: 2 },
      { q: 'Why is Mercury hard to reach?', o: ['It is too cold.', 'It moves backward.', 'It has no surface.', 'The Sun\'s pull makes spacecraft go too fast.', 'It is hidden behind Venus.'], a: 3 },
      { q: 'Why did BepiColombo fly past other planets?', o: ['to take selfies', 'to slow down', 'to pick up fuel', 'to visit astronauts', 'to go faster'], a: 1 },
      { q: 'What will Mio study?', o: ['the Moon', 'Earth\'s oceans', 'Mercury\'s magnetic field', 'the Sun\'s color', 'Venus\'s clouds'], a: 2 },
      { q: 'The word "reach" is closest in meaning to ___.', o: ['leave', 'break', 'paint', 'get to', 'forget'], a: 3 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why do you think Europe and Japan decided to work together?', hint: 'I think they worked together because ___.' },
      { tag: 'Analyzing', q: 'Why is it surprising that a planet so close to the Sun might have ice?', hint: 'It is surprising because Mercury is ___, but ice ___.' },
      { tag: 'Evaluating', q: 'Is it worth spending eight years and lots of money to study Mercury? Explain.', hint: 'I think it is / is not worth it because ___.' },
      { tag: 'Personalizing', q: 'If you could send a spacecraft anywhere in space, where would you send it?', hint: 'I would send it to ___ because ___.' }
    ],
    writing: { type: 'Invitation', ko: '초대하는 글', prompt: 'Write a short invitation asking your friends to watch the first pictures from Mercury with you.',
      starters: ['You are invited to ...', 'We will ...', 'Please come to ...'] },
    weekly: { prompt: 'Imagine you are Mio, the Japanese orbiter. Write a diary entry about your long trip and your first day around Mercury.',
      starters: ['Dear Diary, my name is Mio.', 'I traveled for ...', 'Today, I finally ...', 'Mercury looks ...', 'Tomorrow, I will ...'] } },

  { id: 'w1-high-5', level: 'high', day: 5, genre: 'literature', topic: '안데르센 동화',
    title: 'The Little Fir Tree',
    source: '안데르센 「전나무」 쉽게 다시 쓰기',
    sentences: [
      'In a quiet forest stood a little fir tree.',
      'It was never happy with where it was.',
      '"I wish I were tall like the others," it sighed.',
      'It did not enjoy the warm sun, the fresh air, or the singing birds.',
      'One winter, people cut it down and took it to a house.',
      'They decorated it with candles, toys, and a golden star.',
      '"Now my life will be wonderful!" thought the tree.',
      'The children danced around it, and it felt proud.',
      'But the next morning, it was carried up to a dark attic.',
      'There, it remembered the forest, the sunshine, and the birds.',
      '"I was happy then," it said, "but I did not know it."',
      'Sometimes we only see how good things are after they are gone.'
    ],
    vocab: [['fir tree','전나무'],['sigh','한숨 쉬다'],['decorate','장식하다'],['proud','자랑스러운'],['attic','다락방']],
    quiz: [
      { q: 'What did the little fir tree want at the beginning?', o: ['to be small forever', 'to live in the sea', 'to become a bird', 'to be tall like the others', 'to live in a house'], a: 3 },
      { q: 'What did the tree NOT enjoy in the forest?', o: ['the candles', 'the warm sun and the birds', 'the children', 'the attic', 'the golden star'], a: 1 },
      { q: 'Where was the tree taken in winter?', o: ['to a school', 'to a river', 'to a farm', 'to a shop', 'to a house'], a: 4 },
      { q: 'Where was the tree the next morning?', o: ['back in the forest', 'on the roof', 'in a dark attic', 'in a garden', 'in a car'], a: 2 },
      { q: 'What did the tree learn?', o: ['Attics are fun.', 'Trees should be tall.', 'Stars are heavy.', 'It was happy before, but did not know it.', 'Children are noisy.'], a: 3 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why was the little tree never happy in the forest?', hint: 'It was not happy because it always wanted ___.' },
      { tag: 'Interpreting', q: 'What does the last sentence of the story mean to you?', hint: 'It means that we should ___.' },
      { tag: 'Evaluating', q: 'Was the tree\'s night in the house really wonderful? Explain.', hint: 'I think it was / was not wonderful because ___.' },
      { tag: 'Personalizing', q: 'What is something good in your life now that you might forget to enjoy?', hint: 'Something good in my life now is ___.' }
    ],
    writing: { type: 'Advice', ko: '조언하는 글', prompt: 'Write 2–3 sentences of advice to the little fir tree before it leaves the forest.',
      starters: ['Dear little tree, ...', 'You should ...', 'Remember that ...'] },
    weekly: { prompt: 'Rewrite the story with a happy ending. What does the little tree learn, and what happens to it?',
      starters: ['In a quiet forest stood a little fir tree.', 'One day, it realized ...', 'So it decided to ...', 'In the end, ...', 'The tree learned that ...'] } },

  /* ===================== 중등 (비문학) ===================== */
  { id: 'w1-mid-1', level: 'mid', day: 1, genre: 'news', topic: '생물 다양성',
    title: 'Small Shrew, Big Discovery',
    source: '2026년 12월 뉴스: 콜로라도 대학 연구팀, 미국 신종 육지 포유류 발표 (Journal of Mammalogy)',
    sentences: [
      'In December 2026, researchers at the University of Colorado Boulder announced a discovery that surprised many biologists.',
      'They had identified a new species of shrew living in Colorado\'s San Juan Mountains.',
      'It is the first new land mammal described in the United States from newly collected specimens since 1938.',
      'The animal is remarkably small, measuring about three inches long and weighing no more than a dime.',
      'Its story began in 2012, when ecologist Christy McCain noticed that one specimen had a much smaller skull than the others.',
      'At first, it was assumed to belong to one of Colorado\'s eleven known shrew species.',
      'Only after years of comparison and analysis did the team confirm that it was a separate species.',
      'The researchers named the shrew using a Ute word meaning "tiny."',
      'In doing so, they recognized the Ute people, who have cared for the shrew\'s habitat for centuries.',
      'So far, the species has been recorded at only two sites, high above sea level.',
      'This raises an important question: how many of these animals exist, and are they at risk?',
      'Species that live in narrow mountain habitats can be especially vulnerable to a warming climate.',
      'McCain is planning more field surveys to map where the shrew lives.',
      'The discovery is a reminder that nature has not been fully catalogued, even in well-studied places.',
      'Sometimes the most important findings are hidden in plain sight, waiting for someone to look more carefully.'
    ],
    vocab: [['identify','확인하다, 식별하다'],['specimen','표본'],['assume','추정하다'],['habitat','서식지'],['vulnerable','취약한'],['catalogue','목록을 만들다']],
    quiz: [
      { q: 'What is the main purpose of the article?', o: ['to explain how to catch shrews', 'to argue that mountains are dangerous', 'to compare mice and moles', 'to report a new species and explain why it matters', 'to describe life in a city'], a: 3 },
      { q: 'What first suggested the specimen might be different?', o: ['its much smaller skull', 'its unusual color', 'its loud call', 'its long tail', 'its unusual diet'], a: 0 },
      { q: 'Why did the researchers choose a Ute word for the name?', o: ['because Ute words are short', 'because the shrew was found by the Ute', 'to recognize the Ute people\'s care for the land', 'because it was required by law', 'because the scientists are Ute'], a: 2 },
      { q: 'In sentence 12, "vulnerable" is closest in meaning to ___.', o: ['powerful', 'well hidden', 'very common', 'easily harmed', 'quickly growing'], a: 3 },
      { q: 'Which can be inferred from the article?', o: ['The shrew is common across the U.S.', 'Scientists already know how many shrews exist.', 'The shrew lives near the ocean.', 'The species is not affected by climate.', 'Discovering a species can take many years.'], a: 4 }
    ],
    thinking: [
      { tag: 'Inferring', q: 'Why might a new mammal remain undiscovered for so long in a country as well studied as the United States?' },
      { tag: 'Evaluating', q: 'The researchers named the species to honor an Indigenous people. Is this a meaningful way to name species? Explain your view.' },
      { tag: 'Analyzing', q: 'Explain how a warming climate could threaten an animal that lives only in high mountain areas.' },
      { tag: 'Reflecting', q: 'The article says important findings can be "hidden in plain sight." Describe a time you discovered something by looking more carefully.' }
    ],
    writing: { type: 'Argument', ko: '주장하는 글', prompt: 'Should governments spend more money searching for undiscovered species? State your position with at least one reason. (2–3 sentences)' },
    weekly: { prompt: 'Write a persuasive paragraph to your city council asking them to protect a local natural area. Explain why the area matters and what should be done.' } },

  { id: 'w1-mid-2', level: 'mid', day: 2, genre: 'news', topic: '청소년과 SNS',
    title: 'Drawing a Line Online',
    source: '2026년 12월 뉴스: 이탈리아 13세 미만 SNS 금지, 세계 각국의 규제 확산',
    sentences: [
      'Around the world, governments are rethinking how young people use social media.',
      'In mid-December, Italy\'s parliament approved a measure that bars children under 13 from holding social media accounts.',
      'Teens aged 13 and 14 may use platforms only through accounts linked to a parent or guardian, while those 15 and older may manage their own.',
      'Platforms will be required to verify users\' ages, under rules that the national regulator must develop within nine months.',
      'Italy is part of a growing trend.',
      'Australia banned accounts for under-16s in December 2025, and countries such as France and the United Kingdom are debating similar limits.',
      'Supporters argue that social media is designed to keep users scrolling, which can harm sleep, attention, and mental health.',
      'They believe clear age limits protect children before they are ready to handle online pressure.',
      'Critics, however, raise several concerns.',
      'Age verification may require users to share personal information, creating new privacy risks.',
      'Determined teens may also find ways around the rules, such as borrowing an adult\'s account.',
      'Some experts argue that teaching digital literacy would be more effective than banning access.',
      'The debate reflects a difficult balance between protection and freedom.',
      'As more countries act, the results of these laws will be closely watched.',
      'Their success or failure may shape how a whole generation grows up online.'
    ],
    vocab: [['measure','조치, 법안'],['bar','금지하다'],['verify','확인하다, 검증하다'],['regulator','규제 기관'],['privacy','사생활, 개인정보'],['digital literacy','디지털 활용 능력']],
    quiz: [
      { q: 'What is the article mainly about?', o: ['how to design a social media app', 'why Australia is a popular country', 'the debate over age limits for social media', 'how teens borrow accounts', 'the history of the internet'], a: 2 },
      { q: 'According to Italy\'s law, what can a 14-year-old do?', o: ['open an independent account', 'use no social media at all', 'work for a platform', 'use an account linked to a parent', 'vote on the law'], a: 3 },
      { q: 'Which is a concern raised by critics?', o: ['Age checks could create privacy risks.', 'Teens sleep too much.', 'Platforms are too cheap.', 'Parents dislike phones.', 'The laws are too short.'], a: 0 },
      { q: 'In sentence 2, "bars" is closest in meaning to ___.', o: ['serves drinks', 'allows', 'reports', 'prevents', 'encourages'], a: 3 },
      { q: 'What does the writer suggest in the final two sentences?', o: ['All bans will fail.', 'Italy\'s law is perfect.', 'Social media will disappear.', 'Teens should decide the law.', 'The effects of these laws are still unknown and important.'], a: 4 }
    ],
    thinking: [
      { tag: 'Analyzing', q: 'Why do you think social media platforms are "designed to keep users scrolling"? Who benefits from this?' },
      { tag: 'Evaluating', q: 'Which argument in the article do you find most convincing — for or against age limits? Explain why.' },
      { tag: 'Applying', q: 'If Korea passed a law like Italy\'s, how would it change your daily life or your friends\' lives?' },
      { tag: 'Synthesizing', q: 'Suggest a solution that protects young people but still respects their freedom.' }
    ],
    writing: { type: 'Argument', ko: '주장하는 글', prompt: 'Should Korea ban social media accounts for students under 14? State your opinion and support it with a reason. (2–3 sentences)' },
    weekly: { prompt: 'Write a letter to a lawmaker explaining your view on social media age limits. Include at least two reasons and respond to one opposing argument.' } },

  { id: 'w1-mid-3', level: 'mid', day: 3, genre: 'news', topic: '우주 공학',
    title: 'The Long Road to Mercury',
    source: '2026년 11~12월 뉴스: ESA·JAXA 베피콜롬보, 수성 궤도 진입',
    sentences: [
      'Mercury may be the closest planet to the Sun, but it is one of the hardest places in the solar system to reach.',
      'A spacecraft traveling toward the Sun is pulled faster and faster by the Sun\'s gravity.',
      'To enter orbit around Mercury, it must lose a huge amount of speed rather than gain it.',
      'The European-Japanese mission BepiColombo solved this problem with patience.',
      'After launching in 2018, it made one flyby of Earth, two of Venus, and six of Mercury itself, using each planet\'s gravity like a brake.',
      'On November 21, 2026, after eight years in space, it finally entered orbit around Mercury.',
      'The arrival was not perfectly smooth, as engineers traced an unexpected problem during the maneuver to a software glitch.',
      'Fortunately, the mission team reported that the issue would not affect the next major steps.',
      'In December, the spacecraft was scheduled to separate into two orbiters with different jobs.',
      'Europe\'s orbiter will study the planet\'s surface and interior, while Japan\'s Mio will examine its magnetic field.',
      'Full scientific operations are expected to begin in spring 2027.',
      'Scientists hope to answer puzzling questions, such as why such a small planet has a magnetic field and how ice survives in permanently shadowed craters.',
      'BepiColombo shows that space exploration often depends less on speed than on careful planning.',
      'Sometimes, the shortest path is not the smartest one.'
    ],
    vocab: [['orbit','궤도'],['flyby','근접 비행'],['maneuver','기동, 조작'],['glitch','작은 결함'],['interior','내부'],['permanently','영구적으로']],
    quiz: [
      { q: 'Why is Mercury difficult to reach?', o: ['It is too far from the Sun.', 'It has a thick atmosphere.', 'Spacecraft speed up as they approach the Sun.', 'It moves too slowly.', 'It is always hidden.'], a: 2 },
      { q: 'How did BepiColombo slow down?', o: ['by opening a parachute', 'by using planets\' gravity during flybys', 'by turning off its engines', 'by landing on Venus', 'by changing its shape'], a: 1 },
      { q: 'What problem happened during orbit insertion?', o: ['A solar panel broke off.', 'The spacecraft lost contact for a year.', 'Mio crashed into Mercury.', 'A software glitch caused an unexpected issue.', 'It ran out of fuel.'], a: 3 },
      { q: 'In sentence 7, "glitch" is closest in meaning to ___.', o: ['a major success', 'a new planet', 'a fast engine', 'a long journey', 'a small fault'], a: 4 },
      { q: 'What does the final sentence most likely mean?', o: ['Spacecraft should always fly straight.', 'The quickest route is not always the best solution.', 'Mercury is very close to Earth.', 'Short trips are cheaper.', 'Planning is a waste of time.'], a: 1 }
    ],
    thinking: [
      { tag: 'Analyzing', q: 'Explain in your own words why a spacecraft heading toward the Sun needs to "brake" instead of speed up.' },
      { tag: 'Evaluating', q: 'The mission took eight years. Do you think long, expensive missions like this are worth it? Give reasons.' },
      { tag: 'Inferring', q: 'Why might it be useful to have two orbiters with different jobs instead of one?' },
      { tag: 'Reflecting', q: 'Describe a goal in your life where patience and planning matter more than speed.' }
    ],
    writing: { type: 'Cause & Effect', ko: '원인과 결과', prompt: 'Explain one cause and one effect of BepiColombo\'s long journey. (2–3 sentences)' },
    weekly: { prompt: 'Imagine you are designing a mission to another planet or moon. Explain where you would go, what you would study, and what challenges you would face.' } },

  { id: 'w1-mid-4', level: 'mid', day: 4, genre: 'news', topic: '미래 식량',
    title: 'Protein from Petals',
    source: '2026년 12월 뉴스: 미국화학회(ACS) 발표, 마리골드 부산물을 식물성 단백질원으로',
    sentences: [
      'As the world\'s population grows, producing enough protein to feed everyone is becoming a serious challenge.',
      'Raising animals for meat requires large amounts of land, water, and energy.',
      'For this reason, scientists are searching for new plant-based sources of protein.',
      'A recent study, reported by the American Chemical Society, points to an unexpected candidate: marigolds.',
      'These bright flowers are grown on a large scale, partly to produce natural yellow colorings.',
      'Once the useful parts are taken, much of the remaining plant material is treated as waste.',
      'Researchers suggest that this leftover material could be turned into protein for food makers.',
      'If the idea works on a large scale, it could offer two benefits at once.',
      'It would reduce agricultural waste, and it would provide a new ingredient without requiring extra farmland.',
      'However, several questions still need answers.',
      'Scientists must confirm that the protein is safe, nutritious, and affordable to produce.',
      'Consumers must also be willing to eat foods made from flowers, which may seem unusual at first.',
      'History suggests that tastes can change, since foods once considered strange in some countries, such as tofu, are now common.',
      'Turning waste into food may become one of the smartest ways to feed the future.'
    ],
    vocab: [['population','인구'],['candidate','후보'],['on a large scale','대규모로'],['agricultural','농업의'],['nutritious','영양가 있는'],['consumer','소비자']],
    quiz: [
      { q: 'What problem does the article begin with?', o: ['Flowers are disappearing.', 'Tofu is too expensive.', 'Producing enough protein for a growing population is hard.', 'Farmers grow too many vegetables.', 'People eat too much protein.'], a: 2 },
      { q: 'Which part of the marigold could become protein?', o: ['the seeds only', 'the yellow coloring', 'the roots only', 'the leftover plant material', 'the flower\'s smell'], a: 3 },
      { q: 'What are the "two benefits" mentioned?', o: ['more meat and more water', 'cheaper flowers and more color', 'faster farming and bigger animals', 'more farmland and more animals', 'less waste and a new ingredient without extra farmland'], a: 4 },
      { q: 'Why does the writer mention tofu?', o: ['to show that people\'s tastes can change', 'to show that tofu contains marigolds', 'to argue that tofu is unhealthy', 'to compare prices', 'to give a recipe'], a: 0 },
      { q: 'Which question still needs to be answered?', o: ['whether marigolds are yellow', 'whether people need protein', 'whether flowers grow on farms', 'whether the protein is safe and affordable', 'whether tofu is popular'], a: 3 }
    ],
    thinking: [
      { tag: 'Analyzing', q: 'Why might turning waste into food be better for the environment than creating new farmland?' },
      { tag: 'Evaluating', q: 'Which of the remaining questions (safety, cost, or acceptance) do you think is the biggest challenge? Explain.' },
      { tag: 'Applying', q: 'What other kinds of food waste in Korea could be turned into something useful? Give an example.' },
      { tag: 'Reflecting', q: 'Would you try a snack made from marigold protein? What would make you more or less willing?' }
    ],
    writing: { type: 'Proposal', ko: '제안하는 글', prompt: 'Propose one way your school could reduce food waste. Explain how it would work. (2–3 sentences)' },
    weekly: { prompt: 'Write an advertisement for a new food made from marigold protein. Persuade readers that it is healthy, delicious, and good for the planet.' } },

  { id: 'w1-mid-5', level: 'mid', day: 5, genre: 'news', topic: 'AI와 수학',
    title: 'When Machines Do Math',
    source: '2026년 12월 뉴스: 과학 저널 Science, 올해의 혁신으로 "AI가 바꾼 수학" 선정',
    sentences: [
      'Every December, the journal Science chooses one Breakthrough of the Year.',
      'For 2026, it selected an unusual winner: the transformation of mathematics by artificial intelligence.',
      'Over the past year, AI systems have produced hundreds of mathematical papers and attacked problems that had puzzled experts for generations.',
      'The most dramatic claim is that an AI-assisted proof has solved the Riemann hypothesis, a famous problem first posed 167 years ago.',
      'If such claims hold up, they would be among the greatest achievements in the history of mathematics.',
      'However, many mathematicians are urging caution.',
      'Some AI-generated proofs are so long and complex that humans find them extremely difficult to check.',
      'In mathematics, a result is not accepted until other experts have verified every step.',
      'Critics also point out that a proof without a clear explanation may not deepen our understanding.',
      'Supporters reply that computers have helped prove theorems before, and that checking tools will continue to improve.',
      'The situation raises a larger question about knowledge itself.',
      'If a machine discovers a truth that no human can fully understand, do we really know it?',
      'Whatever the answer, the role of human mathematicians is clearly changing.',
      'In the future, they may spend less time solving problems and more time deciding which problems matter.'
    ],
    vocab: [['breakthrough','획기적 발전'],['transformation','변화, 변혁'],['proof','증명'],['hypothesis','가설'],['caution','신중함, 주의'],['theorem','정리(수학)']],
    quiz: [
      { q: 'What did Science choose as its 2026 Breakthrough of the Year?', o: ['a new robot teacher', 'a cure for a disease', 'AI\'s transformation of mathematics', 'a trip to Mercury', 'a new calculator'], a: 2 },
      { q: 'Why are many mathematicians cautious?', o: ['AI proofs are often too short.', 'AI cannot write papers.', 'The Riemann hypothesis is easy.', 'Some AI proofs are very hard for humans to check.', 'Computers are too slow.'], a: 3 },
      { q: 'According to the article, when is a math result accepted?', o: ['when a computer prints it', 'when other experts have verified every step', 'when it is popular online', 'when it is 167 years old', 'when an AI agrees'], a: 1 },
      { q: 'In sentence 6, "urging caution" is closest in meaning to ___.', o: ['asking people to hurry', 'celebrating loudly', 'telling people to be careful', 'refusing to speak', 'giving up'], a: 2 },
      { q: 'What does the writer predict about human mathematicians?', o: ['They will disappear.', 'They will only check spelling.', 'They will stop using computers.', 'They may focus more on choosing important problems.', 'They will all become programmers.'], a: 3 }
    ],
    thinking: [
      { tag: 'Analyzing', q: 'Why is checking every step so important in mathematics, more than in many other fields?' },
      { tag: 'Evaluating', q: 'Should a proof that no human fully understands be accepted as true? Explain your view.' },
      { tag: 'Applying', q: 'How do you use AI when you study? Does it help you understand, or just give you answers?' },
      { tag: 'Synthesizing', q: 'How might the role of students and teachers change if AI can solve most math problems?' }
    ],
    writing: { type: 'What if', ko: '만약에 ~라면', prompt: 'What if AI could solve every math problem? Describe one good and one bad result. (2–3 sentences)' },
    weekly: { prompt: 'Should students be allowed to use AI tools for homework? Write an argumentative paragraph with a clear position, two reasons, and a conclusion.' } }
  ]
};

/* 문법 3문제 (지문 문장으로) — 3단계 독해 뒤에 나와요 */
(function () {
  const G = {
 "w1-low-1": [
  {
   "q": "It is even lighter ___ a coin!",
   "o": [
    "then",
    "that",
    "to",
    "than",
    "as"
   ],
   "a": 3,
   "why": "비교급(lighter) 뒤에는 than을 써요."
  },
  {
   "q": "There ___ still new things to find on Earth!",
   "o": [
    "is",
    "are",
    "am",
    "be",
    "was"
   ],
   "a": 1,
   "why": "things는 여러 개(복수)라서 are를 써요."
  },
  {
   "q": "She and her team ___ it for many years.",
   "o": [
    "study",
    "studies",
    "studying",
    "to study",
    "studied"
   ],
   "a": 4,
   "why": "지난 일을 말하니까 과거형 studied를 써요."
  }
 ],
 "w1-low-2": [
  {
   "q": "\"I am ___ than you,\" said the Wind.",
   "o": [
    "strong",
    "strongest",
    "stronger",
    "more strong",
    "most strong"
   ],
   "a": 2,
   "why": "than 앞에는 비교급 stronger를 써요."
  },
  {
   "q": "He was ___ a big, warm coat.",
   "o": [
    "wearing",
    "wear",
    "wears",
    "wore",
    "worn"
   ],
   "a": 0,
   "why": "was + -ing는 '~하고 있었다'(진행)예요."
  },
  {
   "q": "The Sun smiled and shined softly and ___.",
   "o": [
    "warm",
    "warmer",
    "warmest",
    "warmly",
    "warmth"
   ],
   "a": 3,
   "why": "동사(shined)를 꾸미는 말은 -ly 부사예요."
  }
 ],
 "w1-low-3": [
  {
   "q": "Mercury is the planet ___ to the Sun.",
   "o": [
    "close",
    "closest",
    "closer",
    "more close",
    "most close"
   ],
   "a": 1,
   "why": "the + 최상급(closest): 가장 가까운"
  },
  {
   "q": "The trip ___ eight long years!",
   "o": [
    "take",
    "takes",
    "taking",
    "taken",
    "took"
   ],
   "a": 4,
   "why": "이미 끝난 여행이라 과거형 took을 써요."
  },
  {
   "q": "Scientists want to know if there ___ ice in Mercury's dark holes.",
   "o": [
    "are",
    "am",
    "is",
    "be",
    "were"
   ],
   "a": 2,
   "why": "ice는 셀 수 없는 명사라서 is를 써요."
  }
 ],
 "w1-low-4": [
  {
   "q": "Mina put on her boots and ___ outside.",
   "o": [
    "ran",
    "run",
    "runs",
    "running",
    "to run"
   ],
   "a": 0,
   "why": "and로 이어진 두 동작은 같은 과거형(put, ran)으로 써요."
  },
  {
   "q": "She used three black ___ for his coat.",
   "o": [
    "button",
    "buttones",
    "buttonies",
    "buttons",
    "a button"
   ],
   "a": 3,
   "why": "three(셋) 뒤에는 복수형 buttons를 써요."
  },
  {
   "q": "\"Let's ___ a picture of him.\"",
   "o": [
    "takes",
    "take",
    "took",
    "taking",
    "to take"
   ],
   "a": 1,
   "why": "Let's 뒤에는 동사원형을 써요."
  }
 ],
 "w1-low-5": [
  {
   "q": "Marigolds ___ bright orange and yellow flowers.",
   "o": [
    "is",
    "am",
    "be",
    "was",
    "are"
   ],
   "a": 4,
   "why": "Marigolds는 복수라서 are를 써요."
  },
  {
   "q": "Protein helps our bodies ___ big and strong.",
   "o": [
    "grows",
    "grew",
    "grow",
    "growing",
    "grown"
   ],
   "a": 2,
   "why": "help + 사람/것 + 동사원형: ~가 …하도록 돕다"
  },
  {
   "q": "That is a lot ___ waste!",
   "o": [
    "of",
    "in",
    "on",
    "at",
    "for"
   ],
   "a": 0,
   "why": "a lot of + 명사: 많은 ~"
  }
 ],
 "w1-high-1": [
  {
   "q": "It is the first new land mammal found in the United States ___ 1938.",
   "o": [
    "for",
    "during",
    "ago",
    "from",
    "since"
   ],
   "a": 4,
   "why": "since + 시점(1938): ~ 이후로"
  },
  {
   "q": "Shrews look ___ mice, but they are actually closer relatives of moles.",
   "o": [
    "as",
    "alike",
    "like",
    "likes",
    "to"
   ],
   "a": 2,
   "why": "look like + 명사: ~처럼 보이다"
  },
  {
   "q": "She noticed that one shrew had a much ___ skull than the others.",
   "o": [
    "smaller",
    "small",
    "smallest",
    "more small",
    "most small"
   ],
   "a": 0,
   "why": "much는 비교급을 강조해요: much smaller than"
  }
 ],
 "w1-high-2": [
  {
   "q": "She went to a shop and sold her hair ___ twenty dollars.",
   "o": [
    "with",
    "by",
    "to",
    "for",
    "at"
   ],
   "a": 3,
   "why": "sell A for + 가격: A를 ~에 팔다"
  },
  {
   "q": "Jim had sold his watch ___ them.",
   "o": [
    "buy",
    "to buy",
    "buys",
    "bought",
    "buying"
   ],
   "a": 1,
   "why": "to + 동사원형: ~하기 위해(목적)"
  },
  {
   "q": "Their gifts showed ___ much they loved each other.",
   "o": [
    "what",
    "which",
    "who",
    "why",
    "how"
   ],
   "a": 4,
   "why": "how much + 주어 + 동사: 얼마나 많이 ~하는지"
  }
 ],
 "w1-high-3": [
  {
   "q": "Kids who ___ 13 or 14 can use social media only through an account linked to a parent.",
   "o": [
    "is",
    "am",
    "are",
    "be",
    "was"
   ],
   "a": 2,
   "why": "who 앞의 Kids가 복수라서 are를 써요."
  },
  {
   "q": "Social media companies will have ___ how old their users are.",
   "o": [
    "to check",
    "check",
    "checks",
    "checked",
    "checking"
   ],
   "a": 0,
   "why": "have to + 동사원형: ~해야 한다"
  },
  {
   "q": "They believe that teaching kids to use it wisely ___ better than a ban.",
   "o": [
    "are",
    "be",
    "were",
    "is",
    "am"
   ],
   "a": 3,
   "why": "동명사 주어(teaching ~)는 단수 취급해서 is를 써요."
  }
 ],
 "w1-high-4": [
  {
   "q": "Mercury is the smallest planet and the closest one ___ the Sun.",
   "o": [
    "from",
    "to",
    "at",
    "with",
    "of"
   ],
   "a": 1,
   "why": "close to ~: ~에 가까운"
  },
  {
   "q": "The Sun's strong pull makes spacecraft ___ faster and faster.",
   "o": [
    "goes",
    "went",
    "to go",
    "going",
    "go"
   ],
   "a": 4,
   "why": "make + 목적어 + 동사원형: ~가 …하게 만들다"
  },
  {
   "q": "The Japanese orbiter, ___ Mio, will study Mercury's magnetic field.",
   "o": [
    "call",
    "calls",
    "called",
    "calling",
    "to call"
   ],
   "a": 2,
   "why": "과거분사 called: '~라고 불리는'"
  }
 ],
 "w1-high-5": [
  {
   "q": "\"I wish I ___ tall like the others,\" it sighed.",
   "o": [
    "were",
    "am",
    "are",
    "be",
    "been"
   ],
   "a": 0,
   "why": "I wish + 과거형(were): 지금 사실과 반대되는 바람"
  },
  {
   "q": "It was never happy with ___ it was.",
   "o": [
    "what",
    "which",
    "who",
    "where",
    "when"
   ],
   "a": 3,
   "why": "where + 주어 + 동사: ~가 있는 곳"
  },
  {
   "q": "The children danced around it, and it felt ___.",
   "o": [
    "proudly",
    "proud",
    "pride",
    "prouder",
    "prides"
   ],
   "a": 1,
   "why": "feel + 형용사: ~하게 느끼다"
  }
 ],
 "w1-mid-1": [
  {
   "q": "Only after years of comparison and analysis ___ the team confirm that it was a separate species.",
   "o": [
    "does",
    "had",
    "was",
    "did",
    "do"
   ],
   "a": 3,
   "why": "Only + 부사구가 문장 앞에 오면 도치(did + 주어 + 동사원형). 과거 이야기라 did."
  },
  {
   "q": "다음 중 어법상 틀린 문장은?",
   "o": [
    "It is the first new land mammal described in the United States.",
    "Species that lives in narrow mountain habitats can be vulnerable.",
    "The animal is remarkably small, measuring about three inches long.",
    "It was assumed to belong to one of the eleven known species.",
    "McCain is planning more field surveys."
   ],
   "a": 1,
   "why": "관계대명사 that의 선행사 Species(복수) → lives가 아니라 live."
  },
  {
   "q": "The discovery is a reminder that nature ___ fully catalogued.",
   "o": [
    "has not",
    "did not be",
    "is not being",
    "have not been",
    "has not been"
   ],
   "a": 4,
   "why": "현재완료 수동태(has been p.p.). 주어 nature는 단수라 has."
  }
 ],
 "w1-mid-2": [
  {
   "q": "Supporters argue that social media is designed to keep users scrolling, ___ can harm sleep, attention, and mental health.",
   "o": [
    "that",
    "what",
    "which",
    "it",
    "who"
   ],
   "a": 2,
   "why": "콤마 뒤 계속적 용법에는 that을 쓸 수 없어요. 앞 내용 전체를 받는 which."
  },
  {
   "q": "Platforms will be required ___ users' ages.",
   "o": [
    "to verify",
    "verify",
    "verifying",
    "verified",
    "to verifying"
   ],
   "a": 0,
   "why": "be required to + 동사원형: ~하도록 요구받다"
  },
  {
   "q": "다음 중 어법상 틀린 문장은?",
   "o": [
    "Teens aged 13 and 14 may use platforms only through accounts linked to a parent.",
    "Age verification may require users to share personal information.",
    "Determined teens may also find ways around the rules.",
    "Some experts argue that teaching digital literacy would be more effective than ban access.",
    "The results of these laws will be closely watched."
   ],
   "a": 3,
   "why": "비교 대상은 같은 형태로(병렬): teaching ~ than banning access."
  }
 ],
 "w1-mid-3": [
  {
   "q": "A spacecraft ___ toward the Sun is pulled faster and faster by the Sun's gravity.",
   "o": [
    "travel",
    "traveling",
    "travels",
    "traveled",
    "to traveling"
   ],
   "a": 1,
   "why": "현재분사(traveling)가 앞 명사를 능동으로 꾸며요: 태양 쪽으로 가는 우주선"
  },
  {
   "q": "To enter orbit, it must lose a huge amount of speed rather than ___ it.",
   "o": [
    "gains",
    "gained",
    "gaining",
    "to gaining",
    "gain"
   ],
   "a": 4,
   "why": "must lose ~ rather than (must) gain: 조동사 뒤 동사원형끼리 병렬"
  },
  {
   "q": "Scientists hope to answer questions, such as why such a small planet ___ a magnetic field.",
   "o": [
    "have",
    "having",
    "has",
    "to have",
    "had had"
   ],
   "a": 2,
   "why": "간접의문문은 why + 주어 + 동사. 주어 planet이 단수라 has."
  }
 ],
 "w1-mid-4": [
  {
   "q": "Raising animals for meat ___ large amounts of land, water, and energy.",
   "o": [
    "requires",
    "require",
    "requiring",
    "to require",
    "are requiring"
   ],
   "a": 0,
   "why": "동명사 주어(Raising ~)는 단수 → requires"
  },
  {
   "q": "Once the useful parts ___, much of the remaining plant material is treated as waste.",
   "o": [
    "take",
    "took",
    "are taking",
    "are taken",
    "have taken"
   ],
   "a": 3,
   "why": "부분들이 '떼어지는' 것이라 수동태(are taken)"
  },
  {
   "q": "Consumers must also be willing ___ foods made from flowers.",
   "o": [
    "eat",
    "to eat",
    "eating",
    "ate",
    "eaten"
   ],
   "a": 1,
   "why": "be willing to + 동사원형: 기꺼이 ~하다"
  }
 ],
 "w1-mid-5": [
  {
   "q": "Some AI-generated proofs are so long and complex ___ humans find them extremely difficult to check.",
   "o": [
    "which",
    "as",
    "what",
    "than",
    "that"
   ],
   "a": 4,
   "why": "so + 형용사 + that: 너무 ~해서 …하다"
  },
  {
   "q": "In mathematics, a result is not accepted ___ other experts have verified every step.",
   "o": [
    "since",
    "while",
    "until",
    "during",
    "because"
   ],
   "a": 2,
   "why": "not A until B: B하고 나서야 비로소 A하다"
  },
  {
   "q": "If a machine discovers a truth ___ no human can fully understand, do we really know it?",
   "o": [
    "that",
    "what",
    "who",
    "where",
    "whose"
   ],
   "a": 0,
   "why": "선행사 a truth를 받는 목적격 관계대명사 that (what은 선행사가 없을 때)"
  }
 ]
};
  window.SHADOW_WEEK.articles.forEach(a => { a.grammar = G[a.id] || []; });
})();

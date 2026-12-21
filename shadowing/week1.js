/* EJ English · 쉐도잉 — 1주차 (2026-12-21 ~ 12-25)
   레벨: low = 초등 저학년, high = 초등 고학년, mid = 중등
   초등: 뉴스 3 + 문학 2 / 중등: 비문학(뉴스) 5
   뉴스 기사는 실제 최근 뉴스를 바탕으로 새로 쓴 글이고, 문학은 저작권이 끝난 작품(이솝, 오 헨리, 안데르센)을 쉽게 다시 쓴 글이에요.
   quiz.a = 정답 번호 (0부터 시작)
   thinking.hint / writing.starters = 초등만 화면에 보여요 (중등 데이터에는 넣지 않음) */
window.SHADOW_WEEK = {
  id: 'w1',
  title: '1주차',
  start: '2026-12-21',
  articles: [

  /* ===================== 초등 저학년 ===================== */
  { id: 'w1-low-1', level: 'low', day: 1, genre: 'news', topic: '새로운 동물 발견',
    title: 'A Tiny New Animal',
    source: '2026년 12월 뉴스: 미국 콜로라도에서 88년 만에 새로운 육지 포유류 발견',
    sentences: [
      'Scientists found a new animal in Colorado.',
      'It is a tiny shrew.',
      'A shrew looks a little like a mouse.',
      'It has a long nose and small eyes.',
      'This shrew is about as long as your finger.',
      'It is lighter than a coin!',
      'It lives high up in the mountains.',
      'Its name comes from a word that means "tiny."',
      'It is the first new land mammal found in America in 88 years.',
      'There are still new things to find on Earth!'
    ],
    vocab: [['scientist','과학자'],['tiny','아주 작은'],['shrew','뒤쥐'],['mountain','산'],['mammal','포유류']],
    quiz: [
      { q: 'What did scientists find?', ko: '과학자들은 무엇을 찾았나요?', o: ['a new kind of fish','a tiny new shrew','a big brown bear','a new flower'], a: 1 },
      { q: 'What does a shrew look like?', ko: '뒤쥐는 무엇처럼 생겼나요?', o: ['a little like a mouse','a little like a bird','a little like a cat','a little like a frog'], a: 0 },
      { q: 'Where does the shrew live?', ko: '뒤쥐는 어디에 사나요?', o: ['in the sea','in a big city','high up in the mountains','in a hot desert'], a: 2 },
      { q: 'What does its name mean?', ko: '이름은 무슨 뜻인가요?', o: ['fast','brown','happy','tiny'], a: 3 },
      { q: '"It is lighter than a coin." This means the shrew is ___.', ko: '"동전보다 가볍다"는 뒤쥐가 어떻다는 뜻일까요?', o: ['very heavy','very light','very loud','very old'], a: 1 }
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
      'The North Wind and the Sun had an argument.',
      '"I am stronger than you," said the Wind.',
      '"Let\'s find out," said the Sun.',
      'They saw a man walking in a warm coat.',
      '"Whoever can take off his coat wins," said the Sun.',
      'The Wind blew and blew.',
      'But the man held his coat tighter.',
      'Then the Sun smiled and shined warmly.',
      'The man got hot and took off his coat.',
      'Being kind can be stronger than being rough.'
    ],
    vocab: [['argument','말다툼'],['stronger','더 강한'],['blow (blew)','(바람이) 불다'],['tighter','더 꽉'],['warmly','따뜻하게']],
    quiz: [
      { q: 'What did the Wind and the Sun argue about?', ko: '바람과 해님은 무엇 때문에 다투었나요?', o: ['who was bigger','who was stronger','who was older','who was faster'], a: 1 },
      { q: 'What was the man wearing?', ko: '남자는 무엇을 입고 있었나요?', o: ['a warm coat','a red hat','a raincoat','a T-shirt'], a: 0 },
      { q: 'What did the man do when the Wind blew?', ko: '바람이 불자 남자는 어떻게 했나요?', o: ['He ran home.','He took off his coat.','He held his coat tighter.','He fell asleep.'], a: 2 },
      { q: 'Who won?', ko: '누가 이겼나요?', o: ['the Wind','the man','nobody','the Sun'], a: 3 },
      { q: 'What is the lesson of the story?', ko: '이 이야기의 교훈은 무엇인가요?', o: ['Being kind can be strong.','Wind is always strong.','Coats are bad.','Never go outside.'], a: 0 }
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
      'It is small and very hot in the day.',
      'A spaceship flew to Mercury for eight years.',
      'Its name is BepiColombo.',
      'In November, it finally got there!',
      'BepiColombo is really two spaceships in one.',
      'One is from Europe, and one is from Japan.',
      'Now the two will split and fly on their own paths.',
      'They will take pictures and study the planet.',
      'Scientists want to learn new things about Mercury.'
    ],
    vocab: [['planet','행성'],['closest','가장 가까운'],['spaceship','우주선'],['finally','마침내'],['split','나누어지다']],
    quiz: [
      { q: 'Which planet is closest to the Sun?', ko: '태양에 가장 가까운 행성은?', o: ['Earth','Mars','Mercury','Jupiter'], a: 2 },
      { q: 'How long did the spaceship fly?', ko: '우주선은 얼마나 오래 날아갔나요?', o: ['eight years','eight days','eight months','eight hours'], a: 0 },
      { q: 'When did it get to Mercury?', ko: '언제 수성에 도착했나요?', o: ['in May','in July','in September','in November'], a: 3 },
      { q: 'Where are the two spaceships from?', ko: '두 우주선은 어디에서 왔나요?', o: ['America and China','Europe and Japan','Korea and Japan','Europe and Africa'], a: 1 },
      { q: 'What will the spaceships do?', ko: '우주선들은 무엇을 할까요?', o: ['bring people to Mercury','play music','take pictures and study','land on the Sun'], a: 2 }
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
      'It snowed all night.',
      'In the morning, Mina ran outside and made a snowman.',
      'She gave him a carrot nose and a red hat.',
      '"I will call you Mr. Button," she said.',
      'The next day, the sun came out.',
      'Mr. Button began to melt.',
      'Mina felt very sad.',
      'Her grandma said, "Let\'s take a picture of him."',
      'Now Mina can see Mr. Button every day.',
      'We can keep happy days in our hearts.'
    ],
    vocab: [['snowman','눈사람'],['carrot','당근'],['melt','녹다'],['picture','사진'],['heart','마음, 심장']],
    quiz: [
      { q: 'What did Mina make?', ko: '미나는 무엇을 만들었나요?', o: ['a sandcastle','a snowman','a cake','a kite'], a: 1 },
      { q: 'What was the snowman\'s nose?', ko: '눈사람의 코는 무엇이었나요?', o: ['a button','a stone','a carrot','an apple'], a: 2 },
      { q: 'Why did Mr. Button begin to melt?', ko: 'Mr. Button은 왜 녹기 시작했나요?', o: ['The sun came out.','It rained.','A dog ate him.','Mina hugged him.'], a: 0 },
      { q: 'Who helped Mina?', ko: '누가 미나를 도와주었나요?', o: ['her teacher','her friend','her dad','her grandma'], a: 3 },
      { q: 'How can Mina see Mr. Button now?', ko: '이제 미나는 어떻게 Mr. Button을 볼 수 있나요?', o: ['in a picture','in the fridge','on TV','in the park'], a: 0 }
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
      'Many farms grow lots of them.',
      'People use marigolds to make pretty yellow colors.',
      'But many parts of the flowers get thrown away.',
      'Now scientists found something surprising.',
      'The leftover parts have protein!',
      'Protein helps our bodies grow strong.',
      'Someday, marigolds could be part of our food.',
      'That means less waste and more food for people.',
      'Who knew flowers could be so useful?'
    ],
    vocab: [['flower','꽃'],['thrown away','버려진'],['leftover','남은'],['protein','단백질'],['waste','쓰레기, 낭비']],
    quiz: [
      { q: 'What color are marigolds?', ko: '마리골드는 무슨 색인가요?', o: ['blue and purple','orange and yellow','black and white','pink and green'], a: 1 },
      { q: 'What do people make with marigolds?', ko: '사람들은 마리골드로 무엇을 만드나요?', o: ['yellow colors','paper','toys','shoes'], a: 0 },
      { q: 'What did scientists find in the leftover parts?', ko: '과학자들은 남은 부분에서 무엇을 찾았나요?', o: ['gold','water','sugar','protein'], a: 3 },
      { q: 'What does protein do?', ko: '단백질은 무슨 일을 하나요?', o: ['makes us sleepy','makes us sad','helps our bodies grow strong','makes our hair blue'], a: 2 },
      { q: 'Why is this good news?', ko: '이 소식이 좋은 이유는?', o: ['less waste and more food','more flowers to throw away','fewer farms','no more vegetables'], a: 0 }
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
      { q: 'What is the main idea of the article?', o: ['Shrews are dangerous animals.','A new kind of shrew was found in Colorado.','Moles and mice are the same animal.','Colorado has too many shrews.'], a: 1 },
      { q: 'What made Christy McCain think the shrew was different?', o: ['its long tail','its loud voice','its much smaller skull','its bright color'], a: 2 },
      { q: 'Why did the scientists choose a Ute word for the name?', o: ['to honor the Ute people','because it was short','because it was funny','because the shrew is Ute'], a: 0 },
      { q: 'The word "honor" in the article is closest in meaning to ___.', o: ['forget','show respect for','laugh at','hide'], a: 1 },
      { q: 'What will McCain do next?', o: ['keep the shrew as a pet','stop studying shrews','move to another country','search more to learn how many there are'], a: 3 }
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
      { q: 'Why did Della sell her hair?', o: ['She wanted short hair.','She needed money for Jim\'s gift.','Jim asked her to.','Her hair was too heavy.'], a: 1 },
      { q: 'What did Della buy for Jim?', o: ['a chain for his watch','a new watch','a hat','combs'], a: 0 },
      { q: 'What did Jim buy for Della?', o: ['a necklace','a dress','a watch','combs for her hair'], a: 3 },
      { q: 'Why did Jim "stare" at Della?', o: ['He was angry about dinner.','He did not know her.','He was surprised by her short hair.','He wanted to sleep.'], a: 2 },
      { q: 'What is the message of the story?', o: ['Money is the best gift.','Love is about giving, not about things.','Never cut your hair.','Watches are important.'], a: 1 }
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
      { q: 'What is the article mainly about?', o: ['how to make a social media account','new rules about kids and social media','a famous Italian singer','how to sleep better'], a: 1 },
      { q: 'Under Italy\'s law, who cannot have their own account?', o: ['children under 13','teens over 15','parents','teachers'], a: 0 },
      { q: 'What must social media companies do?', o: ['give free phones','close every account','check users\' ages','pay children'], a: 2 },
      { q: 'Which country banned accounts for children under 16?', o: ['Italy','France','the United Kingdom','Australia'], a: 3 },
      { q: 'Why do some people NOT like a ban?', o: ['They think teaching kids to use it wisely is better.','They think phones are too expensive.','They think kids should sleep less.','They think social media is boring.'], a: 0 }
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
      { q: 'What is the main idea of the article?', o: ['A spacecraft reached Mercury after a long trip.','Mercury is bigger than Earth.','Japan built a new airport.','People will live on Mercury.'], a: 0 },
      { q: 'Why is Mercury hard to reach?', o: ['It is too cold.','It moves backward.','The Sun\'s pull makes spacecraft go too fast.','It has no surface.'], a: 2 },
      { q: 'Why did BepiColombo fly past other planets?', o: ['to take selfies','to pick up fuel','to visit astronauts','to slow down'], a: 3 },
      { q: 'What will Mio study?', o: ['Mercury\'s magnetic field','the Moon','Earth\'s oceans','the Sun\'s color'], a: 0 },
      { q: 'The word "reach" is closest in meaning to ___.', o: ['leave','get to','break','paint'], a: 1 }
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
      { q: 'What did the little fir tree want at the beginning?', o: ['to be small forever','to be tall like the others','to live in the sea','to become a bird'], a: 1 },
      { q: 'What did the tree NOT enjoy in the forest?', o: ['the warm sun and the birds','the candles','the children','the attic'], a: 0 },
      { q: 'Where was the tree taken in winter?', o: ['to a school','to a river','to a house','to a farm'], a: 2 },
      { q: 'Where was the tree the next morning?', o: ['back in the forest','on the roof','in a garden','in a dark attic'], a: 3 },
      { q: 'What did the tree learn?', o: ['It was happy before, but did not know it.','Attics are fun.','Trees should be tall.','Stars are heavy.'], a: 0 }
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
      { q: 'What is the main purpose of the article?', o: ['to explain how to catch shrews','to report a new species and explain why it matters','to argue that mountains are dangerous','to compare mice and moles'], a: 1 },
      { q: 'What first suggested the specimen might be different?', o: ['its unusual color','its loud call','its much smaller skull','its long tail'], a: 2 },
      { q: 'Why did the researchers choose a Ute word for the name?', o: ['to recognize the Ute people\'s care for the land','because Ute words are short','because the shrew was found by the Ute','because it was required by law'], a: 0 },
      { q: 'In sentence 12, "vulnerable" is closest in meaning to ___.', o: ['powerful','easily harmed','well hidden','very common'], a: 1 },
      { q: 'Which can be inferred from the article?', o: ['The shrew is common across the U.S.','Scientists already know how many shrews exist.','Discovering a species can take many years.','The shrew lives near the ocean.'], a: 2 }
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
      { q: 'What is the article mainly about?', o: ['how to design a social media app','the debate over age limits for social media','why Australia is a popular country','how teens borrow accounts'], a: 1 },
      { q: 'According to Italy\'s law, what can a 14-year-old do?', o: ['open an independent account','use an account linked to a parent','use no social media at all','work for a platform'], a: 1 },
      { q: 'Which is a concern raised by critics?', o: ['Age checks could create privacy risks.','Teens sleep too much.','Platforms are too cheap.','Parents dislike phones.'], a: 0 },
      { q: 'In sentence 2, "bars" is closest in meaning to ___.', o: ['serves drinks','allows','prevents','reports'], a: 2 },
      { q: 'What does the writer suggest in the final two sentences?', o: ['All bans will fail.','The effects of these laws are still unknown and important.','Italy\'s law is perfect.','Social media will disappear.'], a: 1 }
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
      { q: 'Why is Mercury difficult to reach?', o: ['It is too far from the Sun.','Spacecraft speed up as they approach the Sun.','It has a thick atmosphere.','It moves too slowly.'], a: 1 },
      { q: 'How did BepiColombo slow down?', o: ['by using planets\' gravity during flybys','by opening a parachute','by turning off its engines','by landing on Venus'], a: 0 },
      { q: 'What problem happened during orbit insertion?', o: ['A solar panel broke off.','The spacecraft lost contact for a year.','A software glitch caused an unexpected issue.','Mio crashed into Mercury.'], a: 2 },
      { q: 'In sentence 7, "glitch" is closest in meaning to ___.', o: ['a major success','a small fault','a new planet','a fast engine'], a: 1 },
      { q: 'What does the final sentence most likely mean?', o: ['Spacecraft should always fly straight.','Mercury is very close to Earth.','The quickest route is not always the best solution.','Short trips are cheaper.'], a: 2 }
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
      { q: 'What problem does the article begin with?', o: ['Flowers are disappearing.','Producing enough protein for a growing population is hard.','Tofu is too expensive.','Farmers grow too many vegetables.'], a: 1 },
      { q: 'Which part of the marigold could become protein?', o: ['the leftover plant material','the seeds only','the yellow coloring','the roots only'], a: 0 },
      { q: 'What are the "two benefits" mentioned?', o: ['more meat and more water','cheaper flowers and more color','less waste and a new ingredient without extra farmland','faster farming and bigger animals'], a: 2 },
      { q: 'Why does the writer mention tofu?', o: ['to show that tofu contains marigolds','to show that people\'s tastes can change','to argue that tofu is unhealthy','to compare prices'], a: 1 },
      { q: 'Which question still needs to be answered?', o: ['whether marigolds are yellow','whether the protein is safe and affordable','whether people need protein','whether flowers grow on farms'], a: 1 }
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
      { q: 'What did Science choose as its 2026 Breakthrough of the Year?', o: ['a new robot teacher','AI\'s transformation of mathematics','a cure for a disease','a trip to Mercury'], a: 1 },
      { q: 'Why are many mathematicians cautious?', o: ['AI proofs are often too short.','Some AI proofs are very hard for humans to check.','AI cannot write papers.','The Riemann hypothesis is easy.'], a: 1 },
      { q: 'According to the article, when is a math result accepted?', o: ['when a computer prints it','when it is popular online','when other experts have verified every step','when it is 167 years old'], a: 2 },
      { q: 'In sentence 6, "urging caution" is closest in meaning to ___.', o: ['telling people to be careful','asking people to hurry','celebrating loudly','refusing to speak'], a: 0 },
      { q: 'What does the writer predict about human mathematicians?', o: ['They will disappear.','They will only check spelling.','They may focus more on choosing important problems.','They will stop using computers.'], a: 2 }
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

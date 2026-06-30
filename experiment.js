// ============================================================
// 日本語読解実験 - 群0用（T1_A → T2_B → T3_C → T4_D）
// ============================================================

const jsPsych = initJsPsych({
  on_finish: function() {
    const csv = jsPsych.data.get().csv();
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data_' + Date.now() + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
});

const assignments = ['T1_A','T2_B','T3_C','T4_D'];
jsPsych.data.addProperties({ group: 0, order: assignments.join(',') });

function P(t) { return '<p>' + t + '</p>'; }

// ----- T1: ペット避難 -----
const T1_A = [
  P('大地震などの災害が起きたとき、ペットを飼っている人はどこへ避難すればよいのだろうか。過去の災害では、ペットがいるために危険な自宅にとどまり命を失った人や、周囲に迷惑をかけまいと車の中で避難生活を送って健康を損なう人が出た。ペットとの避難が難しいのは、避難所の受け入れの仕組みと、飼い主自身の備えの両方に問題があるからだ。'),
  P('避難所には動物が苦手な人やアレルギーのある人も多く、鳴き声や臭いなどが原因でトラブルが起きやすい。加えて、日頃から基本的なしつけやワクチン接種などの健康管理をしていないと、避難所への受け入れ自体が難しくなる。'),
  P('こうした中、一部の地域ではペット専用の避難施設を設ける動きが出てきた。飼い主は近くの一般避難所に身を寄せ、ペットは専用施設で飼い主自身が世話をする。この方式では、飼い主が責任を持って世話をすることが前提で、運営者はその支援に回る。また、飼い主同士が助け合う関係をふだんから築いておくことも重要だ。'),
  P('では、飼い主は日頃から何を準備すべきか。食料や水、常備薬、トイレ用品などは最低5日分を用意する。ケージに慣らしておくことや、所有者を明らかにする迷子対策も欠かせない。さらに、家族や友人宅など避難先の候補を事前にいくつか確保しておくことが望ましい。'),
  P('災害はいつ起きるかわからない。飼い主の日頃の備えが、ペットの命を守ることにそのままつながる。')
].join('');

const T1_B = [
  P('大<ruby>地<rt>じ</rt></ruby><ruby>震<rt>しん</rt></ruby>などの<ruby>災<rt>さい</rt></ruby><ruby>害<rt>がい</rt></ruby>が<ruby>起<rt>お</rt></ruby>きたとき、ペットを<ruby>飼<rt>か</rt></ruby>っている<ruby>人<rt>ひと</rt></ruby>はどこへ<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>すればよいのだろうか。<ruby>過<rt>か</rt></ruby><ruby>去<rt>こ</rt></ruby>の<ruby>災<rt>さい</rt></ruby><ruby>害<rt>がい</rt></ruby>では、ペットがいるために<ruby>危<rt>き</rt></ruby><ruby>険<rt>けん</rt></ruby>な<ruby>自<rt>じ</rt></ruby><ruby>宅<rt>たく</rt></ruby>にとどまり<ruby>命<rt>いのち</rt></ruby>を<ruby>失<rt>うしな</rt></ruby>った<ruby>人<rt>ひと</rt></ruby>や、<ruby>周<rt>しゅう</rt></ruby><ruby>囲<rt>い</rt></ruby>に<ruby>迷<rt>めい</rt></ruby><ruby>惑<rt>わく</rt></ruby>をかけまいと<ruby>車<rt>くるま</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>生<rt>せい</rt></ruby><ruby>活<rt>かつ</rt></ruby>を<ruby>送<rt>おく</rt></ruby>って<ruby>健<rt>けん</rt></ruby><ruby>康<rt>こう</rt></ruby>を<ruby>損<rt>そこ</rt></ruby>なう<ruby>人<rt>ひと</rt></ruby>が<ruby>出<rt>で</rt></ruby>た。ペットとの<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しいのは、<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>所<rt>じょ</rt></ruby>の<ruby>受<rt>う</rt></ruby>け<ruby>入<rt>い</rt></ruby>れの<ruby>仕<rt>し</rt></ruby><ruby>組<rt>く</rt></ruby>みと、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby><ruby>自<rt>じ</rt></ruby><ruby>身<rt>しん</rt></ruby>の<ruby>備<rt>そな</rt></ruby>えの<ruby>両<rt>りょう</rt></ruby><ruby>方<rt>ほう</rt></ruby>に<ruby>問<rt>もん</rt></ruby><ruby>題<rt>だい</rt></ruby>があるからだ。'),
  P('<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>所<rt>じょ</rt></ruby>には<ruby>動<rt>どう</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>が<ruby>苦<rt>にが</rt></ruby><ruby>手<rt>て</rt></ruby>な<ruby>人<rt>ひと</rt></ruby>やアレルギーのある<ruby>人<rt>ひと</rt></ruby>も<ruby>多<rt>おお</rt></ruby>く、<ruby>鳴<rt>な</rt></ruby>き<ruby>声<rt>ごえ</rt></ruby>や<ruby>臭<rt>にお</rt></ruby>いなどが<ruby>原<rt>げん</rt></ruby><ruby>因<rt>いん</rt></ruby>でトラブルが<ruby>起<rt>お</rt></ruby>きやすい。<ruby>加<rt>くわ</rt></ruby>えて、<ruby>日<rt>ひ</rt></ruby><ruby>頃<rt>ごろ</rt></ruby>から<ruby>基<rt>き</rt></ruby><ruby>本<rt>ほん</rt></ruby><ruby>的<rt>てき</rt></ruby>なしつけやワクチン<ruby>接<rt>せっ</rt></ruby><ruby>種<rt>しゅ</rt></ruby>などの<ruby>健<rt>けん</rt></ruby><ruby>康<rt>こう</rt></ruby><ruby>管<rt>かん</rt></ruby><ruby>理<rt>り</rt></ruby>をしていないと、<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>所<rt>じょ</rt></ruby>への<ruby>受<rt>う</rt></ruby>け<ruby>入<rt>い</rt></ruby>れ<ruby>自<rt>じ</rt></ruby><ruby>体<rt>たい</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しくなる。'),
  P('こうした<ruby>中<rt>なか</rt></ruby>、<ruby>一<rt>いち</rt></ruby><ruby>部<rt>ぶ</rt></ruby>の<ruby>地<rt>ち</rt></ruby><ruby>域<rt>いき</rt></ruby>ではペット<ruby>専<rt>せん</rt></ruby><ruby>用<rt>よう</rt></ruby>の<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>施<rt>し</rt></ruby><ruby>設<rt>せつ</rt></ruby>を<ruby>設<rt>もう</rt></ruby>ける<ruby>動<rt>うご</rt></ruby>きが<ruby>出<rt>で</rt></ruby>てきた。<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>は<ruby>近<rt>ちか</rt></ruby>くの<ruby>一<rt>いっ</rt></ruby><ruby>般<rt>ぱん</rt></ruby><ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>所<rt>じょ</rt></ruby>に<ruby>身<rt>み</rt></ruby>を<ruby>寄<rt>よ</rt></ruby>せ、ペットは<ruby>専<rt>せん</rt></ruby><ruby>用<rt>よう</rt></ruby><ruby>施<rt>し</rt></ruby><ruby>設<rt>せつ</rt></ruby>で<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby><ruby>自<rt>じ</rt></ruby><ruby>身<rt>しん</rt></ruby>が<ruby>世<rt>せ</rt></ruby><ruby>話<rt>わ</rt></ruby>をする。この<ruby>方<rt>ほう</rt></ruby><ruby>式<rt>しき</rt></ruby>では、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>が<ruby>責<rt>せき</rt></ruby><ruby>任<rt>にん</rt></ruby>を<ruby>持<rt>も</rt></ruby>って<ruby>世<rt>せ</rt></ruby><ruby>話<rt>わ</rt></ruby>をすることが<ruby>前<rt>ぜん</rt></ruby><ruby>提<rt>てい</rt></ruby>で、<ruby>運<rt>うん</rt></ruby><ruby>営<rt>えい</rt></ruby><ruby>者<rt>しゃ</rt></ruby>はその<ruby>支<rt>し</rt></ruby><ruby>援<rt>えん</rt></ruby>に<ruby>回<rt>まわ</rt></ruby>る。また、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby><ruby>同<rt>どう</rt></ruby><ruby>士<rt>し</rt></ruby>が<ruby>助<rt>たす</rt></ruby>け<ruby>合<rt>あ</rt></ruby>う<ruby>関<rt>かん</rt></ruby><ruby>係<rt>けい</rt></ruby>をふだんから<ruby>築<rt>きず</rt></ruby>いておくことも<ruby>重<rt>じゅう</rt></ruby><ruby>要<rt>よう</rt></ruby>だ。'),
  P('では、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>は<ruby>日<rt>ひ</rt></ruby><ruby>頃<rt>ごろ</rt></ruby>から<ruby>何<rt>なに</rt></ruby>を<ruby>準<rt>じゅん</rt></ruby><ruby>備<rt>び</rt></ruby>すべきか。<ruby>食<rt>しょく</rt></ruby><ruby>料<rt>りょう</rt></ruby>や<ruby>水<rt>みず</rt></ruby>、<ruby>常<rt>じょう</rt></ruby><ruby>備<rt>び</rt></ruby><ruby>薬<rt>やく</rt></ruby>、トイレ<ruby>用<rt>よう</rt></ruby><ruby>品<rt>ひん</rt></ruby>などは<ruby>最<rt>さい</rt></ruby><ruby>低<rt>てい</rt></ruby>5<ruby>日<rt>にち</rt></ruby><ruby>分<rt>ぶん</rt></ruby>を<ruby>用<rt>よう</rt></ruby><ruby>意<rt>い</rt></ruby>する。ケージに<ruby>慣<rt>な</rt></ruby>らしておくことや、<ruby>所<rt>しょ</rt></ruby><ruby>有<rt>ゆう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>を<ruby>明<rt>あき</rt></ruby>らかにする<ruby>迷<rt>まい</rt></ruby><ruby>子<rt>ご</rt></ruby><ruby>対<rt>たい</rt></ruby><ruby>策<rt>さく</rt></ruby>も<ruby>欠<rt>か</rt></ruby>かせない。さらに、<ruby>家<rt>か</rt></ruby><ruby>族<rt>ぞく</rt></ruby>や<ruby>友<rt>ゆう</rt></ruby><ruby>人<rt>じん</rt></ruby><ruby>宅<rt>たく</rt></ruby>など<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>先<rt>さき</rt></ruby>の<ruby>候<rt>こう</rt></ruby><ruby>補<rt>ほ</rt></ruby>を<ruby>事<rt>じ</rt></ruby><ruby>前<rt>ぜん</rt></ruby>にいくつか<ruby>確<rt>かく</rt></ruby><ruby>保<rt>ほ</rt></ruby>しておくことが<ruby>望<rt>のぞ</rt></ruby>ましい。'),
  P('<ruby>災<rt>さい</rt></ruby><ruby>害<rt>がい</rt></ruby>はいつ<ruby>起<rt>お</rt></ruby>きるかわからない。<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>の<ruby>日<rt>ひ</rt></ruby><ruby>頃<rt>ごろ</rt></ruby>の<ruby>備<rt>そな</rt></ruby>えが、ペットの<ruby>命<rt>いのち</rt></ruby>を<ruby>守<rt>まも</rt></ruby>ることにそのままつながる。')
].join('');

const T1_C = [
  P('大<ruby>地<rt>じ</rt></ruby><ruby>震<rt>しん</rt></ruby>などの<ruby>災<rt>さい</rt></ruby><ruby>害<rt>がい</rt></ruby>が<ruby>起<rt>お</rt></ruby>きたとき、ペットを<ruby>飼<rt>か</rt></ruby>っている人はどこへ<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>すればよいのだろうか。過去の<ruby>災<rt>さい</rt></ruby><ruby>害<rt>がい</rt></ruby>では、ペットがいるために危険な自宅にとどまり<ruby>命<rt>いのち</rt></ruby>を失った人や、<ruby>周<rt>しゅう</rt></ruby><ruby>囲<rt>い</rt></ruby>に<ruby>迷<rt>めい</rt></ruby><ruby>惑<rt>わく</rt></ruby>をかけまいと車の中で<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>生活を送って<ruby>健<rt>けん</rt></ruby><ruby>康<rt>こう</rt></ruby>を<ruby>損<rt>そこ</rt></ruby>なう人が出た。ペットとの<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>が難しいのは、<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>所の受け入れの<ruby>仕<rt>し</rt></ruby><ruby>組<rt>く</rt></ruby>みと、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>自身の<ruby>備<rt>そな</rt></ruby>えの<ruby>両<rt>りょう</rt></ruby><ruby>方<rt>ほう</rt></ruby>に<ruby>問<rt>もん</rt></ruby><ruby>題<rt>だい</rt></ruby>があるからだ。'),
  P('<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>所には動物が苦手な人やアレルギーのある人も多く、鳴き声や臭いなどが原因でトラブルが起きやすい。<ruby>加<rt>くわ</rt></ruby>えて、<ruby>日<rt>ひ</rt></ruby><ruby>頃<rt>ごろ</rt></ruby>から<ruby>基<rt>き</rt></ruby><ruby>本<rt>ほん</rt></ruby>的なしつけやワクチン<ruby>接<rt>せっ</rt></ruby><ruby>種<rt>しゅ</rt></ruby>などの<ruby>健<rt>けん</rt></ruby><ruby>康<rt>こう</rt></ruby><ruby>管<rt>かん</rt></ruby><ruby>理<rt>り</rt></ruby>をしていないと、<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>所への受け入れ自体が難しくなる。'),
  P('こうした中、一部の<ruby>地<rt>ち</rt></ruby><ruby>域<rt>いき</rt></ruby>ではペット<ruby>専<rt>せん</rt></ruby><ruby>用<rt>よう</rt></ruby>の<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby><ruby>施<rt>し</rt></ruby><ruby>設<rt>せつ</rt></ruby>を<ruby>設<rt>もう</rt></ruby>ける動きが出てきた。<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>は近くの<ruby>一<rt>いっ</rt></ruby><ruby>般<rt>ぱん</rt></ruby><ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>所に身を寄せ、ペットは<ruby>専<rt>せん</rt></ruby><ruby>用<rt>よう</rt></ruby><ruby>施<rt>し</rt></ruby><ruby>設<rt>せつ</rt></ruby>で<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>自身が世話をする。この方式では、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>が<ruby>責<rt>せき</rt></ruby><ruby>任<rt>にん</rt></ruby>を持って世話をすることが<ruby>前<rt>ぜん</rt></ruby><ruby>提<rt>てい</rt></ruby>で、<ruby>運<rt>うん</rt></ruby><ruby>営<rt>えい</rt></ruby><ruby>者<rt>しゃ</rt></ruby>はその<ruby>支<rt>し</rt></ruby><ruby>援<rt>えん</rt></ruby>に回る。また、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>同士が助け合う<ruby>関<rt>かん</rt></ruby><ruby>係<rt>けい</rt></ruby>をふだんから<ruby>築<rt>きず</rt></ruby>いておくことも<ruby>重<rt>じゅう</rt></ruby><ruby>要<rt>よう</rt></ruby>だ。'),
  P('では、<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>は<ruby>日<rt>ひ</rt></ruby><ruby>頃<rt>ごろ</rt></ruby>から何を<ruby>準<rt>じゅん</rt></ruby><ruby>備<rt>び</rt></ruby>すべきか。<ruby>食<rt>しょく</rt></ruby><ruby>料<rt>りょう</rt></ruby>や水、<ruby>常<rt>じょう</rt></ruby><ruby>備<rt>び</rt></ruby><ruby>薬<rt>やく</rt></ruby>、トイレ<ruby>用<rt>よう</rt></ruby><ruby>品<rt>ひん</rt></ruby>などは<ruby>最<rt>さい</rt></ruby><ruby>低<rt>てい</rt></ruby>5日分を<ruby>用<rt>よう</rt></ruby><ruby>意<rt>い</rt></ruby>する。ケージに慣らしておくことや、<ruby>所<rt>しょ</rt></ruby><ruby>有<rt>ゆう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>を明らかにする<ruby>迷<rt>まい</rt></ruby>子<ruby>対<rt>たい</rt></ruby><ruby>策<rt>さく</rt></ruby>も<ruby>欠<rt>か</rt></ruby>かせない。さらに、家族や友人宅など<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>先の<ruby>候<rt>こう</rt></ruby><ruby>補<rt>ほ</rt></ruby>を事前にいくつか<ruby>確<rt>かく</rt></ruby><ruby>保<rt>ほ</rt></ruby>しておくことが<ruby>望<rt>のぞ</rt></ruby>ましい。'),
  P('<ruby>災<rt>さい</rt></ruby><ruby>害<rt>がい</rt></ruby>はいつ<ruby>起<rt>お</rt></ruby>きるかわからない。<ruby>飼<rt>か</rt></ruby>い<ruby>主<rt>ぬし</rt></ruby>の<ruby>日<rt>ひ</rt></ruby><ruby>頃<rt>ごろ</rt></ruby>の<ruby>備<rt>そな</rt></ruby>えが、ペットの<ruby>命<rt>いのち</rt></ruby>を守ることにそのままつながる。')
].join('');

const T1_D = [
  P('大<ruby>地<rt>じ</rt></ruby><ruby>震<rt>しん</rt></ruby>などの<ruby>災<rt>さい</rt></ruby><ruby>害<rt>がい</rt></ruby>が<ruby>起<rt>お</rt></ruby>きたとき、ペットを<ruby>飼<rt>か</rt></ruby>っている人はどこへ<ruby>避<rt>ひ</rt></ruby><ruby>難<rt>なん</rt></ruby>すればよいのだろうか。過去の災害では、ペットがいるために危険な自宅にとどまり<ruby>命<rt>いのち</rt></ruby>を失った人や、<ruby>周<rt>しゅう</rt></ruby><ruby>囲<rt>い</rt></ruby>に<ruby>迷<rt>めい</rt></ruby><ruby>惑<rt>わく</rt></ruby>をかけまいと車の中で避難生活を送って<ruby>健<rt>けん</rt></ruby><ruby>康<rt>こう</rt></ruby>を<ruby>損<rt>そこ</rt></ruby>なう人が出た。ペットとの避難が難しいのは、避難所の受け入れの<ruby>仕<rt>し</rt></ruby><ruby>組<rt>く</rt></ruby>みと、飼い<ruby>主<rt>ぬし</rt></ruby>自身の<ruby>備<rt>そな</rt></ruby>えの<ruby>両<rt>りょう</rt></ruby><ruby>方<rt>ほう</rt></ruby>に<ruby>問<rt>もん</rt></ruby><ruby>題<rt>だい</rt></ruby>があるからだ。'),
  P('避難所には動物が苦手な人やアレルギーのある人も多く、鳴き声や臭いなどが原因でトラブルが起きやすい。<ruby>加<rt>くわ</rt></ruby>えて、<ruby>日<rt>ひ</rt></ruby><ruby>頃<rt>ごろ</rt></ruby>から<ruby>基<rt>き</rt></ruby><ruby>本<rt>ほん</rt></ruby>的なしつけやワクチン<ruby>接<rt>せっ</rt></ruby><ruby>種<rt>しゅ</rt></ruby>などの健康<ruby>管<rt>かん</rt></ruby><ruby>理<rt>り</rt></ruby>をしていないと、避難所への受け入れ自体が難しくなる。'),
  P('こうした中、一部の<ruby>地<rt>ち</rt></ruby><ruby>域<rt>いき</rt></ruby>ではペット<ruby>専<rt>せん</rt></ruby><ruby>用<rt>よう</rt></ruby>の避難<ruby>施<rt>し</rt></ruby><ruby>設<rt>せつ</rt></ruby>を<ruby>設<rt>もう</rt></ruby>ける動きが出てきた。飼い主は近くの<ruby>一<rt>いっ</rt></ruby><ruby>般<rt>ぱん</rt></ruby>避難所に身を寄せ、ペットは専用施設で飼い主自身が世話をする。この方式では、飼い主が<ruby>責<rt>せき</rt></ruby><ruby>任<rt>にん</rt></ruby>を持って世話をすることが<ruby>前<rt>ぜん</rt></ruby><ruby>提<rt>てい</rt></ruby>で、<ruby>運<rt>うん</rt></ruby><ruby>営<rt>えい</rt></ruby><ruby>者<rt>しゃ</rt></ruby>はその<ruby>支<rt>し</rt></ruby><ruby>援<rt>えん</rt></ruby>に回る。また、飼い主同士が助け合う<ruby>関<rt>かん</rt></ruby><ruby>係<rt>けい</rt></ruby>をふだんから<ruby>築<rt>きず</rt></ruby>いておくことも<ruby>重<rt>じゅう</rt></ruby><ruby>要<rt>よう</rt></ruby>だ。'),
  P('では、飼い主は日頃から何を<ruby>準<rt>じゅん</rt></ruby>備すべきか。<ruby>食<rt>しょく</rt></ruby><ruby>料<rt>りょう</rt></ruby>や水、<ruby>常<rt>じょう</rt></ruby>備<ruby>薬<rt>やく</rt></ruby>、トイレ用品などは<ruby>最<rt>さい</rt></ruby><ruby>低<rt>てい</rt></ruby>5日分を<ruby>用<rt>よう</rt></ruby><ruby>意<rt>い</rt></ruby>する。ケージに慣らしておくことや、<ruby>所<rt>しょ</rt></ruby><ruby>有<rt>ゆう</rt></ruby>者を明らかにする迷子<ruby>対<rt>たい</rt></ruby><ruby>策<rt>さく</rt></ruby>も<ruby>欠<rt>か</rt></ruby>かせない。さらに、家族や友人宅など避難先の<ruby>候<rt>こう</rt></ruby><ruby>補<rt>ほ</rt></ruby>を事前にいくつか<ruby>確<rt>かく</rt></ruby><ruby>保<rt>ほ</rt></ruby>しておくことが<ruby>望<rt>のぞ</rt></ruby>ましい。'),
  P('災害はいつ起きるかわからない。飼い主の日頃の備えが、ペットの命を守ることにそのままつながる。')
].join('');

const textDB = {
  'T1_A':T1_A,'T1_B':T1_B,'T1_C':T1_C,'T1_D':T1_D,
  'T2_A':T1_A,'T2_B':T1_B,'T2_C':T1_C,'T2_D':T1_D,
  'T3_A':T1_A,'T3_B':T1_B,'T3_C':T1_C,'T3_D':T1_D,
  'T4_A':T1_A,'T4_B':T1_B,'T4_C':T1_C,'T4_D':T1_D
};

const T1_questions = [
  {q:'過去の災害で、ペットがいるために自宅にとどまった人は、どうなったと書かれているか。',
   opts:['家族とはぐれてしまった','命を落としてしまった','家の中に閉じ込められた','近所の人に助け出された'], ans:1},
  {q:'避難所でトラブルの原因になると本文で述べられているのは、どのようなことか。',
   opts:['食べ物のにおいとゴミの問題','動物の鳴き声や臭い','夜の電気がつかないこと','子どもとお年寄りの意見の違い'], ans:1},
  {q:'本文によると、ペット用の食料や水は、少なくとも何日分を用意するべきか。',
   opts:['1日分','3日分','5日分','1週間分'], ans:2},
  {q:'本文では、ペットとの避難が難しい二つの理由が挙げられている。それはどれとどれか。',
   opts:['お金が足りないことと、避難所が遠いこと','法律がまだできていないことと、食べ物が足りないこと','避難所の受け入れの問題と、飼い主自身の準備が足りないこと','ペットの数が多すぎることと、手伝ってくれる人が足りないこと'], ans:2},
  {q:'ペット専用の避難施設では、ペットの世話を実際に行うのは誰だとされているか。',
   opts:['役所の人','動物病院の人','飼い主本人','手伝いに来たボランティア'], ans:2},
  {q:'飼い主同士の助け合いについて本文で述べられていることから、この助け合いによってどんな良いことがあると考えられるか。',
   opts:['ペットの病気が治りやすくなる','避難所以外の行き先が増える','世話の負担を分け合うことができる','家に戻る時間が早くなる'], ans:2},
  {q:'本文の考えにもとづくと、避難所でペットと一緒に過ごすために、飼い主が日頃からしておくべきことは何か。',
   opts:['ペットに特別な食べ物を与えて体力をつける','しつけや注射をきちんと行い、健康に気を配る','災害が起きる前に引っ越しの準備をする','ペットを毎日外で長く遊ばせて運動させる'], ans:1},
  {q:'筆者がこの文章で一番伝えたいことは何だと考えられるか。',
   opts:['国や役所が支援を増やすべきだ','まわりの迷惑にならないよう車の中にいるほうがよい','飼い主が日頃から準備しておくことこそがペットの命を守ることにつながる','新しい施設をできるだけ早くつくるべきだ'], ans:2},
  {q:'本文の内容と合っているものはどれか。',
   opts:['今、全国のすべての避難所にペット専用のスペースが用意されている','ペット専用の避難施設では、飼い主が責任を持って世話をするルールになっている','日本では災害のときにペットを連れて逃げることが法律で禁止されている','災害のときのペットの食料は1日分だけあれば十分だと専門家は考えている'], ans:1},
  {q:'この文章のタイトルとして最もふさわしいものはどれか。',
   opts:['「日本の避難所の今とこれから」','「動物アレルギーと健康の関係」','「災害への備え——ペットと飼い主ができること」','「ペットを飼う人が増えたことで起きた社会問題」'], ans:2}
];
const questionDB = {'T1':T1_questions,'T2':T1_questions,'T3':T1_questions,'T4':T1_questions};

// ============================================================
// タイムライン
// ============================================================
const timeline = [];

// 開始画面
timeline.push({
  type: jsPsychHtmlButtonResponse,
  stimulus: '<div style="text-align:center;padding:50px 0"><h2>日本語読解実験</h2><p style="font-size:17px;margin:25px 0">全部で4つの文章を読みます。<br>文章を読みながら、内容についての質問に答えてください。</p><p style="margin-top:30px">準備ができたら「始める」を押してください。</p></div>',
  choices: ['始める'],
  button_html: '<button class="quiz-btn" style="width:180px;margin:20px auto;font-size:17px">%choice%</button>'
});

// 4ブロック
for (let i = 0; i < 4; i++) {
  const a = assignments[i];
  const parts = a.split('_');
  const textId = parts[0];
  const cond = parts[1];
  const readingHTML = textDB[a];
  const questions = questionDB[textId];

  // ブロック開始
  timeline.push({
    type: jsPsychHtmlButtonResponse,
    stimulus: '<div style="text-align:center;padding:30px 0"><h3>第'+(i+1)+'回 / 全4回</h3><p style="margin:15px 0">準備ができたら「始める」を押してください。</p></div>',
    choices: ['始める'],
    button_html: '<button class="quiz-btn" style="width:150px;margin:15px auto;font-size:16px">%choice%</button>',
    data: { phase:'block_start', text:textId, cond:cond, block:i+1 }
  });

  // 質問
  for (let j = 0; j < questions.length; j++) {
    const qq = questions[j];
    const opts = [...qq.opts, 'わからない'];
    timeline.push({
      type: jsPsychHtmlButtonResponse,
      stimulus: [
        '<div class="reading-box">', readingHTML, '</div>',
        '<div class="q-text" style="margin-top:14px"><b>Q'+(j+1)+'.</b> '+qq.q+'</div>'
      ].join(''),
      choices: opts,
      data: { phase:'question', text:textId, cond:cond, block:i+1, q_num:j+1, correct_idx:qq.ans },
      on_start: function(trial){ trial.t0 = performance.now(); },
      on_finish: function(data){
        data.response_time_ms = Math.round(performance.now() - data.t0);
        data.is_correct = (data.response === data.correct_idx) ? 1 : 0;
      }
    });
  }
}

// 終了
timeline.push({
  type: jsPsychHtmlButtonResponse,
  stimulus: '<div style="text-align:center;padding:50px 0"><h3>実験は以上です。</h3><p>ご参加ありがとうございました。</p></div>',
  choices: ['終了']
});

jsPsych.run(timeline);

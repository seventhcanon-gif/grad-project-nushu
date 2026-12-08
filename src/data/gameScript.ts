export interface WordOption {
  char: string;
  isCorrect: boolean;
  feedback: string;
}

export interface TRPGStage {
  id: number;
  title: string;
  perspective: string;
  scenario: string;
  question: string;
  options: WordOption[];
  successSemantic: string;
  colorClass: string;
}

export const MATCHING_GAME_STAGES: TRPGStage[] = [
  {
    id: 1,
    title: '第一幕：閨閣之影',
    perspective: '未出嫁的女性',
    scenario: '長輩拿走了妳的書本，遞給妳針線。他們告訴妳，女孩不需要滿腹經綸，只需要收起活潑的性子，學習展現柔弱、惹人憐愛的美感，這才是妳未來生存的資本。',
    question: '在這種被社會建構的「美」與規訓下，妳的狀態最符合哪個字？',
    colorClass: 'from-[#D2C5B5] to-[#E3D3C2]',
    options: [
      { char: '妙', isCorrect: false, feedback: '「妙」代表青春美好的潛能（女+少）。長輩要的不是妳綻放生命力，而是要求妳收斂鋒芒。' },
      { char: '婉', isCorrect: false, feedback: '「婉」是言辭上的退讓。妳現在面臨的是對身體與氣質的全面規訓。' },
      { char: '嬌', isCorrect: true, feedback: '「嬌」帶有柔弱、易碎之意。這份看似讚美的字眼，實則是父權社會對女性身體與意志的雙重束縛。' }
    ],
    successSemantic: '「嬌」：不再是惹人憐愛，而是認清這份柔弱是被社會刻意建構的枷鎖。'
  },
  {
    id: 2,
    title: '第二幕：紅妝之縛',
    perspective: '出嫁後的妻子',
    scenario: '鞭炮聲中，妳坐上紅轎，被移交給另一個家族。從今以後，妳個人的名字被隱去，妳的身份將與一把掃帚綁在一起，承擔起這個家族無盡的家務勞動與繁衍責任。',
    question: '哪一個字最能揭示妳在這個新家庭中作為「勞動者」的本質？',
    colorClass: 'from-[#8C3A3A] to-[#A04545]',
    options: [
      { char: '妻', isCorrect: false, feedback: '「妻」代表妳的名份，但卻掩蓋了妳在這個家中最真實的勞動處境。' },
      { char: '姻', isCorrect: false, feedback: '「姻」是兩個家族的契約（女+因）。妳現在感受到的不是契約，而是沈重的勞役。' },
      { char: '婦', isCorrect: true, feedback: '「婦」字由「女」與「帚」組成。造字之初便殘酷地揭示了：成為別人的妻子，即是成為手持掃帚、終日勞作的從屬者。' }
    ],
    successSemantic: '「婦」：不再只是名份，而是看透婚姻背後無償勞動與從屬關係的本質。'
  },
  {
    id: 3,
    title: '第三幕：深院之嘆',
    perspective: '情感壓抑狀態的女性',
    scenario: '深宅大院中，資源永遠稀缺。看著丈夫迎娶新人，妳內心充滿了焦慮與不甘，但《女誡》不允許妳對丈夫發脾氣。為了生存，妳只能將矛頭與惡意轉向另一個和妳一樣的女人。',
    question: '這種在社會壓力與比較下扭曲的心理狀態，是哪個字？',
    colorClass: 'from-[#1A2518] to-[#253523]',
    options: [
      { char: '怨', isCorrect: false, feedback: '「怨」是對命運的哀嘆，但妳現在的情緒具有更強烈的攻擊性與競爭意識。' },
      { char: '嫌', isCorrect: false, feedback: '「嫌」是嫌棄與排斥。妳不僅排斥她，妳還在比較中失去了自我。' },
      { char: '妒', isCorrect: true, feedback: '「妒」字將女性（女）與門戶（戶）結合。這象徵著被困在父權高牆內的女人們，為了生存資源而相互傾軋的悲哀。妳的敵人其實是體制，而非其他女性。' }
    ],
    successSemantic: '「妒」：不再是女性原罪，而是體制壓迫下無處宣洩的焦慮與悲哀。'
  },
  {
    id: 4,
    title: '第四幕：無名之役',
    perspective: '勞動中的婢女 / 底層覺醒',
    scenario: '妳沒有名字，日夜勞作，被視為可以買賣的財產。妳的雙手長滿了繭，但在最深的絕望與壓迫中，妳突然意識到，承認這份被剝削的處境，正是反抗與自我解放的第一步。',
    question: '哪一個充滿壓迫意味的字詞，在此刻被妳反轉為覺醒的契機？',
    colorClass: 'from-[#0A0A0A] to-[#141414]',
    options: [
      { char: '婢', isCorrect: false, feedback: '「婢」代表妳的階級身份，但它缺乏那種帶有屈辱卻又渴望掙脫的力量感。' },
      { char: '妥', isCorrect: false, feedback: '「妥」是妥協與退讓。但妳現在內心正在醞釀的，是絕不妥協的反叛。' },
      { char: '奴', isCorrect: true, feedback: '「奴」字（女+又/手），象徵被受制、被奴役的女性。然而，當妳直視這個字，它便不再只是壓迫的印記，而是妳認清現實、決定奪回自我主導權的覺醒起點。' }
    ],
    successSemantic: '「奴」：不再是屈辱的印記，而是剝離幻想、認清現實後的自我覺醒。'
  },
  {
    id: 5,
    title: '第五幕：破界之聲',
    perspective: '反抗秩序的覺醒者',
    scenario: '覺醒之後，妳不再沉默。宗族長老要求妳交出深夜裡與結拜姊妹往來的女書摺扇，斥責女人識字會壞了規矩、攪亂家門秩序。妳沒有低下頭，第一次挺直背脊，當眾拒絕了這道不合理的家法——既然這套秩序靠著妳的順從維繫，那麼妳便選擇成為擋在它面前的那道裂縫。',
    question: '當妳不再配合父權規訓，主動站出來打斷不合理的秩序時，哪個字最能詮釋這股破界的力量？',
    colorClass: 'from-[#2C4A5A] to-[#395D71]',
    options: [
      { char: '妖', isCorrect: false, feedback: '「妖」是外界貼給失控女性的汙名標籤；但此刻重點不在於他人的恐懼，而在於妳主動採取的行動。' },
      { char: '妄', isCorrect: false, feedback: '「妄」代表敢於越界的念頭與想像，而妳已經從內心的渴望，踏出了實質拒絕的一步。' },
      { char: '妨', isCorrect: true, feedback: '「妨」原意為阻礙、妨害（女+方）。當女性拒絕再做溫順的齒輪，便驕傲地成為舊秩序的「妨礙者」，以拒絕為自己爭回邊界。' }
    ],
    successSemantic: '「妨」：不再是負面的阻礙，而是拒絕不合理規訓、守住自我主體的勇氣。'
  },
  {
    id: 6,
    title: '第六幕：扇面遺芳',
    perspective: '暮年傳承者 / 生命圓滿',
    scenario: '數十年光陰流轉，妳的雙鬢已白，終於走過了他人目光與宗法枷鎖。初春的窗前，村裡剛滿十歲的小女孩好奇地望著妳手中的紙扇。妳提筆沾墨，將寫滿江永女書的三朝書與一生的故事交到她掌心——她不必再活成誰的附屬，妳決定讓痛苦的循環止於自己，而把書寫與自由的火種留給下一代。',
    question: '回望走過規訓、掙扎、破界到傳承的完整一生，妳在扇面落下的最後一個字，是哪一個？',
    colorClass: 'from-[#5B4636] to-[#8A6D53]',
    options: [
      { char: '孀', isCorrect: false, feedback: '「孀」記錄了獨自面對世俗目光的孤立狀態，卻不足以涵蓋妳將智慧傳承下去的溫暖與圓滿。' },
      { char: '婆', isCorrect: false, feedback: '「婆」象徵歲月與長輩身分，但這份結局不只是年歲增長，更是對整個女性生命價值的重新定義。' },
      { char: '好', isCorrect: true, feedback: '「好」字由「女」與「子」構成，傳統常被狹隘解讀為生育延續；然而在女書的傳承裡，「好」被重新詮釋為女性生命本身的完整、自足，以及與自我達成的最終和解。' }
    ],
    successSemantic: '「好」：不再依附於傳統生育期待，而是女性走過風雨後，生命自足、傳承與和解的印記。'
  }
];

export const GAME_CONCLUSION_PARAGRAPHS: string[] = [
  '從閨閣裡的「嬌」、紅轎後的「婦」，到深院中的「妒」與低谷裡的「奴」——妳一步步走過了漢字裡曾用來框限女性命運的層層語義。',
  '當妳在「妨」字裡挺身拒絕不合理的秩序，最終在暮年扇面落下「好」字並把女書交給下一代女孩時，這場漫長的旅途終於迎來轉折：痛苦的循環止於此處，而書寫與自我定義的力量得以延續。',
  '這些「女」字旁的漢字，曾是束縛妳的枷鎖與標籤；但當妳主動辨識、剖析並重新詮釋它們時，語言不再是單一的鐵律，而是女性奪回敘事權、重塑自我認同的起點。'
];

export const GAME_CONCLUSION = GAME_CONCLUSION_PARAGRAPHS.join('');

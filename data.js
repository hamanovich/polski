const ABASE = [
 ["a","как русское а"],["b","как русское б"],["c","ц, не к: cena - «цена»"],["d","как русское д"],
 ["e","[ɛ], близко к русскому э; без редукции в безударной позиции"],["f","как русское ф"],["g","обычно [g], не английское [дж] перед e/i: gest, gitara; перед i смягчается: drogi"],
 ["h","как русское х, см. пару ch/h ниже"],["i","как гласная близка к русскому «и». В сочетаниях ci, si и других перед гласной может только обозначать мягкость: ciasto, siostra"],
 ["j","й: jajko - «яйко»"],["k","как русское к"],["l","переднеязычное (альвеолярное) л: кончик языка у бугорков над верхними зубами; не русское мягкое «ль» и не ł"],
 ["m","как русское м"],["n","как русское н"],["o","[ɔ], без перехода в а в безударной позиции"],["p","как русское п"],
 ["r","раскатистое р, как в русском"],["s","как русское с"],["t","как русское т"],
 ["u","как русское у, см. пару u/ó ниже"],["w","в: woda - «вода»"],
 ["y","ы; в обычной польской лексике стоит после твёрдой согласной и не смягчает её"],["z","как русское з"]
];
const ADIAC = [
 ["ą","см. ниже","буква для заднего носового ряда","не имеет одного чтения: реализация зависит от следующего звука и позиции в слове","dąb, mąka, idą"],
 ["ę","см. ниже","буква для переднего носового ряда","не имеет одного чтения: реализация зависит от следующего звука и позиции в слове","zęby, ręka, proszę"],
 ["ć","[t͡ɕ]","мягкое ч","короткий мягкий аффрикат, близкий к русскому ч; перед гласной записывается через ci","być, ćma"],
 ["ł","[w]","неслоговое у","губной звук, как белорусское ў или английское w; это не л","łyżka, mały"],
 ["ń","[ɲ]","мягкое нь","близко к нь в слове «конь»; перед гласной записывается через ni","dzień, koń"],
 ["ó","[u]","у","произносится так же, как u; различие только на письме","król, wróbel"],
 ["ś","[ɕ]","короткое мягкое щ","близко к русскому щ, но без его долготы; перед гласной записывается через si","śniadanie, gość"],
 ["ź","[ʑ]","звонкая пара к ś","в русском нет точного отдельного соответствия; перед гласной записывается через zi","źle, ziarno"],
 ["ż","[ʐ]","твёрдое ж","близко к русскому ж; обычно совпадает по звуку с rz","żaba, może"]
];
const DIGR = [
 ["sz","[ʂ]","твёрдое ш","szkoła, kasza"],
 ["cz","[t͡ʂ]","твёрдое ч","czas, klucz"],
 ["rz","[ʐ]","ж (= ż)","rzeka, morze"],
 ["dz","[d͡z]","дз слитно","dzwon, władza"],
 ["dź","[d͡ʑ]","мягкое дж","dźwięk, dźwig"],
 ["dż","[d͡ʐ]","твёрдое дж","dżem, dżungla"],
 ["ch","[x]","х (= h)","chleb, dach"]
];
const LETTER_GROUPS = [
 ["dzi","триграф","[d͡ʑ]","тот же звук, что dź, перед гласной","dziecko, nadzieja"],
 ["szcz","два диграфа","[ʂt͡ʂ]","два твёрдых звука: sz + cz","szczęście, deszcz, jeszcze"]
];
const PALAT = [
 ["ś / si","śniadanie - gość","siostra - siano","silny - siwy"],
 ["ć / ci","być - ćma","ciocia - ciasto","cichy - cisza"],
 ["ź / zi","źle - paź","ziemia - ziarno","zima - zimny"],
 ["ń / ni","koń - słońce","niebo - konie","nitka - niski"],
 ["dź / dzi","łódź - dźwig","dziecko - nadzieja","dziwny - podziw - godzina"]
];
const NASAL = [
 ["перед b, p","[ɔm], [ɛm]","dąb [dɔmp], zęby [ˈzɛmbɨ]"],
 ["перед d, t, dz, c","[ɔn], [ɛn]","kąt [kɔnt], ręce [ˈrɛnt͡sɛ]"],
 ["перед cz, dż","[ɔ] или [ɛ] + носовой согласный в месте образования cz / dż","pączek: носовая согласная произносится в месте образования cz"],
 ["перед ć/ci, dź/dzi","[ɔɲ], [ɛɲ]","będzie: [ɛɲ] перед dzi"],
 ["перед g, k","[ɔŋ], [ɛŋ]","mąka [ˈmɔŋka], ręka [ˈrɛŋka]"],
 ["перед f, w, s, z, ś, ź, sz, rz, ż, ch/h","носовой переход без отдельного n или m","wąs [vɔw̃s], węch [vɛw̃x]"],
 ["перед ł, l","носовость теряется: [ɔ], [ɛ]","minął [ˈminɔw], zaczęli [zaˈt͡ʂɛli]"],
 ["на конце слова","ą сохраняет носовой переход; у ę носовость ослабляется или исчезает","idą [ˈidɔw̃]; proszę с конечным [ɛ] или слабой носовостью"]
];

const DZW_PARY = [
 ["b","p","chleb → [chlep]"],
 ["d","t","sad → [sat]"],
 ["g","k","Bóg → [buk]"],
 ["w","f","staw → [staf]"],
 ["z","s","teraz → [teras]"],
 ["ź","ś","weź → [weś]"],
 ["ż · rz","sz","nóż → [nusz]"],
 ["dz","c","pieniądz → [pieniąc]"],
 ["dź","ć","łódź → [łuć]"],
 ["dż","cz","brydż → [brycz]"]
];
const DZW_RULES = [
 ["конец отдельно произнесённого слова","парный звонкий шумный оглушается","chleb [chlep] · Bóg [buk] · nóż [nusz] · staw [staf] · mąż [mąsz] · teraz [teras]"],
 ["перед глухим препятственным","соседний звонкий обычно оглушается","ławka [łafka] · babka [bapka] · łódka [łutka] · wszystko [fszystko] · wtorek [ftorek]"],
 ["перед звонким препятственным","соседний глухой обычно озвончается","także [tagże] · prośba [proźba] · liczba [lidżba] · jakże [jagże]"],
 ["на границе предлога и слова","ассимиляция может переходить границу слов","w parku [f parku] · z tobą [s tobą] · nad stołem [nat stołem] · pod domem [pod domem]"]
];
const WIELKA_D = [
 ["народы и жители стран, частей света, регионов, городов и деревень","Polak · Rosjanin · Białorusin · Europejczyk · Ślązak · Warszawianin · Krakowianin · Zakopianin"],
 ["объекты городского пространства","Plac Zbawiciela · Aleja Róż · Park Kościuszki · Most Poniatowskiego · Brama Floriańska · Cmentarz Rakowicki"],
 ["имена, фамилии, клички","Adam Kowalski · Anna · Burek"],
 ["географические названия","Warszawa · Wisła · Tatry · Stare Miasto · Morze Bałtyckie"],
 ["учреждения и праздники","Uniwersytet Warszawski · Sejm · Boże Narodzenie · Wielkanoc · Nowy Rok"],
 ["Pan · Pani · Państwo · Ty в переписке","Szanowny Panie · Dziękuję Pani za wiadomość · Czy mogę Cię prosić"]
];
const WIELKA_M = [
 ["прилагательные от народов и мест","polski · warszawski · język polski · kuchnia włoska",{
   warszawski:"обычное прилагательное о местном транспорте","język polski":"название языка вне заголовка"
 }],
 ["языки и «по-…»","po polsku · po rosyjsku · po angielsku"],
 ["дни недели","poniedziałek · we wtorek · w środę"],
 ["месяцы","styczeń · w maju · piątego maja"],
 ["должности и звания","prezydent · minister · doktor · profesor · dyrektor",{
   prezydent:"название должности в повествовании",minister:"название должности в повествовании",
   doktor:"название звания в повествовании",profesor:"название звания в повествовании",dyrektor:"название должности в повествовании"
 }],
 ["ulica - единственное исключение среди городских объектов","ulica Długa · ulica Józefa Piłsudskiego"],
 ["административные единицы","województwo mazowieckie · powiat wołomiński · gmina Michałowice"]
];

const STRESS_EXC = [
 ["форма на -śmy / -ście в прошедшем","в образцовой речи 3-й слог от конца, если слогов не меньше трёх","byliśmy, spacerowaliście; в двусложном szliśmy ударение на первом слоге"],
 ["условное наклонение: -by, -bym, -byś","в образцовой речи 3-й слог от конца, если слогов не меньше трёх","zrobiłbym, pojechałaby; в двусложном dałbym ударение на первом слоге"],
 ["условное мы/вы: -libyśmy / -łybyście","4-й слог от конца в этих примерах","zro<b>bi</b>libyśmy (5 слогов), <b>po</b>szłybyście (4 слога)"],
 ["некоторые заимствования на -yka / -ika в образцовой речи","3-й слог от конца","fizyka, matematyka, gramatyka; в разговорной речи встречается предпоследний"],
 ["некоторые числительные","3-й слог от конца","czterysta, siedemset"],
 ["некоторые заимствования","вариативное ударение","у <span class='pl'>prezydent</span> нормативны 2-й и 3-й слоги от конца; учи произношение словарно"],
 ["односложные слова","на единственный слог","bić, żyć, dom"]
];
const ORTHO_CH = [
 ["ch","чередуется с sz","słuch → słyszeć · suchy → susza · pociecha → pocieszyć"],
 ["ch","обычно после s","schody, schab; на границе частей слова бывает h: dysharmonia"],
 ["ch","в окончании Miejscownik множественного -ach","w miastach, o stołach, na ulicach"],
 ["ch","на конце исконных и давно освоенных слов","dach, grzech, krach; исключение: druh"],
 ["h","чередуется с g, z, ż","waga → waha się · błahy → błazi · druh → drużyna"],
 ["ch / h","во многих заимствованиях написание словарное","chemia, charakter, mechanik · higiena, hotel, harfa, historia"]
];
const ORTHO_RZ = [
 ["rz","чередуется с r","góra → górzysty · wzorzec → wzorcowy · morze → morski"],
 ["rz","после b, p, d, t, g, k, ch, w, j","przyjaciel, trzy, krzak, wrzawa, grzyb"],
 ["не rz","частые исключения после этих согласных","pszczoła, pszenica, wszystko, kształt, bukszpan; с ż: gżegżółka, odżałować"],
 ["rz","в словах на -arz, -erz, -mierz","malarz, tancerz, kątomierz"],
 ["ż","чередуется с g, dz, h, z, ź, s","odwaga → odważny · pieniądz → spieniężyć · druh → drużyna · groźny → grożę · zwycięstwo → zwyciężać"],
 ["ż","обычно после l, ł, n, r. На стыке частей слова может сохраняться rz","małżeństwo, skarżyć, oranżada; сравни współrzędne (współ- + rzędne)"]
];
const ORTHO_U = [
 ["ó","чередуется с o, e, a","głowa → główka · niesie → niósł · wracać → wrócić"],
 ["ó","в словах на -ów, -ówna, -ówka","chlebów, Kraków · Zającówna · stołówka, pocztówka"],
 ["u","исключения в производных от kuć, suwać, pluć","skuwka, okuwka · wsuwka, zasuwka · wypluwka"],
 ["ó","примеры написания в начале слова","ósmy · ósemka · ów · ówczesny · ówdzie"],
 ["ó","без чередования - просто запомнить","góra, król, mózg, żółty, wróbel, włókno, wspólny"],
 ["u","в конце слова - пишется u","ojcu, domu, temu"],
 ["u","обычно пишется в начале слова","uczeń, ulica, ucho, uwaga"],
 ["u","в большинстве суффиксов: -uch, -uchny, -ulec, -un, -unek, -unia, -unio, -utki, -us, -uszek","leniuch, słabiuchny, hamulec, opiekun, podarunek, ciotunia, tatunio, malutki, maluszek"],
 ["u","в сочетании -uj- в формах глаголов на -ować и -uć","pracuję, pracujesz, pracują, pracuj, pracujący, pracując · snuję, snujesz, snują, snuj"]
];

const CASE_GRID = {
  sg:{
    cols:[["муж. неодуш.","sklep"],["муж. одуш.","student"],["муж. на -a","tata"],["жен. на -a","kawa"],["жен. на согласную","noc"],["средний","okno"]],
    rows:[
      ["Mianownik","kto? co?","sklep|","student|","tat|a","kaw|a","noc|","okn|o"],
      ["Dopełniacz","kogo? czego?",["sklep|u","или -a: chleba"],"student|a","tat|y","kaw|y","noc|y","okn|a"],
      ["Celownik","komu? czemu?","sklep|owi",["student|owi","panu, bratu: -u"],"ta|ci|e","ka|wi|e","noc|y","okn|u"],
      ["Biernik","kogo? co?",["sklep|","= M"],["student|a","= D"],"tat|ę","kaw|ę",["noc|","= M"],["okn|o","= M"]],
      ["Narzędnik","kim? czym?","sklep|em","student|em","tat|ą","kaw|ą","noc|ą","okn|em"],
      ["Miejscownik","o kim? o czym?",["skle|pi|e","-u после k, g, ch и мягких"],"studen|ci|e","ta|ci|e","ka|wi|e","noc|y","ok|ni|e"],
      ["Wołacz","o!","skle|pi|e","studen|ci|e","tat|o","kaw|o","noc|y","okn|o"]
    ],
    tips:[
      "<b>Biernik повторяет другой падеж.</b> Мужское одушевлённое берёт форму Dopełniacz (<span class='pl'>widzę studenta</span>), мужское грамматически неодушевлённое, среднее и женское на согласную - форму Mianownik (<span class='pl'>widzę sklep, okno, noc</span>). У многих слов на <span class='pl'>-a</span>, включая мужские, окончание <span class='pl'>-ę</span>: <span class='pl'>kawę, tatę</span>. Оно встречается и у некоторых женских слов на <span class='pl'>-i</span>: <span class='pl'>bogini → boginię, mistrzyni → mistrzynię</span>. Особая форма: <span class='pl'>panią</span>. Некоторые названия танцев имеют одушевлённый тип склонения: <span class='pl'>tańczyć walca</span>.",
      "<b>Совпадения, которые экономят память.</b> У многих слов на <span class='pl'>-a</span> Celownik = Miejscownik: <span class='pl'>kawie, tacie</span>. У части мужских с твёрдой основой Miejscownik = Wołacz: <span class='pl'>studencie</span>. У многих женских на согласную совпадают Dopełniacz, Celownik и Miejscownik: <span class='pl'>nocy</span>.",
      "<b>Перед -e согласная меняется.</b> <span class='pl'>kawa → kawie, student → studencie, siostra → siostrze, ręka → ręce</span>. Подсказку даёт белорусский: <span class='pl'>у вадзе → w wodzie</span>. После <span class='pl'>k, g</span> и мягких пишется <span class='pl'>-i</span> вместо <span class='pl'>-y</span>: <span class='pl'>książki, kolegi</span>.",
      "<b>Где сетка упрощает.</b> Dopełniacz мужского неодушевлённого: <span class='pl'>-a</span> или <span class='pl'>-u</span> без надёжного правила (<span class='pl'>chleba, sklepu</span>). Celownik: короткий список на <span class='pl'>-u</span> (<span class='pl'>panu, bratu, psu, ojcu</span>). Miejscownik: у мужских и средних обычного склонения часто <span class='pl'>-u</span> после <span class='pl'>k, g, ch</span> и мягких (<span class='pl'>na parkingu, w hotelu</span>). Подробности - во вкладке каждого падежа."
    ]
  },
  pl:{
    cols:[["мужско-личные","studenci"],["остальные мужские","sklepy"],["женский","kawy"],["средний","okna"]],
    rows:[
      ["Mianownik","kto? co?",["studen|c|i","-i / -y / -e / -owie"],"sklep|y","kaw|y","okn|a"],
      ["Dopełniacz","kogo? czego?","student|ów","sklep|ów",["kaw|","без окончания"],["okien|","без окончания"]],
      ["Celownik","komu? czemu?","student|om","sklep|om","kaw|om","okn|om"],
      ["Biernik","kogo? co?",["student|ów","= D"],["sklep|y","= M"],["kaw|y","= M"],["okn|a","= M"]],
      ["Narzędnik","kim? czym?","student|ami","sklep|ami","kaw|ami","okn|ami"],
      ["Miejscownik","o kim? o czym?","student|ach","sklep|ach","kaw|ach","okn|ach"],
      ["Wołacz","o!",["studen|c|i","= M"],["sklep|y","= M"],["kaw|y","= M"],["okn|a","= M"]]
    ],
    tips:[
      "<b>В трёх падежах типичные окончания не зависят от рода.</b> Celownik <span class='pl'>-om</span>, Narzędnik <span class='pl'>-ami</span>, Miejscownik <span class='pl'>-ach</span>. Исключения в Narzędnik: <span class='pl'>ludźmi, dziećmi, pieniędzmi, gośćmi, braćmi</span>. В Miejscownik: <span class='pl'>w Niemczech, we Włoszech, na Węgrzech</span>.",
      "<b>Род решает только в Mianownik, Dopełniacz и Biernik.</b> Мужско-личные существительные в Biernik = Dopełniacz: <span class='pl'>widzę studentów</span>. Всё остальное, включая животных, в Biernik = Mianownik: <span class='pl'>widzę psy, kawy, okna</span>.",
      "<b>Dopełniacz - самый пёстрый.</b> У мужских часто <span class='pl'>-ów</span> (<span class='pl'>placów</span>), встречаются и <span class='pl'>-i / -y</span> (<span class='pl'>nauczycieli, lekarzy</span>). Учи форму вместе со словом. У многих женских и средних слов окончание нулевое, часто со вставной <span class='pl'>e</span>: <span class='pl'>książek, okien</span>. Подробный разбор - во вкладке Dopełniacz, множественное."
    ]
  }
};

const CASES = [
{
  id:"mian", name:"Mianownik", ru:"Именительный", q:"kto? co?",
  use:["Подлежащее: <span class='pl'>Sklep jest zamknięty.</span>","Когда представляем кого-то или что-то: <span class='pl'>To jest mój brat. To są moi sąsiedzi.</span> В этой конструкции <span class='pl'>to</span> не меняется.","Словарная форма: так слово стоит в словаре и на ценнике."],
  preps:"-",
  sg:[
    {l:"мужской", f:[{a:"",b:"sklep|"},{a:"",b:"kot|"},{a:"",b:"pan|"},{a:"",b:"nauczyciel|"},{a:"",b:"dzień|"}], n:"нулевое окончание"},
    {l:"женский", f:[{a:"",b:"kaw|a"},{a:"",b:"książk|a"},{a:"",b:"restauracj|a"},{a:"",b:"noc|"},{a:"",b:"pan|i"}], n:"-a; реже согласная или -i"},
    {l:"средний", f:[{a:"",b:"piw|o"},{a:"",b:"mieszkani|e"},{a:"",b:"imi|ę"},{a:"",b:"muzeum|"}], n:"-o / -e / -ę / -um"},
    {l:"муж. на -a", f:[{a:"",b:"tat|a"},{a:"",b:"koleg|a"},{a:"",b:"mężczyzn|a"},{a:"",b:"kierowc|a"}], n:"в ед. ч. склоняются по-женски, во мн. ч. - по мужско-личному; согласование всегда мужское: ten kolega, ci koledzy"}
  ],
  pl:[
    {l:"мужско-личный", f:[{a:"student",b:"studen|c|i"},{a:"sąsiad",b:"sąsie|dzi|"},{a:"Polak",b:"Pola|c|y"},{a:"lekarz",b:"lekarz|e"},{a:"pan",b:"pan|owie"},{a:"tata",b:"tat|owie"},{a:"kolega",b:"kole|dz|y"},{a:"mężczyzna",b:"mężczy|źn|i"}], n:"мужские названия лиц и смешанные группы людей: -i / -y / -e / -owie, часто с чередованием"},
    {l:"не-мужско-личный", f:[{a:"bilet",b:"bilet|y"},{a:"kot",b:"kot|y"},{a:"ogórek",b:"ogórk|i"},{a:"kawa",b:"kaw|y"},{a:"książka",b:"książk|i"},{a:"ulica",b:"ulic|e"}], n:"-y после твёрдых · -i после k, g · -e после мягких и c, l, j"},
    {l:"средний", f:[{a:"piwo",b:"piw|a"},{a:"okno",b:"okn|a"},{a:"mieszkanie",b:"mieszkani|a"}], n:"-a"}
  ],
  agree:[["ten dobry sklep","ten dobry sklep"],["ten dobry tata","ten dobry tata"],["ta dobra kawa","ta dobra kawa"],["to dobre piwo","to dobre piwo"],["мн. мужско-личное","ci dobrzy studenci"],["мн. немужско-личное","te dobre książki"]],
  exc:[["człowiek","ludzie","во мн. ч. другое слово"],["rok","lata","то же"],["brat","bracia",""],["ksiądz","księża",""],["dziecko","dzieci",""],["oko / ucho","oczy / uszy","глаза и уши; ячейки сети - oka, ручки кастрюли - ucha"],["ręka","ręce",""],["przyjaciel","przyjaciele",""]],
  pit:["<b>Как построить именительный.</b> В единственном числе бери словарную форму и согласуй с <span class='pl'>ten / ta / to</span>. Во множественном сначала определи группу: мужско-личные существительные требуют мужско-личного согласования (<span class='pl'>ci studenci, państwo Kowalscy</span>); женщины, а также существительные <span class='pl'>dzieci</span>, названия животных и предметов - немужско-личного (<span class='pl'>te kobiety, dzieci, psy, książki</span>). При слове osoba даже о смешанной группе говорят te osoby. Если в перечислении есть мужско-личное название, согласование мужско-личное (<span class='pl'>matka i syn wrócili</span>). С <span class='pl'>matka i dziecko</span> возможно <span class='pl'>wróciły</span> и тогда, когда ребёнок - мальчик. Конкретное окончание мужско-личной формы не всегда выводится автоматически: частые слова лучше учить парой <span class='pl'>student - studenci</span>.",
  "<b>Мужско-личный род (męskoosobowy).</b> В русском во множественном рода нет, поэтому прямой опоры нет. Частичная есть: <span class='pl'>widzę studentów</span> устроено как «вижу студентов», но на животных она обрывается - по-польски <span class='pl'>widzę koty</span>, хотя по-русски «вижу котов». Тест простой: подставь <span class='pl'>ci</span> или <span class='pl'>te</span>. <span class='pl'>Ci studenci</span>, но <span class='pl'>te psy</span> - животные идут в «остальное», даже если это самцы.",
  "<b>Мужские слова на -a.</b> <span class='pl'>kolega, mężczyzna, kierowca, turysta, poeta</span> - в единственном числе склоняются как женские на -a, а согласуются как мужские: <span class='pl'>ten dobry kolega</span>. Мн. ч. - мужско-личное: <span class='pl'>ci koledzy</span>.",
  "<b><span class='pl'>To</span> не меняется.</b> <span class='pl'>To jest mój brat</span> / <span class='pl'>to są moje dzieci</span> - форма <span class='pl'>to</span> одна на всё; глагол и именная часть меняются по числу.",
  "<b><span class='pl'>Państwo</span></b> - «супруги» или вежливое «вы» к смешанной компании. Согласование мужско-личное: <span class='pl'>państwo Kowalscy byli</span>."],
  sent:[["To jest mój sąsiad.","Это мой сосед."],["To są moi sąsiedzi.","Это мои соседи."],["Ci lekarze są bardzo dobrzy.","Эти врачи очень хорошие."],["Te książki są nowe.","Эти книги новые."],["Mój kolega mieszka w Krakowie.","Мой приятель живёт в Кракове."]],
  trap:"Единственная реальная работа здесь - множественное число. Единственное ты и так строишь правильно, потому что оно совпадает со словарной формой."
},
{
  id:"bier", name:"Biernik", ru:"Винительный", q:"kogo? co?",
  use:["Прямой объект: <span class='pl'>Poproszę kawę.</span>","Направление: <span class='pl'>idę na pocztę, jadę w góry</span>.","Дни недели: <span class='pl'>w środę, w piątek</span>.","Длительность: <span class='pl'>czekam godzinę</span>, <span class='pl'>przez tydzień</span>.","Цена: <span class='pl'>za pięć złotych</span>."],
  preps:"na (куда), w (день), przez, po (за чем-то), za (за сколько), o (proszę o, pytam o), przed / nad / pod / między + B (куда)",
  sg:[
    {l:"муж. неодушевл.", f:[{a:"chleb",b:"chleb|"},{a:"bilet",b:"bilet|"},{a:"sok",b:"sok|"}], n:"= именительный, работы нет"},
    {l:"муж. одушевл.", f:[{a:"pan",b:"pan|a"},{a:"pies",b:"ps|a"},{a:"kot",b:"kot|a"},{a:"lekarz",b:"lekarz|a"}], n:"= родительный, как в русском"},
    {l:"муж. на -a", f:[{a:"tata",b:"tat|ę"},{a:"kolega",b:"koleg|ę"},{a:"mężczyzna",b:"mężczyzn|ę"},{a:"kierowca",b:"kierowc|ę"}], n:"-ę, как у kawa: widzę tatę, не taty. Прилагательное при этом мужское: mojego tatę"},
    {l:"женский -a", f:[{a:"kawa",b:"kaw|ę"},{a:"bułka",b:"bułk|ę"},{a:"woda",b:"wod|ę"},{a:"pani",b:"pani|ą"}], n:"-a → -ę. Русское «-у» один в один"},
    {l:"жен. на согласную", f:[{a:"noc",b:"noc|"},{a:"sól",b:"sól|"},{a:"marchew",b:"marchew|"}], n:"не меняется"},
    {l:"средний", f:[{a:"mleko",b:"mleko|"},{a:"piwo",b:"piwo|"}], n:"не меняется"}
  ],
  pl:[
    {l:"мужско-личный", f:[{a:"panowie",b:"pan|ów"},{a:"lekarze",b:"lekarz|y"},{a:"nauczyciele",b:"nauczyciel|i"},{a:"studenci",b:"student|ów"},{a:"sąsiedzi",b:"sąsiad|ów"},{a:"przyjaciele",b:"przyjaciół|"},{a:"tatowie",b:"tat|ów"},{a:"koledzy",b:"koleg|ów"},{a:"mężczyźni",b:"mężczyzn|"}], n:"= родительный"},
    {l:"всё остальное", f:[{a:"bilety",b:"bilet|y"},{a:"psy",b:"ps|y"},{a:"kawy",b:"kaw|y"},{a:"piwa",b:"piw|a"},{a:"książki",b:"książk|i"},{a:"dzieci",b:"dzieci|"},{a:"okna",b:"okn|a"}], n:"= именительный, включая животных"}
  ],
  agree:[["ten dobry chleb","ten dobry chleb"],["ten dobry pies","tego dobrego psa"],["ten dobry tata","tego dobrego tatę"],["ta dobra kawa","tę dobrą kawę"],["to dobre piwo","to dobre piwo"],["мн. мужско-личное","tych dobrych lekarzy"],["мн. немужско-личное","te dobre kawy"]],
  exc:[["pieniądze","pieniądze","не мужско-личное: mam pieniądze"],["ręka","rękę",""],["pani","panią","особая форма; -ą бывает и при адъективном склонении: królową"],["ta","tę","литературная норма; в речи слышно tą"]],
  pit:["<b>Как выбрать форму.</b> В единственном числе проверь род: мужское неодушевлённое и среднее совпадают с именительным (<span class='pl'>widzę dom, auto</span>), мужское одушевлённое - с родительным (<span class='pl'>widzę psa</span>), кроме многих мужских на <span class='pl'>-a</span>: у них <span class='pl'>-ę</span>, как у многих женских; особо запомни sędziego и królową, а прилагательное мужское (<span class='pl'>widzę mojego tatę, kolegę</span>), женское на <span class='pl'>-a</span> обычно получает <span class='pl'>-ę</span> (<span class='pl'>widzę kawę</span>), при склонении по образцу прилагательного - <span class='pl'>-ą</span> (<span class='pl'>widzę teściową</span>). Во множественном мужско-личные формы совпадают с родительным (<span class='pl'>widzę studentów</span>); всё остальное, включая животных, - с именительным (<span class='pl'>widzę psy, książki</span>).",
  "<b>Числительные рядом.</b> <span class='pl'>dwa soki</span>, не <span class='pl'>dwa soka</span>. Ошибку легко пропустить, когда слова похожи на русские.",
  "<b>Беспредложное прямое дополнение при отрицании.</b> <span class='pl'>Mam bilet → nie mam biletu.</span> При отрицании сказуемого прямое дополнение в Biernik обычно переходит в Dopełniacz. Обстоятельство длительности сохраняет падеж: <span class='pl'>Nie pracuję całą dobę</span>. Дополнение остаётся в Biernik, если <span class='pl'>nie</span> отрицает не глагол, а отдельное слово: <span class='pl'>Widziałem nie Annę, a Marię</span>.",
  "<b>Одушевлённость работает только в мужском единственном.</b> Во множественном граница проходит иначе: <span class='pl'>widzę psy</span> (животные - как неодушевлённые), но <span class='pl'>widzę panów</span>.",
  "<b>В пространственных сочетаниях na / w + винительный = направление</b>, + предложный = положение. <span class='pl'>Idę na pocztę</span> ↔ <span class='pl'>jestem na poczcie</span>. Одна пара предлогов, два падежа, разный смысл.",
  "<b>Глаголы, у которых польское и русское управление различается:</b> <span class='pl'>czekam na autobus</span> (жду автобус), <span class='pl'>proszę o rachunek</span> (прошу счёт), <span class='pl'>pytam o cenę</span> («спрашиваю о цене», польское <span class='pl'>o</span> с винительным, русское «о» с предложным).",
  "<b>Часть неодушевлённых ведёт себя как одушевлённые.</b> У некоторых существительных это нормативная форма, например <span class='pl'>gram w tenisa, kup papierosa</span>. У других встречаются варианты: <span class='pl'>mam laptop / laptopa</span>. Регистр зависит от конкретного слова. Закрытого списка нет: такие слова набираются вместе с лексикой."],
  sent:[["Poproszę kawę i dwie bułki.","Мне, пожалуйста, кофе и две булки."],["Czekam na autobus już dziesięć minut.","Жду автобус уже десять минут."],["Idę na pocztę, a potem do apteki.","Иду на почту, а потом в аптеку."],["Mam czas w środę wieczorem.","У меня есть время в среду вечером."],["Widzę tego pana codziennie.","Вижу этого пана каждый день."]],
  trap:"Само окончание <span class='pl'>-ę</span> у тебя стоит с первого блока. Ошибки идут не отсюда, а из соседних клеток: числительные, отрицание, глагольное управление."
},
{
  id:"dop", name:"Dopełniacz", ru:"Родительный", q:"kogo? czego?",
  use:["При отрицании глагола прямое дополнение в винительном обычно переходит в родительный: <span class='pl'>mam czas → nie mam czasu</span>. Для базового польского применяй это правило автоматически.","Отсутствие: <span class='pl'>nie ma mleka</span>.","При большинстве количественных числительных, когда вся группа стоит в именительном или винительном: <span class='pl'>pięć biletów, jedenaście biletów, dwadzieścia jeden biletów, dwadzieścia pięć biletów</span>. В роли подлежащего, с немужско-личным существительным, составные числительные, последний член которых <span class='pl'>dwa, trzy, cztery</span> (кроме 12-14), требуют именительного множественного: <span class='pl'>dwadzieścia dwa bilety</span>. Также родительный нужен после слов <span class='pl'>dużo, mało, kilka, trochę, ile</span>: <span class='pl'>dużo czasu, kilka osób</span>.","Принадлежность: <span class='pl'>dom mojego brata</span>.","Дата: <span class='pl'>trzeciego maja</span>.","Глаголы: <span class='pl'>szukać, słuchać, uczyć się, potrzebować, bać się, używać, życzyć</span>.","Часть вместо целого: <span class='pl'>kup chleba, nalej wody, daj herbaty, pożycz mi pieniędzy</span> - против <span class='pl'>kup chleb</span> «купи хлеб». Здесь русская модель «купи хлеба / купи хлеб» часто даёт полезную опору."],
  preps:"do, od, z (откуда), bez, dla, u, obok, koło, naprzeciwko, oprócz, według, podczas, wśród, zamiast",
  sg:[
    {l:"муж. одушевл.", f:[{a:"pan",b:"pan|a"},{a:"brat",b:"brat|a"},{a:"pies",b:"ps|a"}], n:"обычно -a; редкие исключения учат по словарю", ref:"подводные-камни", refLabel:"Открыть пояснение"},
    {l:"муж. неодуш.: ориентиры для -a", f:[{a:"chleb",b:"chleb|a"},{a:"ser",b:"ser|a"},{a:"Kraków",b:"Krak|ow|a"},{a:"styczeń",b:"styczni|a"}], n:"-a часто встречается у частей тела, инструментов, посуды, мер, месяцев и польских городов; chleb, ser и другие отдельные слова учи готовой парой", ref:"dopelnienie-a", rowRef:"dopelnienie-a", refLabel:"Открыть ориентир"},
    {l:"муж. неодуш.: ориентиры для -u", f:[{a:"czas",b:"czas|u"},{a:"cukier",b:"cukr|u"},{a:"tłum",b:"tłum|u"},{a:"autobus",b:"autobus|u"},{a:"Londyn",b:"Londyn|u"}], n:"-u часто встречается у абстрактных, вещественных и собирательных слов, многих заимствований и иностранных городов; это ориентир, не правило", ref:"dopelnienie-u", rowRef:"dopelnienie-u", refLabel:"Открыть ориентир"},
    {l:"слова, форму которых учим целиком", f:[{a:"sklep",b:"sklep|u"},{a:"dom",b:"dom|u"},{a:"bank",b:"bank|u"},{a:"sok",b:"sok|u"},{a:"telefon",b:"telefon|u"}], n:"надёжного алгоритма нет: запоминай слово вместе с формой - do sklepu, do domu, bez telefonu", ref:"dopelnienie-a-u", rowRef:"dopelnienie-a-u", refLabel:"Открыть список"},
    {l:"женский", f:[{a:"kawa",b:"kaw|y"},{a:"woda",b:"wod|y"},{a:"książka",b:"książk|i"},{a:"noc",b:"noc|y"},{a:"sól",b:"sol|i"}], n:"-i после k, g и мягких · -y после остальных"},
    {l:"муж. на -a", f:[{a:"tata",b:"tat|y"},{a:"kolega",b:"koleg|i"},{a:"mężczyzna",b:"mężczyzn|y"},{a:"kierowca",b:"kierowc|y"}], n:"как женские: -y, после k, g -i. Прилагательное мужское: tego dobrego taty"},
    {l:"средний", f:[{a:"mleko",b:"mlek|a"},{a:"piwo",b:"piw|a"},{a:"okno",b:"okn|a"}], n:"-a"}
  ],
  pl:[
    {l:"мужской", f:[{a:"bilety",b:"bilet|ów"},{a:"domy",b:"dom|ów"},{a:"lekarze",b:"lekarz|y"},{a:"nauczyciele",b:"nauczyciel|i"},{a:"konie",b:"kon|i"}], n:"Частое -ów, в том числе plac → placów. Встречаются -y (lekarz → lekarzy) и -i (nauczyciel → nauczycieli). Последней буквы для выбора мало."},
    {l:"муж. на -a", f:[{a:"tatowie",b:"tat|ów"},{a:"koledzy",b:"koleg|ów"},{a:"kierowcy",b:"kierowc|ów"},{a:"mężczyźni",b:"mężczyzn|"}], n:"как мужские: -ów; mężczyzna - без окончания: mężczyzn"},
    {l:"женский", f:[{a:"kawy",b:"kaw|"},{a:"książki",b:"książek|"},{a:"restauracje",b:"restauracj|i"},{a:"noce",b:"noc|y"}], n:"нулевое окончание, часто со вставной гласной; -i у слов на -ja, -ia, -ść"},
    {l:"средний", f:[{a:"piwa",b:"piw|"},{a:"okna",b:"okien|"},{a:"mieszkania",b:"mieszkań|"},{a:"muzea",b:"muze|ów"}], n:"нулевое; у слов на -um → -ów"}
  ],
  agree:[["ten dobry chleb","tego dobrego chleba"],["ten dobry tata","tego dobrego taty"],["ta dobra kawa","tej dobrej kawy"],["to dobre piwo","tego dobrego piwa"],["мн. любое","tych dobrych ludzi / tych dobrych kaw"]],
  exc:[["ręka","rąk","мн. ч."],["rok","lat","мн. ч."],["człowiek","ludzi","мн. ч."],["pieniądze","pieniędzy",""],["dziecko","dzieci",""],["tydzień","tygodnia",""],["muzeum","muzeum / muzeów","ед. ч. не склоняется, мн. - склоняется"]]  ,
  pit:["<b>Как выбрать форму.</b> Сначала род: женский обычно получает <span class='pl'>-y/-i</span>, средний - <span class='pl'>-a</span>, мужское одушевлённое обычно - <span class='pl'>-a</span>. Редкие исключения вроде <span class='pl'>wołu</span> проверяй по словарю. Главная развилка остаётся у мужских неодушевлённых: там возможны <span class='pl'>-a</span> и <span class='pl'>-u</span>, а абсолютно надёжного правила нет. Используй смысловые тенденции, но проверяй форму по словарю и учи в готовой паре: <span class='pl'>do sklepu, bez chleba</span>.",
  "<b>-a или -u у неодушевлённых.</b> <span class='pl'>-a</span> часто встречается у названий частей тела, инструментов, посуды, месяцев и польских городов: <span class='pl'>nosa, noża, talerza, marca, Krakowa</span>. <span class='pl'>-u</span> часто получают абстрактные, вещественные, собирательные слова, многие заимствования и иностранные города: <span class='pl'>czasu, cukru, tłumu, autobusu, Londynu</span>. Это ориентиры, а не жёсткое правило.",
  "<b>При отрицании винительное дополнение обычно переходит в родительный.</b> «Не вижу Анну» → <span class='pl'>nie widzę Anny</span>. «Не люблю кофе» → <span class='pl'>nie lubię kawy</span>.",
  "<b>Беглая гласная во множественном.</b> <span class='pl'>książka → książek</span>, <span class='pl'>okno → okien</span>, <span class='pl'>matka → matek</span>. Окончания нет, зато в основу влезает <span class='pl'>e</span>.",
  "<b>После количественных слов.</b> <span class='pl'>pięć biletów, dużo ludzi, mało czasu, kilka minut</span> - здесь русская модель работает, интуиция не мешает. Какие именно числительные требуют родительного, а какие нет (<span class='pl'>dwadzieścia dwa domy</span>, но <span class='pl'>dwadzieścia pięć domów</span>), - во вкладке «Числительные».",
  "<b><span class='pl'>Nie ma</span> - безличное.</b> Формы «его нет» не существует как <span class='pl'>on nie ma</span>: это значит «у него нет». «Его нет дома» → <span class='pl'>nie ma go w domu</span>."],
  sent:[["Nie mam dzisiaj czasu.","У меня сегодня нет времени."],["W sklepie nie ma świeżego chleba.","В магазине нет свежего хлеба."],["Szukam apteki, która jest otwarta.","Ищу аптеку, которая открыта."],["To jest samochód mojego brata.","Это машина моего брата."],["Wracam z pracy do domu około szóstej.","Возвращаюсь с работы домой около шести."]],
  trap:"Сравни: <span class='pl'>Czytam książkę → Nie czytam książki</span> (Biernik → Dopełniacz), <span class='pl'>Pomagam bratu → Nie pomagam bratu</span> (Celownik сохраняется), <span class='pl'>Śpię → Nie śpię</span> (дополнения нет)."
},
{
  id:"cel", name:"Celownik", ru:"Дательный", q:"komu? czemu?",
  use:["Глаголы с зависимым словом в дательном: <span class='pl'>dawać, mówić, pomagać, dziękować, ufać, wierzyć, przeszkadzać, kupować</span>.","Состояние и оценка с дательным: <span class='pl'>jest mi zimno, podoba mi się, brakuje mi, przykro mi, chce mi się, wydaje mi się, udało mi się</span>."],
  preps:"dzięki, przeciwko, wbrew, ku",
  sg:[
    {l:"мужской", f:[{a:"student",b:"student|owi"},{a:"lekarz",b:"lekarz|owi"},{a:"sąsiad",b:"sąsiad|owi"}], n:"-owi - основной вариант"},
    {l:"мужской: частые формы на -u", f:[{a:"pan",b:"pan|u"},{a:"brat",b:"brat|u"},{a:"ojciec",b:"ojc|u"},{a:"chłop",b:"chłop|u"},{a:"chłopiec",b:"chłopc|u"},{a:"ksiądz",b:"księdz|u"},{a:"pies",b:"ps|u"},{a:"kot",b:"kot|u"},{a:"lew",b:"lw|u"},{a:"diabeł",b:"diabł|u"},{a:"świat",b:"świat|u"},{a:"Bóg",b:"Bog|u"}], n:"список учат готовым: здесь -u основная форма, а -owi обычно ошибка (pies → psu). Вне списка бывает вариативность: kat → katowi / katu", ref:"celownik-u", rowRef:"celownik-u", refLabel:"Открыть список"},
    {l:"женский: твёрдая основа → -e", f:[{a:"kobieta",b:"kobie|ci|e"},{a:"siostra",b:"sios|trz|e"},{a:"mama",b:"ma|mi|e"},{a:"koleżanka",b:"koleżan|c|e"}], n:"с чередованием согласной; форма совпадает с предложным"},
    {l:"женский: мягкая основа → -i / -y", f:[{a:"pani",b:"pan|i"},{a:"ulica",b:"ulic|y"},{a:"praca",b:"prac|y"},{a:"ziemia",b:"ziem|i"}], n:"после мягких и исторически мягких; форма совпадает с предложным"},
    {l:"муж. на -a", f:[{a:"tata",b:"ta|ci|e"},{a:"kolega",b:"kole|dz|e"},{a:"mężczyzna",b:"mężczy|źni|e"},{a:"kierowca",b:"kierowc|y"}], n:"как женские, а не -owi: tacie, koledze. Прилагательное мужское: temu dobremu tacie"},
    {l:"средний", f:[{a:"dziecko",b:"dzieck|u"},{a:"okno",b:"okn|u"}], n:"-u"}
  ],
  pl:[{l:"все роды", f:[{a:"studenci",b:"student|om"},{a:"kobiety",b:"kobiet|om"},{a:"dzieci",b:"dzieci|om"},{a:"panowie",b:"pan|om"},{a:"lekarze",b:"lekarz|om"},{a:"sąsiedzi",b:"sąsiad|om"},{a:"domy",b:"dom|om"},{a:"kawy",b:"kaw|om"},{a:"okna",b:"okn|om"},{a:"nauczyciele",b:"nauczyciel|om"},{a:"bilety",b:"bilet|om"},{a:"psy",b:"ps|om"},{a:"ulice",b:"ulic|om"}], n:"-om, без вариантов"}],
  agree:[["ten dobry student","temu dobremu studentowi"],["ten dobry tata","temu dobremu tacie"],["ta dobra kobieta","tej dobrej kobiecie"],["to dobre dziecko","temu dobremu dziecku"],["мн. любое","tym dobrym ludziom"]],
  exc:[["ja","mi / mnie","mi - краткая, mnie - под ударением или после предлога: dzięki mnie"],["ty","ci / tobie",""],["on","mu / jemu / niemu","niemu - только после предлога"]],
  pit:["<b>Как выбрать окончание.</b> Мужское обычно получает <span class='pl'>-owi</span>; небольшой список частых слов - <span class='pl'>-u</span> (<span class='pl'>panu, bratu, ojcu, psu</span>). Средний род получает <span class='pl'>-u</span>. У женского твёрдая основа обычно даёт <span class='pl'>-e</span> с чередованием (<span class='pl'>kobiecie, koleżance</span>), мягкая - <span class='pl'>-i/-y</span> (<span class='pl'>pani, ulicy</span>). Во множественном у существительных обычного именного склонения <span class='pl'>-om</span>; ср. адъективное склонение: <span class='pl'>złotym</span>.",
  "<b><span class='pl'>Dziękuję ci</span> - дательный.</b> Русское «благодарю тебя» - винительный. Системный сдвиг, ловится только заучиванием: <span class='pl'>dziękuję panu, dziękuję pani</span>.",
  "<b><span class='pl'>Podoba mi się ta kawa</span>.</b> То, что нравится, здесь подлежащее в именительном. <span class='pl'>Lubić</span> - устойчивая симпатия или «любить что-то»: <span class='pl'>Lubię kawę</span>. <span class='pl'>Podobać się</span> - производить хорошее впечатление, казаться удачным: <span class='pl'>Podoba mi się ta sukienka, ten pomysł, Warszawa</span>.",
  "<b>Короткие формы <span class='pl'>mi, ci, mu</span> не ставятся в начало фразы и не идут после предлога.</b> В начале - <span class='pl'>Mnie się to nie podoba</span>. После предлога - <span class='pl'>dzięki tobie</span>, не <span class='pl'>dzięki ci</span>.",
  "<b>Безличные с <span class='pl'>mi</span> - целый пласт бытовой речи.</b> <span class='pl'>Jest mi zimno / gorąco / smutno / miło / głupio</span>. Русский строит это через «мне» тоже, так что конструкция знакомая - но список выражений надо набрать."],
  sent:[["Dziękuję panu bardzo.","Большое вам спасибо."],["Jest mi zimno, zamknę okno.","Мне холодно, закрою окно."],["Podoba mi się ta restauracja.","Мне нравится этот ресторан."],["Brakuje mi czasu na wszystko.","Мне не хватает времени на всё."],["Pomagam sąsiadce z zakupami.","Помогаю соседке с покупками."]],
  trap:"Самый лёгкий падеж для тебя: русское «мне» помогает понять роль адресата, но управление надо сверять по глаголу. Главное - не забыть, что после <span class='pl'>dziękować</span> идёт он, а не винительный."
},
{
  id:"narz", name:"Narzędnik", ru:"Творительный", q:"kim? czym?",
  use:["Профессия и роль после <span class='pl'>być, zostać, zostawać</span>: <span class='pl'>jestem programistą</span>.","Орудие: <span class='pl'>piszę długopisem</span>.","Транспорт: <span class='pl'>jadę autobusem</span> - без предлога.","Совместность: <span class='pl'>kawa z mlekiem, idę z bratem</span>.","Глаголы: <span class='pl'>interesować się, zajmować się, opiekować się</span> + творительный."],
  preps:"z (с кем/чем); nad, pod, przed, za, między, poza - в пространственном значении «где»",
  sg:[
    {l:"муж. и средний", f:[{a:"autobus",b:"autobus|em"},{a:"brat",b:"brat|em"},{a:"piwo",b:"piw|em"},{a:"pociąg",b:"pocią|gi|em"},{a:"mleko",b:"mle|ki|em"},{a:"lekarz",b:"lekarz|em"},{a:"dziecko",b:"dziec|ki|em"}], n:"-em; после k, g вставляется i: -kiem, -giem"},
    {l:"женский", f:[{a:"kawa",b:"kaw|ą"},{a:"woda",b:"wod|ą"},{a:"pani",b:"pani|ą"},{a:"noc",b:"noc|ą"},{a:"książka",b:"książk|ą"},{a:"ulica",b:"ulic|ą"}], n:"-ą, одна форма на всё"},
    {l:"муж. на -a", f:[{a:"tata",b:"tat|ą"},{a:"kolega",b:"koleg|ą"},{a:"mężczyzna",b:"mężczyzn|ą"},{a:"kierowca",b:"kierowc|ą"}], n:"-ą, как у женских, а не -em. Прилагательное мужское: z tym dobrym kolegą"}
  ],
  pl:[
    {l:"все роды: регулярно", f:[{a:"bilety",b:"bilet|ami"},{a:"kawy",b:"kaw|ami"},{a:"studenci",b:"student|ami"},{a:"domy",b:"dom|ami"},{a:"okna",b:"okn|ami"},{a:"ulice",b:"ulic|ami"}], n:"-ami"},
    {l:"частые формы на -mi", f:[{a:"ludzie",b:"ludź|mi"},{a:"dzieci",b:"dzieć|mi"},{a:"pieniądze",b:"pieniędz|mi"},{a:"goście",b:"gość|mi"},{a:"bracia",b:"brać|mi"},{a:"konie",b:"koń|mi"},{a:"przyjaciele",b:"przyjaciół|mi"}], n:"семь форм из учебной таблицы; список не исчерпывающий", ref:"narzednik-mi", rowRef:"narzednik-mi", refLabel:"Открыть список"}
  ],
  agree:[["ten dobry lekarz","tym dobrym lekarzem"],["ten dobry kolega","tym dobrym kolegą"],["ta dobra kawa","tą dobrą kawą"],["to dobre piwo","tym dobrym piwem"],["мн. любое","tymi dobrymi ludźmi"]],
  exc:[["ja / ty","mną / tobą",""],["on / ona","nim / nią","после предлога: z nim, z nią"],["my / wy","nami / wami",""]],
  pit:["<b>Как выбрать окончание.</b> В единственном мужской и средний род обычно получают <span class='pl'>-em</span>, после <span class='pl'>k/g</span> добавляется <span class='pl'>-iem</span>: <span class='pl'>bokiem, rogiem</span>; женский род получает <span class='pl'>-ą</span>. Во множественном основной вариант - <span class='pl'>-ami</span>, а формы на <span class='pl'>-mi</span> составляют небольшой список: <span class='pl'>dziećmi, ludźmi, gośćmi</span>.",
  "<b>Профессия после <span class='pl'>jestem</span>: <span class='pl'>Jestem programistą</span>.</b> В русском «я программист» именительный, и рука ставит именительный автоматически. В этой конструкции название профессии ставят в творительном. Сравни с именительным: <span class='pl'>To jest programista</span>.",
  "<b>Но прилагательное после <span class='pl'>być</span> остаётся в именительном.</b> <span class='pl'>Jestem zmęczony</span> ✅, <span class='pl'>jestem lekarzem</span> ✅, вместе - <span class='pl'>jestem dobrym lekarzem</span>. Безличный инфинитив образует другую конструкцию: <span class='pl'>Trzeba być ostrożnym</span>.",
  "<b>У предлога <span class='pl'>z</span> падеж зависит от значения.</b> <span class='pl'>z Warszawy</span> (родительный) означает «из Варшавы», а <span class='pl'>z bratem</span> (творительный) означает «с братом». В <span class='pl'>Czekałem z godzinę</span> отдельное <span class='pl'>z</span> означает «примерно»: «Я ждал около часа».",
  "<b>В этих сочетаниях со средством передвижения предлог не нужен.</b> <span class='pl'>Jadę autobusem, tramwajem, samochodem, pociągiem</span>. Русское «на автобусе» тянет вставить <span class='pl'>na</span> - это ошибка.",
  "<b>В пространственных сочетаниях <span class='pl'>przed / nad / pod / za / między</span> + творительный = где, + винительный = куда.</b> <span class='pl'>Stoję przed domem</span> ↔ <span class='pl'>idę przed dom</span>.",
  "<b>Связка <span class='pl'>to</span> отменяет творительный.</b> <span class='pl'>Anna jest lekarką</span>, но <span class='pl'>Anna to lekarka</span> - после <span class='pl'>to</span> обе части стоят в именительном: <span class='pl'>Warszawa to stolica Polski</span>. Вариант с <span class='pl'>to</span> звучит определительно, «это и есть»; вариант с <span class='pl'>być</span> нейтрален. Смешивать модели нельзя: <span class='pl'>Anna to lekarką</span> - ошибка."],
  sent:[["Jestem programistą, pracuję zdalnie.","Я программист, работаю удалённо."],["Jadę tramwajem do pracy.","Еду на трамвае на работу."],["Poproszę kawę z mlekiem.","Мне, пожалуйста, кофе с молоком."],["Spotykamy się przed sklepem o piątej.","Встречаемся перед магазином в пять."],["Moja siostra jest lekarką.","Моя сестра - врач."]],
  trap:"Здесь ошибка не в окончании, а в самом решении поставить падеж. Окончания <span class='pl'>-em / -ą</span> простые, чередований почти нет. Вся сложность - вспомнить, что в конструкции <span class='pl'>Jestem lekarzem</span> название профессии стоит в творительном."
},
{
  id:"miej", name:"Miejscownik", ru:"Предложный", q:"o kim? o czym? gdzie?",
  use:["Место: <span class='pl'>w sklepie, na poczcie, przy oknie</span>.","Тема: <span class='pl'>rozmawiamy o pracy</span>.","Время по часам: <span class='pl'>o piątej</span>; отдельно <span class='pl'>o wpół do ósmej</span> (после <span class='pl'>do</span> родительный).","После чего-то: <span class='pl'>po pracy, po obiedzie</span>."],
  preps:"только w, na, o, po, przy - без предлога не встречается никогда",
  sg:[
    {l:"муж./ср.: твёрдая основа → -e", f:[{a:"sklep",b:"skle|pi|e"},{a:"stół",b:"sto|l|e"},{a:"obiad",b:"obie|dzi|e"},{a:"miasto",b:"mie|ści|e"},{a:"Kraków",b:"Krako|wi|e"},{a:"teatr",b:"tea|trz|e"}], n:"кроме основ на k, g, ch; перед -e согласная обязательно чередуется"},
    {l:"муж./ср.: k, g, ch → -u", f:[{a:"parking",b:"parking|u"},{a:"brzeg",b:"brzeg|u"},{a:"dach",b:"dach|u"},{a:"biurko",b:"biurk|u"},{a:"mleko",b:"mlek|u"}], n:"без чередования конечной согласной"},
    {l:"муж./ср.: мягкая основа → -u", f:[{a:"pokój",b:"pokoj|u"},{a:"hotel",b:"hotel|u"},{a:"lekarz",b:"lekarz|u"},{a:"miesiąc",b:"miesiąc|u"}], n:"также после исторически мягких: rz, sz, ż, cz, c, dz, l, j"},
    {l:"жен. → -e", f:[{a:"kawa",b:"ka|wi|e"},{a:"woda",b:"wo|dzi|e"},{a:"szkoła",b:"szko|l|e"},{a:"książka",b:"książ|c|e"},{a:"apteka",b:"apte|c|e"},{a:"droga",b:"dro|dz|e"}], n:"с чередованием - тем же, что в белорусском"},
    {l:"жен. → -y / -i", f:[{a:"ulica",b:"ulic|y"},{a:"praca",b:"prac|y"},{a:"noc",b:"noc|y"},{a:"kuchnia",b:"kuchn|i"},{a:"sól",b:"sol|i"}], n:"после мягких и шипящих"},
    {l:"муж. на -a", f:[{a:"tata",b:"ta|ci|e"},{a:"kolega",b:"kole|dz|e"},{a:"mężczyzna",b:"mężczy|źni|e"},{a:"kierowca",b:"kierowc|y"}], n:"как женские, а не -u: o tacie, o koledze. Прилагательное мужское: o moim tacie"}
  ],
  pl:[{l:"почти все роды", f:[{a:"sklepy",b:"sklep|ach"},{a:"ulice",b:"ulic|ach"},{a:"miasta",b:"miast|ach"},{a:"dzieci",b:"dzieci|ach"},{a:"domy",b:"dom|ach"},{a:"restauracje",b:"restauracj|ach"},{a:"okna",b:"okn|ach"},{a:"pociągi",b:"pociąg|ach"},{a:"kawy",b:"kaw|ach"},{a:"psy",b:"ps|ach"},{a:"Niemcy",b:"Niem|czech"},{a:"Włochy",b:"Wło|szech"},{a:"Węgry",b:"Wę|grzech"}], n:"обычно -ach; важные традиционные исключения: w Niemczech, we Włoszech, na Węgrzech", ref:"miejscownik-wyjatki", rowRef:"miejscownik-wyjatki", refLabel:"Открыть список"}],
  agree:[["ten duży sklep","w tym dużym sklepie"],["mój dobry tata","o moim dobrym tacie"],["ta nowa praca","w tej nowej pracy"],["to małe miasto","w tym małym mieście"],["мн. любое","w tych dużych sklepach"]],
  exc:[["dom","w domu","не domie"],["syn","o synu",""],["pan","o panu",""],["państwo","o państwie / o państwu","о государстве / о супругах (форма мн. ч.)"],["muzeum","w muzeum","в ед. ч. не склоняется"],["ręka","w ręce / w ręku","обе формы живые"],["stół / ogród","na stole / w ogrodzie","ó → o"]],
  alt:[["t","ci","brat → o bracie"],["d","dzi","woda → w wodzie"],["st","ści","miasto → w mieście"],["sł","śl","krzesło → na krześle"],["ł","l","szkoła → w szkole"],["r","rz","teatr → w teatrze"],["k","c","apteka → w aptece"],["g","dz","droga → na drodze"],["ch","sz","mucha → o musze"],["n","ni","okno → w oknie"],["b p w m f","bi pi wi mi fi","sklep → w sklepie"],["s z","si zi","nos → o nosie"]],
  pit:["<b>Как выбрать между -e и -u.</b> Для мужского и среднего рода сначала найди конец основы. <span class='pl'>k, g, ch</span> или мягкая / исторически мягкая согласная обычно дают <span class='pl'>-u</span>: <span class='pl'>na parkingu, o lekarzu</span>. Многие другие твёрдые согласные дают <span class='pl'>-e</span> с чередованием: <span class='pl'>w sklepie, o obiedzie</span>. Формы <span class='pl'>w domu, o panu, o synu</span> запоминаются отдельно. У женского рода своя развилка: твёрдая основа обычно даёт <span class='pl'>-e</span>, мягкая - <span class='pl'>-i/-y</span>.",
  "<b>Белорусские чередования иногда помогают запомнить польскую форму.</b> <span class='pl'>у вадзе → w wodzie</span>, <span class='pl'>у хаце → w chacie</span>, <span class='pl'>у школе → w szkole</span>.",
  "<b>Отдельной развилки по одушевлённости нет.</b> В отличие от Biernik, формы <span class='pl'>o psie, o bracie, o stole</span> выбираются без противопоставления живого и неживого. Окончание зависит от рода и типа основы, а частые исключения вроде <span class='pl'>w domu</span> учат отдельно.",
  "<b>Чередование ó → o.</b> У многих слов <span class='pl'>ó</span> меняется на <span class='pl'>o</span> в косвенных формах: <span class='pl'>stół → na stole</span>, <span class='pl'>samochód → w samochodzie</span>, <span class='pl'>ogród → w ogrodzie</span>, <span class='pl'>pokój → w pokoju</span>. Конкретную основу лучше запоминать сразу вместе с формой.",
  "<b>Предлог не всегда совпадает с русским.</b> <span class='pl'>w pracy</span> (не «на»), <span class='pl'>na poczcie, na dworcu, na lotnisku, na stacji, na przystanku, na uniwersytecie, na ulicy, na wsi, na basenie</span>. Учить парой предлог+слово.",
  "<b>Без предлога падежа нет.</b> Если предлог не нужен - значит, и падеж другой. Это единственный такой падеж, используй как проверку."],
  sent:[["Mieszkam w Warszawie, na Mokotowie.","Живу в Варшаве, на Мокотове."],["Klucze są na stoliku przy drzwiach.","Ключи на столике у двери."],["Rozmawialiśmy o pracy i o pieniądzach.","Мы говорили о работе и о деньгах."],["Po obiedzie idę do sklepu.","После обеда иду в магазин."],["Spotkajmy się o piątej na dworcu.","Давай встретимся в пять на вокзале."]],
  trap:"Основные функции знакомы по русскому предложному, но предлоги не совпадают один в один: <span class='pl'>w pracy, po obiedzie</span>. После выбора польской конструкции остаётся подобрать окончание и учесть чередование; здесь белорусская модель иногда даёт полезную опору."
},
{
  id:"woł", name:"Wołacz", ru:"Звательный", q:"o!",
  use:["Обращение к незнакомому с титулом или именем: <span class='pl'>panie doktorze! pani Anno!</span>","С титулом: <span class='pl'>panie doktorze, panie kierowniku</span>.","В письме: <span class='pl'>Szanowny Panie, Droga Aniu</span>."],
  preps:"-",
  sg:[
    {l:"мужской: твёрдая основа → -e", f:[{a:"pan",b:"pa|ni|e"},{a:"Piotr",b:"Piot|rz|e"},{a:"Adam",b:"Ada|mi|e"},{a:"doktor",b:"dokto|rz|e"}], n:"кроме основ на k, g, ch; перед -e согласная обычно чередуется: n→ni, r→rz, m→mi"},
    {l:"мужской: k, g, ch → -u", f:[{a:"Marek",b:"Mark|u"},{a:"człowiek",b:"człowiek|u"},{a:"wróg",b:"wrog|u"},{a:"duch",b:"duch|u"}], n:"смотрим на конец основы: Marek → Marka, значит основа Mark-"},
    {l:"мужской: мягкая основа → -u", f:[{a:"lekarz",b:"lekarz|u"},{a:"Tomasz",b:"Tomasz|u"},{a:"nauczyciel",b:"nauczyciel|u"},{a:"gość",b:"gości|u"}], n:"также после исторически мягких: rz, sz, ż, cz, c, dz, l, j"},
    {l:"женский", f:[{a:"mama",b:"mam|o"},{a:"Anna",b:"Ann|o"},{a:"siostra",b:"siostr|o"}], n:"-o"},
    {l:"муж. на -a", f:[{a:"tata",b:"tat|o"},{a:"kolega",b:"koleg|o"},{a:"kierowca",b:"kierowc|o"}], n:"-o, как у женских: Tato! Kolego! Прилагательное мужское: kochany tato"},
    {l:"уменьшительные", f:[{a:"Kasia",b:"Kasi|u"},{a:"Ania",b:"Ani|u"},{a:"babcia",b:"babci|u"}], n:"-u"},
    {l:"средний / pani", f:[{a:"dziecko",b:"dziecko|"},{a:"pani",b:"pani|"}], n:"= именительный"}
  ],
  pl:[{l:"все роды", f:[{a:"panowie",b:"panowie|"},{a:"dzieci",b:"dzieci|"},{a:"studenci",b:"studenci|"},{a:"lekarze",b:"lekarze|"},{a:"sąsiedzi",b:"sąsiedzi|"},{a:"Polacy",b:"Polacy|"},{a:"nauczyciele",b:"nauczyciele|"},{a:"kobiety",b:"kobiety|"},{a:"koledzy",b:"koledzy|"},{a:"przyjaciele",b:"przyjaciele|"},{a:"kawy",b:"kawy|"},{a:"książki",b:"książki|"},{a:"okna",b:"okna|"}], n:"= именительный, всегда"}],
  agree:[["drogi Marek","drogi Marku"],["kochany tata","kochany tato"],["droga Anna","droga Anno"],["szanowni panowie","szanowni panowie"]],
  exc:[["syn","synu","твёрдая основа, но традиционное -u"],["Bóg","Boże","не Bogu"],["ojciec","ojcze",""],["chłopiec","chłopcze",""],["ksiądz","księże",""]],
  pit:["<b>Как выбрать между -e и -u.</b> Смотри не просто на последнюю букву, а на конец основы: <span class='pl'>Marek → Marka</span>, поэтому основа <span class='pl'>Mark-</span>. Если она заканчивается на <span class='pl'>k, g, ch</span> или мягкую / исторически мягкую согласную - обычно ставь <span class='pl'>-u</span>: <span class='pl'>Marku, lekarzu, nauczycielu</span>. После остальных твёрдых согласных обычно ставь <span class='pl'>-e</span> и учитывай чередование: <span class='pl'>panie, Piotrze, Adamie</span>. Формы <span class='pl'>synu, Boże, ojcze</span> запоминаются отдельно.",
  "<b>Ежедневная формула - и это не вокатив.</b> <span class='pl'>Przepraszam, proszę pani / proszę pana</span> - самое частое обращение к незнакомому, но <span class='pl'>pana, pani</span> здесь стоят не в звательном падеже: это застывший оборот. Звательный возможен и без имени или титула: Mamo! Примеры с титулом или именем: <span class='pl'>Panie doktorze! Pani Anno!</span>",
  "<b>Титул тоже идёт в вокатив.</b> <span class='pl'>Panie doktorze</span>, <span class='pl'>panie kierowniku</span>, <span class='pl'>pani doktor</span> (женский титул часто не склоняется).",
  "<b>В разговорной речи Wołacz конкурирует с Mianownik.</b> С личными именами возможны <span class='pl'>Kasiu!</span> и разговорное <span class='pl'>Kasia!</span>. Но в родственных обращениях, титулах и более официальной речи звательный очень продуктивен: <span class='pl'>Mamo!, Panie doktorze!, Drogi Marku!</span>.",
  "<b>В письмах с большой буквы:</b> <span class='pl'>Szanowna Pani, Drogi Marku, Dzień dobry, Panie Adamie</span>. Обращение выделяется запятой."],
  sent:[["Przepraszam, proszę pani!","Извините, пожалуйста!"],["Panie doktorze, boli mnie gardło.","Доктор, у меня болит горло."],["Mamo, gdzie są klucze?","Мама, где ключи?"],["Kasiu, zadzwoń do mnie.","Кася, позвони мне."]],
  trap:"В личных именах разговорная речь допускает именительный, но в титулах, родственных обращениях и формальной речи звательный остаётся живой нормой."
}
];

const CASE_PRACTICE = [
{
  id:"mian", title:"Именительный на месте",
  lead:"Собери подлежащее и именную часть сказуемого. Следи за родом и мужско-личным множественным числом.",
  tasks:[
    {id:"mian-1", prompt:"To są ___ dzieci.", options:["mój","moja","moje"], answers:["moje"], explanation:"Dzieci - немужско-личное множественное число, поэтому moje."},
    {id:"mian-2", prompt:"___ dobrzy studenci czekają przed salą. (ten)", answers:["Ci"], explanation:"Мужско-личная форма указательного ten во множественном числе - ci."},
    {id:"mian-3", prompt:"Państwo Kowalscy ___ już gotowi.", options:["był","była","byli","były"], answers:["byli"], explanation:"Państwo о смешанной группе согласуется как мужско-личное множественное число: byli."},
    {id:"mian-4", prompt:"To jest dobry ___ (nauczyciel).", answers:["nauczyciel"], explanation:"После to jest название человека остаётся в именительном: nauczyciel."},
    {id:"mian-5", prompt:"To są dobrzy ___ (lekarz).", answers:["lekarze"], explanation:"Словарная форма - lekarz. В именительном множественного числа: lekarze."},
    {id:"mian-6", prompt:"___ nowe książki leżą na stole. (ten)", answers:["Te"], explanation:"Книги образуют немужско-личное множественное число, поэтому используется te."},
    {id:"mian-7", prompt:"Moi ___ mieszkają w Gdańsku. (brat)", answers:["bracia"], explanation:"Brat → bracia - особая форма именительного множественного, которую нужно запомнить."},
    {id:"mian-8", prompt:"To są moi mili ___ (kolega).", answers:["koledzy"], explanation:"Мужское слово на -a склоняется как женское, но во множественном о мужчинах даёт мужско-личную форму: kolega → koledzy."},
    {id:"mian-9", prompt:"Moje ___ są jeszcze małe. (dziecko)", answers:["dzieci"], explanation:"Dziecko → dzieci - форма именительного множественного."},
    {id:"mian-10", prompt:"___ wysoka kobieta jest moją sąsiadką. (ten)", answers:["Ta"], explanation:"Женский род единственного числа: ta wysoka kobieta."},
    {id:"mian-11", prompt:"Na stole leży czerwone ___ (jabłko).", answers:["jabłko"], explanation:"Подлежащее среднего рода стоит в именительном: jabłko."},
    {id:"mian-12", prompt:"Moi rodzice bardzo mnie ___.", options:["kocha","kochają","kochasz"], answers:["kochają"], explanation:"Rodzice - множественное число, поэтому kochają."},
    {id:"mian-13", prompt:"To ___ moja nowa praca.", options:["jest","są","byli"], answers:["jest"], explanation:"Praca - единственное число: to jest praca."},
    {id:"mian-14", prompt:"___ książki są bardzo ciekawe. (ten)", answers:["Te"], explanation:"Немужско-личное множественное: te książki."},
    {id:"mian-15", prompt:"___ mężczyźni pracują w biurze. (młody)", answers:["Młodzi"], explanation:"Мужско-личный именительный множественного: młodzi mężczyźni."},
    {id:"mian-16", prompt:"Warszawa ___ stolicą Polski.", options:["jest","są","byli"], answers:["jest"], explanation:"Warszawa - существительное единственного числа."},
    {id:"mian-17", prompt:"To są dwa nowe ___. (okno)", answers:["okna"], explanation:"После dwa у среднего рода стоит именительный множественного: okna."},
    {id:"mian-18", prompt:"___ chłopiec czeka na autobus. (mały)", answers:["Mały"], explanation:"Подлежащее мужского рода: mały chłopiec."},
    {id:"mian-19", prompt:"Koty ___ pod kanapą.", options:["śpi","śpią","śpisz"], answers:["śpią"], explanation:"Koty - множественное число, поэтому śpią."},
    {id:"mian-text", prompt:"Представление на семейной встрече", passage:[
      "To jest mój ",{key:"a",answers:["brat"],hint:"brat",label:"форма слова brat"},". ",
      {key:"b",options:["Ta","Ten","To"],answers:["Ta"],label:"указательное местоимение"}," miła kobieta to jego żona. Ich dzieci ",
      {key:"c",options:["jest","są"],answers:["są"],label:"форма być"}," bardzo spokojne."
    ], explanation:"Brat и ta kobieta стоят в именительном; при dzieci нужна форма są."}
  ]
},
{
  id:"bier", title:"Вижу цель действия",
  lead:"Выбери форму прямого дополнения. Главная развилка - одушевлённость в единственном и мужско-личность во множественном.",
  tasks:[
    {id:"bier-1", prompt:"Widzę nowego ___ (student).", answers:["studenta"], explanation:"Мужское одушевлённое: винительный единственного совпадает с родительным - studenta."},
    {id:"bier-2", prompt:"Kupuję świeżą ___.", options:["kawa","kawę","kawy"], answers:["kawę"], explanation:"Женский винительный единственного обычно получает -ę: kawę."},
    {id:"bier-3", prompt:"Mam dwa ___.", options:["bilety","biletów","biletami"], answers:["bilety"], explanation:"Неодушевлённое мужское множественное: винительный совпадает с именительным - bilety."},
    {id:"bier-4", prompt:"Znam tych ___.", options:["lekarze","lekarzy","lekarzom"], answers:["lekarzy"], explanation:"Мужско-личный винительный множественного совпадает с родительным - lekarzy."},
    {id:"bier-5", prompt:"Widzę duży ___ (dom).", answers:["dom"], explanation:"Мужское неодушевлённое в винительном совпадает с именительным: widzę dom."},
    {id:"bier-6", prompt:"Widzę dwa małe ___ (pies).", answers:["psy"], explanation:"Во множественном животные относятся к немужско-личной группе, поэтому винительный совпадает с именительным: psy."},
    {id:"bier-7", prompt:"Znam nowych ___ (student).", answers:["studentów"], explanation:"Группа мужчин - мужско-личное множественное; винительный совпадает с родительным: studentów."},
    {id:"bier-8", prompt:"Nie kupuję świeżego ___ (chleb).", answers:["chleba"], explanation:"После отрицания прямое дополнение переходит из винительного в родительный: kupuję chleb → nie kupuję chleba."},
    {id:"bier-9", prompt:"Czytasz tę ciekawą ___? (książka)", answers:["książkę"], explanation:"Женский винительный единственного: książkę."},
    {id:"bier-10", prompt:"Kupujemy nowe ___ (auto, ед. ч.).", answers:["auto"], explanation:"Средний род в винительном совпадает с именительным: auto."},
    {id:"bier-11", prompt:"Znam twoją ___ (siostra).", answers:["siostrę"], explanation:"Женский винительный: siostrę."},
    {id:"bier-12", prompt:"Widzę wysokie ___ (drzewo, ед. ч.).", answers:["drzewo"], explanation:"Средний род единственного: widzę drzewo."},
    {id:"bier-13", prompt:"Oglądamy dobre ___ (film, мн. ч.).", answers:["filmy"], explanation:"Неодушевлённое множественное в винительном совпадает с именительным: filmy."},
    {id:"bier-14", prompt:"Spotykam moją ___ (mama).", answers:["mamę"], explanation:"Mama в винительном: mamę."},
    {id:"bier-15", prompt:"Widzę tego małego ___ (chłopiec).", answers:["chłopca"], explanation:"Мужское одушевлённое: chłopca."},
    {id:"bier-16", prompt:"Znasz wszystkie ___? (pytanie)", answers:["pytania"], explanation:"Немужско-личное множественное: wszystkie pytania."},
    {id:"bier-17", prompt:"Zapraszam naszych ___ (sąsiad).", answers:["sąsiadów"], explanation:"Мужско-личный винительный множественного совпадает с родительным: sąsiadów. Эта форма подходит и для смешанной группы."},
    {id:"bier-18", prompt:"Piję zimną ___.", options:["woda","wodę","wody"], answers:["wodę"], explanation:"Женский винительный: wodę."},
    {id:"bier-19", prompt:"Nie widzę tego ___ (pies).", answers:["psa"], explanation:"При отрицании глагола widzieć его дополнение переходит из винительного в родительный: Widzę tego psa → Nie widzę tego psa. У pies обе формы совпадают."},
    {id:"bier-text", prompt:"Покупки на ужин", passage:[
      "W sklepie kupuję świeżą ",{key:"a",answers:["rybę"],hint:"ryba",label:"форма слова ryba"},", dwa ",
      {key:"b",options:["pomidory","pomidorów","pomidorami"],answers:["pomidory"],label:"форма слова pomidor"}," i dobry ",
      {key:"c",options:["chleb","chleba","chlebem"],answers:["chleb"],label:"форма слова chleb"},"."
    ], explanation:"Ryba даёт -ę; неодушевлённые pomidory и chleb в винительном совпадают с именительным."}
  ]
},
{
  id:"dop", title:"Нет, из, до и около",
  lead:"Потренируй отрицание, количество и самые частые предлоги родительного падежа.",
  tasks:[
    {id:"dop-1", prompt:"Nie mam dziś ___.", options:["czas","czasu","czasem"], answers:["czasu"], explanation:"После отрицания nie mam прямое дополнение переходит в родительный: czasu."},
    {id:"dop-2", prompt:"Wracam z ___ (praca).", answers:["pracy"], explanation:"Z в значении «из» требует родительного; praca → pracy."},
    {id:"dop-3", prompt:"Szukamy ___ do mieszkania.", options:["klucze","kluczy","kluczami"], answers:["kluczy"], explanation:"Szukać управляет родительным падежом: szukać kluczy."},
    {id:"dop-4", prompt:"W sali nie ma pięciu ___.", options:["studentów","studentom","studentami"], answers:["studentów"], explanation:"Конструкция nie ma требует родительного: pięciu studentów. В другом падеже меняется и форма существительного: Pomagam pięciu studentom."},
    {id:"dop-5", prompt:"Nie ma dziś naszego ___ (nauczyciel).", answers:["nauczyciela"], explanation:"У мужских названий лиц в родительном обычно -a: nauczyciela."},
    {id:"dop-6", prompt:"Potrzebuję kilograma ___ (cukier).", answers:["cukru"], explanation:"Названия веществ часто получают -u: cukier → cukru."},
    {id:"dop-7", prompt:"Wracamy z ___ (Kraków).", answers:["Krakowa"], explanation:"У названия Kraków родительный единственного Krakowa: wracamy z Krakowa."},
    {id:"dop-8", prompt:"Wracamy z ___ (Londyn).", answers:["Londynu"], explanation:"У названия Londyn родительный единственного Londynu. Сравните Krakowa и Berlina с окончанием -a."},
    {id:"dop-9", prompt:"Idziemy do ___ (lekarz).", answers:["lekarza"], explanation:"Do требует родительного: do lekarza."},
    {id:"dop-10", prompt:"To jest samochód mojego ___ (ojciec).", answers:["ojca"], explanation:"Ojciec в родительном: ojca."},
    {id:"dop-11", prompt:"Nie piję ___ (mleko).", answers:["mleka"], explanation:"После отрицания: nie piję mleka."},
    {id:"dop-12", prompt:"Potrzebuję nowego ___ (telefon).", answers:["telefonu"], explanation:"Potrzebować требует родительного; telefon → telefonu."},
    {id:"dop-13", prompt:"Obok ___ stoi bank. (apteka)", answers:["apteki"], explanation:"Obok требует родительного: obok apteki."},
    {id:"dop-14", prompt:"Nie znam tych ___ (kobieta).", answers:["kobiet"], explanation:"Родительный множественного: kobiet."},
    {id:"dop-15", prompt:"Słucham polskiej ___.", options:["muzyka","muzyki","muzykę"], answers:["muzyki"], explanation:"Słuchać требует родительного: muzyki."},
    {id:"dop-16", prompt:"Bez ___ nie wychodzę z domu. (telefon)", answers:["telefonu"], explanation:"Bez + родительный: bez telefonu."},
    {id:"dop-17", prompt:"Ilu masz ___? (brat)", answers:["braci"], explanation:"В ilu braci существительное стоит в родительном множественного. С неисчисляемым словом возможен родительный единственного, например ile mleka?"},
    {id:"dop-18", prompt:"Kawa jest dla mojej ___. (mama)", answers:["mamy"], explanation:"Dla требует родительного: dla mamy."},
    {id:"dop-19", prompt:"Używam tego ___ (komputer).", answers:["komputera"], explanation:"Używać требует родительного: komputera."},
    {id:"dop-text", prompt:"Утро без привычных вещей", passage:[
      "Nie ma ",{key:"a",answers:["kawy"],hint:"kawa",label:"форма слова kawa"}," ani świeżego ",
      {key:"b",options:["chleb","chleba","chlebem"],answers:["chleba"],label:"форма слова chleb"},". Idę więc do ",
      {key:"c",options:["sklep","sklepu","sklepie"],answers:["sklepu"],label:"форма слова sklep"},"."
    ], explanation:"Nie ma требует родительного; do sklepu - направление к месту."}
  ]
},
{
  id:"cel", title:"Кому и чему",
  lead:"Адресат, помощь, благодарность и бытовые конструкции с mi, ci, mu.",
  tasks:[
    {id:"cel-1", prompt:"Pomagam starszej ___ (sąsiadka).", answers:["sąsiadce"], explanation:"Pomagać требует дательного; sąsiadka → sąsiadce с чередованием k → c."},
    {id:"cel-2", prompt:"Dziękuję ___ za pomoc.", options:["pan","pana","panu","panem"], answers:["panu"], explanation:"Dziękować требует дательного: dziękuję panu."},
    {id:"cel-3", prompt:"Kupiliśmy ___ prezenty.", options:["dzieci","dzieciom","dziećmi"], answers:["dzieciom"], explanation:"У dzieci в дательном множественного форма dzieciom. Окончание -om типично для этого падежа."},
    {id:"cel-4", prompt:"___ się ten film nie podoba. (письменная норма)", options:["Mnie","Mi","Mną"], answers:["Mnie"], explanation:"Тот, кому нравится, стоит в дательном, но в начале фразы работает только полная форма: Mnie się ten film nie podoba. В письменной норме краткое mi не ставят в начале предложения."},
    {id:"cel-5", prompt:"Daję książkę nowemu ___ (student).", answers:["studentowi"], explanation:"Основное мужское окончание дательного: -owi, studentowi."},
    {id:"cel-6", prompt:"Pomagam młodszemu ___ (brat).", answers:["bratu"], explanation:"Brat входит в небольшой список мужских слов с окончанием -u: bratu."},
    {id:"cel-7", prompt:"Przyglądam się małemu ___ (dziecko).", answers:["dziecku"], explanation:"У dziecko в дательном единственного окончание -u: dziecku."},
    {id:"cel-8", prompt:"Dzięki dobrej ___ mamy więcej czasu. (praca)", answers:["pracy"], explanation:"Dzięki требует дательного; мягкая или исторически мягкая женская основа получает -y/-i: pracy."},
    {id:"cel-9", prompt:"Dzwonię do mamy i ___ wszystko opowiadam.", options:["jej","ją","nią"], answers:["jej"], explanation:"Адресат действия стоит в дательном: opowiadam jej."},
    {id:"cel-10", prompt:"Życzę ci miłego ___. (dzień)", answers:["dnia"], explanation:"Życzyć komu? ci; чего? miłego dnia - родительный объекта пожелания."},
    {id:"cel-11", prompt:"Dajemy prezent naszej ___ (mama).", answers:["mamie"], explanation:"Женский дательный: mamie."},
    {id:"cel-12", prompt:"Czy możesz powiedzieć ___ prawdę? (ja)", answers:["mi"], explanation:"Powiedzieć komu? mi - дательный."},
    {id:"cel-13", prompt:"Lekarz pomaga choremu ___ (dziecko).", answers:["dziecku"], explanation:"Dziecko в дательном: dziecku."},
    {id:"cel-14", prompt:"Wierzę mojemu ___ (przyjaciel).", answers:["przyjacielowi"], explanation:"Wierzyć требует дательного: przyjacielowi."},
    {id:"cel-15", prompt:"___ człowiekowi trudno pomóc.", options:["Ten","Tego","Temu"], answers:["Temu"], explanation:"Pomóc komu? temu człowiekowi."},
    {id:"cel-16", prompt:"Przyglądamy się małym ___ (kot).", answers:["kotom"], explanation:"Дательный множественного обычно оканчивается на -om: kotom."},
    {id:"cel-17", prompt:"Nie ufam temu ___ (sprzedawca).", answers:["sprzedawcy"], explanation:"Ufać требует дательного; sprzedawca → sprzedawcy."},
    {id:"cel-18", prompt:"Rodzice kupili dzieciom nowe ___.", options:["rowery","rowerów","rowerami"], answers:["rowery"], explanation:"Dzieciom - дательный адресата; rowery - винительный прямого объекта."},
    {id:"cel-19", prompt:"Dzięki ___ za wiadomość.", options:["ty","tobie","ciebie"], answers:["tobie"], explanation:"Dzięki требует дательного: dzięki tobie."},
    {id:"cel-text", prompt:"Просьба о помощи", passage:[
      "Jest ",{key:"a",options:["ja","mi","mną"],answers:["mi"],label:"форма местоимения ja"}," zimno. Mówię o tym ",
      {key:"b",answers:["koledze"],hint:"kolega",label:"форма слова kolega"},", a on daje ",
      {key:"c",options:["mi","mnie","mną"],answers:["mi"],label:"форма местоимения ja"}," ciepłą kurtkę."
    ], explanation:"В нейтральной позиции после глагола используется краткая форма дательного: daje mi. Полное mnie требует смыслового ударения и отдельного контекста."}
  ]
},
{
  id:"narz", title:"С кем, чем и в какой роли",
  lead:"Профессия, средство передвижения, орудие и совместность с предлогом z.",
  tasks:[
    {id:"narz-1", prompt:"Moja siostra jest ___.", options:["lekarka","lekarki","lekarką"], answers:["lekarką"], explanation:"Название профессии после być ставится в творительном: jest lekarką."},
    {id:"narz-2", prompt:"Poproszę kawę z ___.", options:["mleko","mleka","mlekiem"], answers:["mlekiem"], explanation:"Z в значении совместности требует творительного: z mlekiem."},
    {id:"narz-3", prompt:"Codziennie jadę do pracy ___. (назовите транспорт одним словом)", options:["tramwaj","tramwajem","w tramwaju"], answers:["tramwajem"], explanation:"Транспорт выражается творительным без предлога: jadę tramwajem."},
    {id:"narz-4", prompt:"Piotr jest dobrym ___ (lekarz).", answers:["lekarzem"], explanation:"Существительное вместе с прилагательным уходит в творительный: dobrym lekarzem."},
    {id:"narz-5", prompt:"Jedziemy do Warszawy ___ (pociąg).", answers:["pociągiem"], explanation:"Основа pociąg- сохраняет g. В творительном единственного добавляем -iem: pociągiem."},
    {id:"narz-6", prompt:"Rozmawiam z nowymi ___ (student).", answers:["studentami"], explanation:"Основное окончание творительного множественного: -ami, studentami."},
    {id:"narz-7", prompt:"Idę do parku z ___ (dzieci).", answers:["dziećmi"], explanation:"Dzieci → dziećmi - одна из частых исключительных форм множественного на -mi."},
    {id:"narz-8", prompt:"Anna jest bardzo ___.", options:["zmęczona","zmęczoną","zmęczonej"], answers:["zmęczona"], explanation:"В личной конструкции Anna jest zmęczona прилагательное согласуется с подлежащим в именительном."},
    {id:"narz-9", prompt:"Kroję chleb ostrym ___ (nóż).", answers:["nożem"], explanation:"Орудие действия стоит в творительном: nożem."},
    {id:"narz-10", prompt:"Mieszkam z moim ___ (brat).", answers:["bratem"], explanation:"Z в значении «с» требует творительного: z bratem."},
    {id:"narz-11", prompt:"Rozmawiam z ciekawą ___ (kobieta).", answers:["kobietą"], explanation:"Женский творительный: kobietą."},
    {id:"narz-12", prompt:"Dziecko bawi się nową ___.", options:["zabawka","zabawki","zabawką"], answers:["zabawką"], explanation:"Предмет, которым ребёнок играет, здесь стоит в творительном: bawić się zabawką."},
    {id:"narz-13", prompt:"Jesteśmy dobrymi ___ (przyjaciel).", answers:["przyjaciółmi"], explanation:"Przyjaciel → przyjaciółmi - творительный множественного."},
    {id:"narz-14", prompt:"Piszę wiadomość ___ (długopis).", answers:["długopisem"], explanation:"Средство действия: długopisem."},
    {id:"narz-15", prompt:"Herbata z ___ jest za słodka. (cytryna)", answers:["cytryną"], explanation:"Z + творительный: z cytryną."},
    {id:"narz-16", prompt:"On jest moim starszym ___ (brat).", answers:["bratem"], explanation:"Именная часть с существительным после być стоит в творительном: bratem."},
    {id:"narz-17", prompt:"Jedziemy z naszymi ___ (dziecko).", answers:["dziećmi"], explanation:"Dzieci в творительном множественного: dziećmi."},
    {id:"narz-18", prompt:"Interesuję się polską ___.", options:["kultura","kultury","kulturą"], answers:["kulturą"], explanation:"Interesować się требует творительного: kulturą."},
    {id:"narz-19", prompt:"Idę na spacer z ___. (pies)", answers:["psem"], explanation:"Z psem - творительный от pies."},
    {id:"narz-text", prompt:"Первый день на новой работе", passage:[
      "Jestem ",{key:"a",answers:["programistą"],hint:"programista",label:"форма слова programista"},". Pracuję z doświadczoną ",
      {key:"b",options:["koleżanka","koleżanki","koleżanką"],answers:["koleżanką"],label:"форма слова koleżanka"}," i piszę notatki ",
      {key:"c",options:["ołówek","ołówka","ołówkiem"],answers:["ołówkiem"],label:"форма слова ołówek"},"."
    ], explanation:"Роль, совместность и орудие действия здесь требуют творительного."}
  ]
},
{
  id:"miej", title:"Где, о чём и после чего",
  lead:"Предложный всегда идёт с предлогом. Отработай место, тему разговора и время.",
  tasks:[
    {id:"miej-1", prompt:"Mieszkamy w ___ (Warszawa).", answers:["Warszawie"], explanation:"W + место требует предложного; Warszawa → Warszawie."},
    {id:"miej-2", prompt:"Rozmawiamy o nowej ___.", options:["praca","pracy","pracę"], answers:["pracy"], explanation:"O в значении темы требует предложного: o pracy."},
    {id:"miej-3", prompt:"Spotkajmy się na ___.", options:["dworzec","dworca","dworcu"], answers:["dworcu"], explanation:"Устойчиво: na dworcu. Основа на c получает -u."},
    {id:"miej-4", prompt:"Po ___ idę na spacer.", options:["obiad","obiadu","obiedzie"], answers:["obiedzie"], explanation:"Po в значении «после» требует предложного: po obiedzie."},
    {id:"miej-5", prompt:"Spotykamy się w małym ___ (sklep).", answers:["sklepie"], explanation:"У sklep местный падеж единственного sklepie. Окончание -e смягчает p, поэтому пишем pie."},
    {id:"miej-6", prompt:"Rozmawiamy o dobrym ___ (lekarz).", answers:["lekarzu"], explanation:"Исторически мягкая основа на rz получает -u: lekarzu."},
    {id:"miej-7", prompt:"Samochód stoi na dużym ___ (parking).", answers:["parkingu"], explanation:"У parking в предложном добавляется -u, основа сохраняется: na parkingu. Сравни próg → na progu, где ó чередуется с o."},
    {id:"miej-8", prompt:"Czytam o nowej ___ (książka).", answers:["książce"], explanation:"У женского слова твёрдая основа на k получает -e с чередованием k → c: książce."},
    {id:"miej-9", prompt:"Mieszkam przy ruchliwej ___ (ulica).", answers:["ulicy"], explanation:"Przy + предложный: przy ulicy."},
    {id:"miej-10", prompt:"Myślimy o przyszłym ___. (urlop)", answers:["urlopie"], explanation:"O + предложный; przyszły urlop → o przyszłym urlopie."},
    {id:"miej-11", prompt:"W ___ pracuje moja siostra. (szpital)", answers:["szpitalu"], explanation:"Мужское существительное szpital в предложном: w szpitalu."},
    {id:"miej-12", prompt:"Mówię o moich ___ (rodzic).", answers:["rodzicach"], explanation:"Предложный множественного: o rodzicach."},
    {id:"miej-13", prompt:"Po długim ___ wracam do domu. (spacer)", answers:["spacerze"], explanation:"Po «после» требует предложного: po spacerze."},
    {id:"miej-14", prompt:"Dzieci bawią się w dużym ___. (ogród)", answers:["ogrodzie"], explanation:"W + место требует предложного; ogród → ogrodzie."},
    {id:"miej-15", prompt:"Rozmawiamy o tym ___ (problem).", answers:["problemie"], explanation:"O + предложный: o problemie."},
    {id:"miej-16", prompt:"Na ___ leży komputer. (biurko)", answers:["biurku"], explanation:"Na + положение требует предложного: na biurku."},
    {id:"miej-17", prompt:"W zimnej ___ pływać nie chcę. (woda)", answers:["wodzie"], explanation:"W + предложный: w wodzie."},
    {id:"miej-18", prompt:"Czy rozmawiasz o swoich ___? (plan)", answers:["planach"], explanation:"Предложный множественного: o planach."},
    {id:"miej-19", prompt:"Po ___ idziemy na kawę. (praca)", answers:["pracy"], explanation:"Po + предложный: po pracy."},
    {id:"miej-text", prompt:"Встреча в городе", passage:[
      "O piątej jestem już w ",{key:"a",answers:["centrum"],hint:"centrum",label:"форма слова centrum"},". Czekam na ciebie przy ",
      {key:"b",options:["okno","okna","oknie"],answers:["oknie"],label:"форма слова okno"}," w małej ",
      {key:"c",options:["kawiarnia","kawiarni","kawiarnię"],answers:["kawiarni"],label:"форма слова kawiarnia"},"."
    ], explanation:"Centrum не изменяется в единственном числе; przy oknie и w kawiarni требуют предложного."}
  ]
},
{
  id:"woł", title:"Позвать и обратиться",
  lead:"Имена, родственные обращения и титулы - именно там звательный остаётся живым.",
  tasks:[
    {id:"wol-1", prompt:"Panie ___, boli mnie gardło. (doktor)", answers:["doktorze"], explanation:"Мужской титул после panie ставится в звательном: panie doktorze."},
    {id:"wol-2", prompt:"Droga ___, dziękuję za list. (Anna)", answers:["Anno"], explanation:"Женские имена на -a обычно получают -o: Anna → Anno."},
    {id:"wol-3", prompt:"Drogi ___, wszystkiego najlepszego! (Marek)", answers:["Marku"], explanation:"После k используется окончание -u: Marek → Marku."},
    {id:"wol-4", prompt:"___, gdzie są moje klucze? (mama)", answers:["Mamo"], explanation:"Mama → Mamo в прямом обращении."},
    {id:"wol-5", prompt:"Drogi ___, dziękuję za pomoc. (Tomasz)", answers:["Tomaszu"], explanation:"Основа заканчивается на исторически мягкую sz, поэтому используется -u: Tomasz → Tomaszu."},
    {id:"wol-6", prompt:"Panie ___, mam pytanie. (nauczyciel)", options:["nauczyciele","nauczycielu","nauczycielem"], answers:["nauczycielu"], explanation:"Основа на мягкую l получает -u: nauczyciel → nauczycielu."},
    {id:"wol-7", prompt:"___, proszę otworzyć podręcznik. (student, форма Wołacza)", options:["Student","Studencie","Studentu"], answers:["Studencie"], explanation:"У student звательный studencie: окончание -e и чередование t → ci на письме. У мужского слова на -a другая модель: poeta → poeto."},
    {id:"wol-8", prompt:"Mój ___, jestem z ciebie dumny. (syn)", answers:["synu"], explanation:"Syn → synu - традиционное исключение: несмотря на твёрдую основу, используется -u."},
    {id:"wol-9", prompt:"___, możesz mi pomóc? (Piotr)", answers:["Piotrze"], explanation:"Piotr → Piotrze в звательном."},
    {id:"wol-10", prompt:"Dzień dobry, pani ___. (Kowalska)", answers:["Kowalska"], explanation:"Женская фамилия в таком обращении обычно сохраняет форму именительного."},
    {id:"wol-11", prompt:"Drogi ___, gratuluję! (przyjaciel)", answers:["przyjacielu"], explanation:"Мягкая основа получает -u: przyjacielu."},
    {id:"wol-12", prompt:"___, proszę chwilę poczekać. (pan)", answers:["Panie"], explanation:"Pan → panie в прямом обращении."},
    {id:"wol-13", prompt:"Kochana ___, co u ciebie? (babcia)", answers:["Babciu"], explanation:"Babcia → Babciu в звательном."},
    {id:"wol-14", prompt:"Panie ___, jak dojść do dworca? (kierownik)", answers:["kierowniku"], explanation:"Титул kierownik в звательном: kierowniku."},
    {id:"wol-15", prompt:"___, nie zapomnij o spotkaniu! (Kasia)", answers:["Kasiu"], explanation:"Kasia → Kasiu в звательном."},
    {id:"wol-16", prompt:"Drogi ___, dawno się nie widzieliśmy. (Jan)", answers:["Janie"], explanation:"Jan → Janie в звательном."},
    {id:"wol-17", prompt:"___, chodź na obiad! (dziecko)", answers:["Dziecko"], explanation:"У слова dziecko звательный совпадает с именительным."},
    {id:"wol-18", prompt:"Pani ___, zapraszam do gabinetu. (Maria)", answers:["Mario"], explanation:"Maria → Mario в звательном."},
    {id:"wol-19", prompt:"Szanowny panie ___, dziękuję za odpowiedź. (Adam)", answers:["Adamie"], explanation:"Adam → Adamie в звательном."},
    {id:"wol-text", prompt:"Короткий разговор в приёмной", passage:[
      {key:"a",options:["Pan","Panie","Pana"],answers:["Panie"],label:"форма слова pan"}," doktorze, czy mogę wejść? - Chwileczkę, ",
      {key:"b",answers:["panie"],hint:"pan",label:"форма слова pan"}," Adamie. - Dobrze, panie ",
      {key:"c",options:["doktor","doktora","doktorze"],answers:["doktorze"],label:"форма слова doktor"},"."
    ], explanation:"В прямом обращении употребляем panie и звательную форму титула doktorze."}
  ]
}
];

const CASE_TEST = {
  title:"Итоговый тест: семь падежей",
  lead:"Двадцать пять ситуаций на падежные формы и согласование. Ответы откроются только после общей проверки.",
  tasks:[
    {id:"test-1", prompt:"To są ___ nowi sąsiedzi.", options:["te","ci","tych"], answers:["ci"], explanation:"Мужско-личный именительный: ci nowi sąsiedzi."},
    {id:"test-2", prompt:"Widzę twojego ___ (brat).", answers:["brata"], explanation:"Одушевлённый мужской винительный: brata."},
    {id:"test-3", prompt:"Nie znam tej ___ (kobieta).", answers:["kobiety"], explanation:"После отрицания biernik меняется на dopełniacz: kobiety."},
    {id:"test-4", prompt:"Daję książkę młodszemu ___.", options:["brat","brata","bratu","bratem"], answers:["bratu"], explanation:"Адресат действия стоит в дательном: bratu."},
    {id:"test-5", prompt:"Jedziemy nad morze ___.", options:["pociąg","pociągu","pociągiem"], answers:["pociągiem"], explanation:"Средство передвижения - творительный без предлога."},
    {id:"test-6", prompt:"Klucze leżą na ___.", options:["stół","stołu","stole","stołem"], answers:["stole"], explanation:"Где? na + предложный: na stole."},
    {id:"test-7", prompt:"Pani ___, proszę podpisać dokument. (Anna)", answers:["Anno"], explanation:"Прямое обращение по имени: Pani Anno."},
    {id:"test-8", prompt:"Kupuję trzy świeże ___.", options:["bułki","bułek","bułkami"], answers:["bułki"], explanation:"После 2–4 здесь винительный множественного, совпадающий с именительным: bułki."},
    {id:"test-9", prompt:"Potrzebujemy więcej ___.", options:["krzesła","krzeseł","krzesłom"], answers:["krzeseł"], explanation:"После więcej нужен родительный. Здесь считаем стулья: więcej krzeseł. С неисчисляемым словом возможно единственное: więcej wody."},
    {id:"test-10", prompt:"Czy możesz pomóc mojej ___? (siostra)", answers:["siostrze"], explanation:"Pomagać + дательный; siostra → siostrze."},
    {id:"test-11", prompt:"Od dziecka interesuję się dawną ___. (architektura)", options:["architektura","architektury","architekturą"], answers:["architekturą"], explanation:"Interesować się управляет творительным: architekturą."},
    {id:"test-12", prompt:"Myślę o naszych ___.", options:["wakacje","wakacji","wakacjach","wakacjami"], answers:["wakacjach"], explanation:"O + тема требует предложного множественного: wakacjach."},
    {id:"test-13", prompt:"Panie ___, proszę podejść. (Piotr)", answers:["Piotrze"], explanation:"Piotr → Piotrze в звательном."},
    {id:"test-14", prompt:"Moje dzieci ___ już w domu.", options:["jest","są","byli"], answers:["są"], explanation:"Подлежащее moje dzieci стоит в именительном множественного числа, поэтому сказуемое принимает форму są."},
    {id:"test-15", prompt:"Wracam z ___ późno wieczorem. (praca)", answers:["pracy"], explanation:"Z в значении «из» требует родительного: z pracy."},
    {id:"test-16", prompt:"Daję kwiaty mojej ___. (mama)", answers:["mamie"], explanation:"Адресат действия стоит в дательном: mamie."},
    {id:"test-17", prompt:"Idę do kina z moim ___ (brat).", answers:["bratem"], explanation:"Z в значении «с» требует творительного: z bratem."},
    {id:"test-18", prompt:"Rozmawiamy o nowym ___. (projekt)", answers:["projekcie"], explanation:"После rozmawiać тема выражается через o с предложным: o projekcie."},
    {id:"test-19", prompt:"Droga ___, wszystkiego najlepszego! (Kasia)", answers:["Kasiu"], explanation:"Kasia → Kasiu в звательном."},
    {id:"test-20", prompt:"Nie widzę żadnego ___ (samochód).", answers:["samochodu"], explanation:"В утвердительном Widzę samochód дополнение в винительном. При отрицании глагола оно переходит в родительный: Nie widzę żadnego samochodu."},
    {id:"test-21", prompt:"Kupuję dwie duże ___. (kawa)", answers:["kawy"], explanation:"После dwie используется форма, совпадающая с именительным множественного: kawy."},
    {id:"test-22", prompt:"Pomagamy naszym ___. (sąsiad)", answers:["sąsiadom"], explanation:"Pomagać требует дательного. По форме naszym здесь выбираем множественное число: sąsiadom."},
    {id:"test-23", prompt:"Piję herbatę z ___. (cytryna)", answers:["cytryną"], explanation:"Z + творительный: z cytryną."},
    {id:"test-24", prompt:"Na ___ stoi lampa. (biurko)", answers:["biurku"], explanation:"Na в значении места требует предложного: na biurku."},
    {id:"test-25", prompt:"___, proszę zamknąć drzwi. (pan)", answers:["Panie"], explanation:"Прямое обращение к мужчине: panie."}
  ]
};

const VERB_PRACTICE = [
{
  id:"conj", title:"Спряжение в живых фразах",
  lead:"Употреби глагол в настоящем времени. Лицо подсказывает подлежащее или помета в скобках.",
  tasks:[
    {id:"vconj-1", prompt:"Codziennie ___ po polsku. (pisać, ja)", answers:["piszę"], explanation:"Pisać: ja piszę, ty piszesz - I спряжение и чередование s → sz."},
    {id:"vconj-2", prompt:"Co teraz ___? (robić, ty)", options:["robisz","robisz się","robiszcie"], answers:["robisz"], explanation:"Robić относится ко II спряжению: ty robisz."},
    {id:"vconj-3", prompt:"Moi rodzice dużo ___. (pracować, oni)", answers:["pracują"], explanation:"-ować превращается в -uj-: oni pracują."},
    {id:"vconj-4", prompt:"My ___ już w domu. (być)", options:["jesteśmy","jesteście","są"], answers:["jesteśmy"], explanation:"Нерегулярная форма być для my - jesteśmy."},
    {id:"vconj-przygotowywac", prompt:"Co wieczór razem ___ kolację. (przygotowywać, my)", answers:["przygotowujemy"], explanation:"Отбрасываем только -ywać: przygotow|uj|emy. Przygotujemy - будущее от совершенного przygotować."},
    {id:"vconj-teraz-przygotowuje", prompt:"Teraz ___ prezentację, a jutro ją pokażę. (ja)", options:["przygotowuję","przygotuję","przygotowywuję"], answers:["przygotowuję"], explanation:"Нужна форма настоящего времени от przygotowywać: przygotowuję. Przygotuję значит «приготовлю» и выражает будущее."},
    {id:"vconj-wychowywac", prompt:"Oni sami ___ troje dzieci. (wychowywać)", answers:["wychowują"], explanation:"Wychow|ywać → wychow|uj|ą: -ow- остаётся, -ywać заменяется на -uj-."},
    {id:"vconj-parkowac", prompt:"Zawsze ___ pod domem. (parkować, ja)", answers:["parkuję"], explanation:"Ja - окончание -ę: parkuję. Parkuje без хвостика - это on / ona."},
    {id:"vconj-text", prompt:"Обычное утро", passage:[
      "Rano ",{key:"a",answers:["wstaję"],hint:"wstawać · ja",label:"форма wstawać для ja"},", potem ",
      {key:"b",options:["piję","pijesz","pije"],answers:["piję"],label:"форма pić для ja"}," kawę i ",
      {key:"c",answers:["jadę"],hint:"jechać · ja",label:"форма jechać для ja"}," do pracy."
    ], explanation:"Один субъект ja задаёт формы wstaję, piję и jadę."}
  ]
},
{
  id:"czasy", title:"Вчера, сегодня, завтра",
  lead:"Выбери время и вид по контексту. В прошедшем дополнительно следи за родом и числом.",
  tasks:[
    {id:"vtime-1", prompt:"Wczoraj Anna ___ bilet. (kupić)", answers:["kupiła"], explanation:"Wczoraj задаёт прошедшее; Anna - женский род: kupiła."},
    {id:"vtime-2", prompt:"Wczoraj przez trzy godziny ___ do Krakowa. (jechać, my · мужчины/смешанная группа)", answers:["jechaliśmy"], explanation:"Длительность przez trzy godziny мотивирует несовершенный вид; мужско-личное my получает -liśmy: jechaliśmy."},
    {id:"vtime-3", prompt:"Jutro ___ ten raport. (napisać, ja)", options:["piszę","napiszę","będę napisać"], answers:["napiszę"], explanation:"Совершенный napisać образует простое будущее: napiszę."},
    {id:"vtime-4", prompt:"Jutro wieczorem ___ książkę. (czytać, my)", options:["będziemy czytać","będziemy przeczytać","przeczytaliśmy"], answers:["będziemy czytać"], explanation:"Несовершенный czytać образует составное будущее: będziemy czytać."},
    {id:"vtime-text", prompt:"Три дня одного путешествия. Во втором пропуске употребите настоящее время.", passage:[
      "Wczoraj ",{key:"a",answers:["przyjechałem"],hint:"przyjechać · ja, мужчина",label:"прошедшая форма przyjechać"}," do Gdańska. Właśnie teraz ",
      {key:"b",options:["zwiedzam","zwiedziłem","będę zwiedził"],answers:["zwiedzam"],label:"форма zwiedzać для dziś"}," miasto, a jutro ",
      {key:"c",answers:["wrócę"],hint:"wrócić · ja",label:"будущая форма wrócić"}," do domu."
    ], explanation:"Wczoraj указывает на прошлое: przyjechałem. Осмотр идёт прямо сейчас: właśnie teraz zwiedzam. Jutro + совершенный wrócić → wrócę."}
  ]
},
{
  id:"tryby", title:"Просьба, совет и условие",
  lead:"Отработай повелительное и условное наклонение, а также формы powinien.",
  tasks:[
    {id:"vmode-1", prompt:"___ okno, proszę. (otworzyć, ty)", answers:["otwórz"], explanation:"Повелительная форма otworzyć - otwórz, с o → ó."},
    {id:"vmode-2", prompt:"Nie ___ tego teraz! (robić, ty)", options:["rób","zrób","robisz"], answers:["rób"], explanation:"Обычный запрет предпочитает несовершенный вид: nie rób."},
    {id:"vmode-3", prompt:"___ poprosić o kawę. (chcieć, ja · мужчина)", answers:["chciałbym"], explanation:"Мужчина говорит chciałbym; женщина - chciałabym."},
    {id:"vmode-4", prompt:"Anna ___ wcześniej wyjść. (powinien)", options:["powinien","powinna","powinnam"], answers:["powinna"], explanation:"Для ona нужна форма powinna."},
    {id:"vmode-text", prompt:"Условный план", passage:[
      "Gdybym ",{key:"a",answers:["miał"],hint:"mieć · ja, мужчина",label:"условная форма mieć"}," więcej czasu, ",
      {key:"b",options:["pojechałbym","pojadę","jechałem"],answers:["pojechałbym"],label:"условная форма pojechać"}," w góry i ",
      {key:"c",answers:["zostałbym","został","bym został"],hint:"zostać · ja, мужчина",label:"условная форма zostać"}," tam na tydzień."
    ], explanation:"После gdybym употребляется miał. В главной части можно повторить -bym: pojechałbym i zostałbym. В pojechałbym i został частица относится к обоим действиям. После i её можно поставить отдельно: i bym został."},
    {id:"vimp-przyjsc", prompt:"___ jutro o dziewiątej. (przyjść, ty)", answers:["przyjdź"], explanation:"Przyjdziesz → przyjdź: мягкий конец dzi пишется как dź."},
    {id:"vimp-sprawdzic", prompt:"___ jeszcze raz adres. (sprawdzić, ty)", answers:["sprawdź"], explanation:"Sprawdzisz → sprawdź. Во множественном sprawdźcie: знак стоит на основе, а -cie пишется без знака."},
    {id:"vimp-byc-wy", prompt:"___ cierpliwi! (być, wy)", answers:["bądźcie"], explanation:"Być нерегулярный: bądź, bądźmy, bądźcie. Będziecie - это будущее время, а не просьба."},
    {id:"vimp-niech-on", prompt:"___ szefowi raport do piątku. (wysłać, on)", answers:["niech wyśle","niech on wyśle","on niech wyśle"], explanation:"Побуждение передаёт niech с формой третьего лица wyśle. Можно назвать исполнителя перед частицей для выделения: on niech wyśle."},
    {id:"vimp-niech-oni", prompt:"___ na nas przed kinem. (poczekać, oni)", answers:["niech poczekają","niech oni poczekają","oni niech poczekają"], explanation:"Для oni побуждение передаёт niech с формой poczekają. Явное oni можно поставить до частицы, чтобы выделить исполнителей."},
    {id:"vimp-niech-ona", prompt:"Ola ma gorączkę. ___ w domu. (zostać, ona)", options:["niech zostanie","zostań","niech zostaje"], answers:["niech zostanie"], explanation:"Ona - значит niech. Речь о разовом действии, поэтому совершенный вид: niech zostanie."},
    {id:"vimp-niech-pan", prompt:"___ tutaj. (usiąść, pan)", answers:["niech pan usiądzie","niech usiądzie pan","pan niech usiądzie"], explanation:"Обращение pan требует третьего лица: Niech pan usiądzie. В Pan niech usiądzie начальное pan выделяет адресата."},
    {id:"vimp-nie-sie-wy", prompt:"___ przed egzaminem! (nie - stresować się, wy)", answers:["nie stresujcie się"], explanation:"Stresują → stresuj + -cie. Nie стоит перед глаголом, się - после."},
    {id:"vimp-nie-sie-ty", prompt:"___, wszystko będzie dobrze. (nie - martwić się, ty)", answers:["nie martw się"], explanation:"Martwisz → martw. Запрет с несовершенным видом, się после глагола: nie martw się."},
    {id:"vmode-cond-my", prompt:"Gdyby pogoda była lepsza, ___ w góry o świcie. (wyruszyć, my · мужчины, слитная форма условного наклонения)", answers:["wyruszylibyśmy"], explanation:"Прошедшее 3-го лица wyruszyli + by + śmy. Форма wyruszyliśmy без by - это прошедшее «мы выехали», а не условное."},
    {id:"vmode-cond-choice", prompt:"Gdybyśmy wyszli wcześniej, ___ na pociąg. (zdążyć, my · мужчины)", options:["zdążylibyśmy","zdążyliśmy","zdążyłbyśmy"], answers:["zdążylibyśmy"], explanation:"Zdążyliśmy - прошедшее. Zdążyłbyśmy не существует: для my основа берётся из множественного zdążyli, а у женщин - zdążyły: zdążyłybyśmy."},
    {id:"vmode-cond-wy", prompt:"Gdybyście mieli mapę, ___ szlak szybciej. (znaleźć, wy · мужчины)", answers:["znaleźlibyście","to znaleźlibyście","to byście znaleźli"], explanation:"Лицо то же, что в gdybyście: wy. Znaleźli + by + ście. Znaleźliśmy - и прошедшее, и не то лицо."},
    {id:"vmode-cond-ona", prompt:"Gdyby Ola wiedziała o deszczu, ___ parasol. (wziąć, ona)", answers:["wzięłaby","to wzięłaby","to by wzięła"], explanation:"Подлежащее ona, окончание -by без лица. Прошедшее wzięła сохраняет чередование ą → ę: wziął, но wzięła."},
    {id:"vmode-cond-ja-f", prompt:"Gdybym miała pieniądze, ___ nowy rower. (kupić, ja · женщина)", options:["kupiłabym","kupiłam","kupiłbym"], answers:["kupiłabym"], explanation:"Женщина: kupiła + by + m. Kupiłam - прошедшее, kupiłbym - форма мужчины."},
    {id:"vmode-cond-oni", prompt:"Gdyby mieli czas, ___ nam pomóc. (móc, oni)", answers:["mogliby","to mogliby","to by mogli"], explanation:"Прошедшее mogli + by. У oni личного окончания нет, как у on и ona."},
    {id:"vmode-cond-pan", prompt:"Czy ___ mi pan pomóc? (móc, pan)", answers:["mógłby","by mógł"], explanation:"Вежливый вопрос допускает Czy mógłby mi pan pomóc? и Czy by mógł mi pan pomóc? После mógł частица -by пишется слитно, после czy отдельно."},
    {id:"vmode-aspect-cond", prompt:"Gdybym zabrał cieplejsze buty, nie ___ w nocy. (marznąć, ja · мужчина)", answers:["marzłbym"], explanation:"Форму строят от глагола в скобках: marznąć → marzł → marzłbym. Zmarzłbym - от другого глагола, zmarznąć, совершенного вида."},
    {id:"vmode-aspect-imp", prompt:"Jutro mamy pociąg o szóstej, ___ wcześnie! (wstać, ty)", options:["wstań","wstawaj","wstaniesz"], answers:["wstań"], explanation:"Wstać - совершенный вид, повелительное wstań. Wstawaj - от wstawać, несовершенного: его берут, когда подгоняют (wstawaj, już siódma!)."}
  ]
},
{
  id:"formy", title:"Формы письменного польского",
  lead:"Причастия, деепричастия, пассив и отглагольные существительные в типичных объявлениях и текстах.",
  tasks:[
    {id:"vform-1", prompt:"Kobieta ___ gazetę siedzi przy oknie. (czytać)", answers:["czytająca"], explanation:"Действительное причастие согласуется с kobieta: czytająca."},
    {id:"vform-2", prompt:"Drzwi są ___. (zamknąć)", options:["zamknięte","zamykające","zamknąwszy"], answers:["zamknięte"], explanation:"Drzwi - немужско-личное множественное число, поэтому: drzwi są zamknięte."},
    {id:"vform-3", prompt:"___ do pracy, słucham podcastu. (iść)", answers:["Idąc","idąc"], explanation:"Одновременное действие несовершенного вида: idąc."},
    {id:"vform-4", prompt:"Most został ___ w 2020 roku. (zbudować)", answers:["zbudowany"], explanation:"Пассив: został + страдательное причастие zbudowany."},
    {id:"vform-text", prompt:"Объявление в доме", passage:[
      "Winda jest chwilowo ",{key:"a",options:["wyłączona","wyłączając","wyłączenie"],answers:["wyłączona"],label:"форма wyłączyć"},". Osoby ",
      {key:"b",answers:["mieszkające"],hint:"mieszkać",label:"причастие от mieszkać"}," na wyższych piętrach prosimy o ",
      {key:"c",options:["korzystanie","korzystający","skorzystawszy"],answers:["korzystanie"],label:"отглагольное существительное od korzystać"}," ze schodów."
    ], explanation:"Wyłączona - состояние лифта; mieszkające - действительное причастие; o korzystanie - отглагольное существительное."}
  ]
},
{
  id:"rekcja", title:"Глагол выбирает падеж",
  lead:"Проверяем управление - одну из самых частых зон ошибок у русскоязычных.",
  tasks:[
    {id:"vrek-1", prompt:"Szukam swoich ___. (klucze)", answers:["kluczy"], explanation:"Szukać требует родительного: szukam kluczy."},
    {id:"vrek-2", prompt:"Pomagam starszej ___. (sąsiadka)", answers:["sąsiadce"], explanation:"Pomagać требует дательного: sąsiadce."},
    {id:"vrek-3", prompt:"Interesuję się polską ___. (historia)", options:["historię","historii","historią"], answers:["historią"], explanation:"Interesować się + творительный: historią."},
    {id:"vrek-4", prompt:"Bardzo tęsknię za moją ___. (rodzina)", answers:["rodziną"], explanation:"Tęsknić za + творительный: za rodziną."},
    {id:"vrek-text", prompt:"Новый сотрудник", passage:[
      "Marek uczy się ",{key:"a",answers:["polskiego"],hint:"polski",label:"форма polski после uczyć się"},", pomaga ",
      {key:"b",options:["kolega","koledze","kolegą"],answers:["koledze"],label:"форма kolega после pomaga"}," i często pyta kierownika o ",
      {key:"c",answers:["radę"],hint:"rada",label:"форма rada после pytać o"},"."
    ], explanation:"Uczyć się + родительный, pomagać + дательный, pytać o + винительный."},
    {id:"vrek-flip-smakowac", prompt:"Mój brat lubi zupę pomidorową. (smakuje)", passage:[{key:"a",answers:["mojemu bratu"],label:"кому смакует"}," smakuje ",{key:"b",answers:["zupa pomidorowa"],label:"что смакует"},"."], explanation:"Smakować перестраивает фразу: еда становится подлежащим (Mianownik), человек уходит в Celownik: mojemu bratu. Brat в Celownik - bratu, не bratowi."},
    {id:"vrek-flip-podobac", prompt:"Lubię twoją nową fryzurę. (podoba się)", passage:[{key:"a",answers:["podoba"],label:"глагол"}," mi się ",{key:"b",answers:["twoja nowa fryzura"],label:"что нравится"},"."], explanation:"Podobać się: то, что нравится, - подлежащее в Mianownik, поэтому вся группа меняется: twoją nową fryzurę → twoja nowa fryzura."},
    {id:"vrek-flip-brakowac", prompt:"Nie mam czasu na sport. (brakuje)", passage:["Brakuje ",{key:"a",answers:["mi"],label:"кому"}," ",{key:"b",answers:["czasu"],label:"чего"}," na sport."], explanation:"Brakować komuś czegoś: человек в Celownik, чего не хватает - в Dopełniacz, глагол всегда в 3-м лице."},
    {id:"vrek-flip-bolec", prompt:"Mam ból głowy od rana. (boli)", passage:["Od rana boli ",{key:"a",answers:["mnie"],label:"кого"}," ",{key:"b",answers:["głowa"],label:"что болит"},"."], explanation:"Boleć: болит часть тела (подлежащее, Mianownik), человек - в Biernik: boli mnie, boli go, boli ją."},
    {id:"vrek-flip-udac", prompt:"Zdałem egzamin, choć było trudno. (udało się)", passage:["Udało ",{key:"a",answers:["mi"],label:"кому"}," się ",{key:"b",answers:["zdać","zaliczyć"],label:"инфинитив"}," egzamin, choć było trudno."], explanation:"Udać się komuś + инфинитив: человек в Celownik, действие - инфинитивом."},
    {id:"vrek-flip-zainteresowac", prompt:"Naukowców zaciekawiło nagłe ocieplenie klimatu. (zainteresowali się)", passage:[{key:"a",answers:["naukowcy"],label:"кто"}," zainteresowali się ",{key:"b",answers:["nagłym ociepleniem"],label:"чем"}," klimatu."], explanation:"Обратная перестройка: человек становится подлежащим (naukowcy), а interesować się требует Narzędnik для всей группы: nagłym ociepleniem."},
    {id:"vrek-flip-przy", prompt:"Lampę postaw obok tamtego niskiego stolika. (przy)", passage:["Lampę postaw przy ",{key:"a",answers:["tamtym niskim stoliku"],label:"при чём"},"."], explanation:"Obok + Dopełniacz, przy + Miejscownik. Меняется падеж всей группы, а tamten остаётся tamten: tamtym, не tym."},
    {id:"vrek-flip-cieszyc", prompt:"Dorotka cieszy się, że dostała tort. (cieszy się z, назовите причину без придаточного предложения)", passage:["Dorotka cieszy się z ",{key:"a",answers:["tortu","otrzymanego tortu","otrzymania tortu","dostania tortu"],label:"из-за чего"},"."], explanation:"Cieszyć się z + Dopełniacz позволяет назвать причину радости. Otrzymanego tortu, otrzymania tortu и dostania tortu передают и то, что Доротка получила торт."},
    {id:"vrek-flip-grac", prompt:"Wujek jest bardzo dobrym pianistą. (gra na, выберите подходящую оценку и впишите форму названия инструмента)", passage:["Wujek ",{key:"a",options:["bardzo dobrze","świetnie","znakomicie","słabo"],answers:["bardzo dobrze","świetnie","znakomicie"],label:"как"}," gra na ",{key:"b",answers:["pianinie","fortepianie"],label:"на чём"},"."], explanation:"Выражения bardzo dobrze, świetnie и znakomicie передают высокую оценку. Grać na + Miejscownik: na pianinie, na fortepianie."},
    {id:"vrek-flip-potrzebowac", prompt:"Na jutro jest mi potrzebny świeży chleb. (potrzebuję)", passage:["Na jutro potrzebuję ",{key:"a",answers:["świeżego chleba"],label:"чего"},"."], explanation:"Potrzebować + Dopełniacz: вся группа меняется вместе - świeży chleb → świeżego chleba."}
  ]
},
{
  id:"lista", title:"Словарь в действии",
  lead:"Узнай инфинитив по форме и выбери нужный частый глагол по конструкции.",
  tasks:[
    {id:"vlist-1", prompt:"Форма idę принадлежит глаголу ___.", options:["iść","jechać","chodzić"], answers:["iść"], explanation:"Idę - форма ja от iść."},
    {id:"vlist-2", prompt:"Форма biorę принадлежит глаголу ___.", answers:["brać"], explanation:"В настоящем времени brać чередует основы: biorę, но bierzesz. В прошедшем, например, brał."},
    {id:"vlist-3", prompt:"___ ten adres, ale nie wiem, gdzie to jest.", options:["Znam","Wiem","Umiem"], answers:["Znam"], explanation:"Конкретно названный объект адрес требует znać: znam adres."},
    {id:"vlist-4", prompt:"Nie ___, kiedy przyjedzie pociąg.", options:["znam","wiem","umiem"], answers:["wiem"], explanation:"Перед придаточным kiedy нужен wiedzieć: nie wiem, kiedy…"},
    {id:"vlist-text", prompt:"Перед выходом", passage:[
      "Najpierw ",{key:"a",answers:["jem"],hint:"jeść · ja",label:"форма jeść для ja"}," śniadanie, potem ",
      {key:"b",options:["biorę","bierzę","bram"],answers:["biorę"],label:"форма brać для ja"}," klucze i ",
      {key:"c",answers:["wychodzę"],hint:"wychodzić · ja",label:"форма wychodzić для ja"}," z domu."
    ], explanation:"Частые нерегулярные формы: jem, biorę; wychodzić → wychodzę."}
  ]
}
];

const VERB_EXTRA = {
  conj:[
    ["Ty często ___ książki. (czytać)","czytasz","Czytać для ty: czytasz."],
    ["Ona ___ kawę rano. (pić)","pije","Pić для ona: pije."],
    ["My ___ w centrum. (mieszkać)","mieszkamy","Mieszkać для my: mieszkamy."],
    ["Wy ___ dziś długo. (pracować)","pracujecie","Глаголы на -ować: pracujecie."],
    ["Oni ___ na autobus. (czekać)","czekają","Czekać для oni: czekają."],
    ["Ja ___ obiad. (robić)","robię","Robić для ja: robię."],
    ["Ty ___ po polsku? (rozumieć)","rozumiesz","Rozumieć для ty: rozumiesz."],
    ["On ___ w sklepie. (kupować)","kupuje","Kupować для on: kupuje."],
    ["My ___ do kina. (iść)","idziemy","Iść для my: idziemy."],
    ["Wy ___ po kawę? (iść)","idziecie","Iść для wy: idziecie."],
    ["Oni ___ to miasto bardzo dobrze. (znać)","znają","Znać для oni: znają. Znać требует объекта: znać kogo? co?"],
    ["Ja ___ rano o siódmej. (wstawać)","wstaję","Wstawać для ja: wstaję."],
    ["Ty ___ klucze? (mieć)","masz","Mieć для ty: masz."],
    ["Ona ___ do pracy autobusem. (jeździć)","jeździ","Jeździć для ona: jeździ."],
    ["My ___ kolację razem. (jeść)","jemy","Jeść для my: jemy."]
  ],
  czasy:[
    ["Wczoraj ja ___ w domu. (zostać, мужчина)","zostałem","Прошедшее, мужчина: zostałem."],
    ["Wczoraj Ewa ___ film. (oglądać)","oglądała","Прошедшее, женщина: oglądała."],
    ["Wczoraj dzieci ___ w parku. (bawić się)",["bawiły się","się bawiły"],"Dzieci - немужско-личное множественное: bawiły się."],
    ["Jutro ___ zakupy. (zrobić, ja)","zrobię","Совершенный вид: простое будущее zrobię."],
    ["Jutro o tej porze ___ w pociągu. (jechać, ja)",["będę jechać","będę jechał","będę jechała"],"Несовершенный вид даёт составное будущее. Нормативны обе модели: będę jechać и będę jechał / jechała."],
    ["Teraz ___ obiad. (gotować, my)","gotujemy","Teraz задаёт настоящее: gotujemy."],
    ["W zeszłym roku oni ___ w Krakowie. (mieszkać)","mieszkali","Мужско-личное множественное: mieszkali."],
    ["Za godzinę pociąg ___. (odjechać)","odjedzie","Совершенный odjechać: простое будущее odjedzie."],
    ["Kiedy byłem dzieckiem, często ___ na rowerze. (jeździć, мужчина)","jeździłem","Повторяющееся действие в прошлом: jeździłem."],
    ["Wieczorem ___ ten film. (oglądać, ona, составное будущее)",["będzie oglądać","będzie oglądała"],"Несовершенный вид в будущем. Нормативны обе модели: będzie oglądać и będzie oglądała."],
    ["Wczoraj my ___ późno. (wrócić, женщины)","wróciłyśmy","Женская группа: wróciłyśmy."],
    ["Wczoraj rano ___ śniadanie przed wyjściem do pracy. (zjeść, ja, мужчина)","zjadłem","Совершенный результат в прошлом: zjadłem."],
    ["Jutro oni ___ nowy projekt. (zacząć)","zaczną","Zacząć: простое будущее zaczną."],
    ["Teraz nie ___ czasu. (mieć, ja)","mam","Настоящее время: nie mam czasu."],
    ["Wczoraj przez cały dzień ___ raport. (pisać, ona)","pisała","Длительность в прошлом: несовершенный pisała."]
  ],
  tryby:[
    ["___ tutaj! (przyjść, ty)","przyjdź","Повелительное от przyjść: przyjdź."],
    ["Nie ___ tak głośno! (mówić, ty)","mów","Запрет: не совершенный, а mów."],
    ["___ mi adres. (вежливая просьба, proszę + инфинитив podać)","Proszę podać","Вежливая просьба: Proszę podać mi adres."],
    ["Gdybym miała czas, ___ więcej. (czytać, женщина)",["czytałabym","to czytałabym","to bym czytała"],"Условная форма женского рода: czytałabym. После to частицу bym пишем отдельно."],
    ["Ona ___ była wcześniej zadzwonić. (powinien)","powinna","Прошедшее powinien для ona: powinna była zadzwonić."],
    ["My ___ wcześniej wyjść. (powinien, мужчины/смешанная группа)","powinniśmy","Powinien в форме my: powinniśmy."],
    ["Niech pani ___ spokojnie. (usiąść)","usiądzie","Вежливая форма повелительного: niech pani usiądzie."],
    ["___ ostrożnie! (jechać, ty)","Jedź","Повелительное от jechać: jedź."],
    ["___ tego bez pytania. (brać, ty)","Nie bierz","Запрет: nie bierz."],
    ["Ja na twoim miejscu ___ z lekarzem. (porozmawiać, мужчина)",["porozmawiałbym","bym porozmawiał"],"Условная форма: porozmawiałbym."],
    ["Dzieci ___ już spać. (powinien)","powinny","Dzieci - немужско-личная группа: powinny."],
    ["___ dokument. (proszę + инфинитив podpisać)","Proszę podpisać","Формула вежливой просьбы: proszę + инфинитив."],
    ["Gdybyśmy byli bogaci, ___ dom. (kupić)","kupilibyśmy","Условное my: kupilibyśmy."],
    ["___ na mnie chwilę! (poczekać, ty)","Poczekaj","Повелительное от poczekać: poczekaj."],
    ["Niech oni ___ jutro. (zadzwonić)","zadzwonią","Пусть они: niech + форма oni."]
  ],
  formy:[
    ["List został ___. (wysłać)","wysłany","Пассив: został wysłany."],
    ["Książka jest ___. (napisać)","napisana","Страдательное причастие согласуется с książka."],
    ["___ kolację, poszliśmy na spacer. (zjeść)","Zjadłszy","Деепричастие предшествующего действия: zjadłszy."],
    ["Chłopiec ___ w ogrodzie to mój brat. (biegać)","biegający","Действительное причастие: biegający."],
    ["Prosimy o nie___ w tym miejscu. (palić)","palenie","После o - отглагольное существительное: o niepalenie."],
    ["Dokumenty są już ___. (podpisać)","podpisane","Dokumenty - немужско-личное множественное: podpisane."],
    ["___ muzyki, sprzątam mieszkanie. (słuchać)","Słuchając","Одновременное действие: słuchając."],
    ["Dom został ___ przez firmę. (sprzedać)","sprzedany","Пассив: został sprzedany."],
    ["Osoba ___ przy wejściu pomoże państwu. (stać)","stojąca","Действительное причастие от stać: stojąca."],
    ["Zakaz ___ na trawnik. (wchodzić)","wchodzenia","Zakaz + родительный отглагольного существительного: wchodzenia."],
    ["Okna są regularnie ___. (myć)","myte","Страдательное причастие от myć: myte."],
    ["___ klucze, wyszedł z domu. (znaleźć)","Znalazłszy","Сначала нашёл, потом вышел: znalazłszy."],
    ["Film ___ przez znanego reżysera zdobył nagrodę. (nakręcić)","nakręcony","Страдательное причастие: nakręcony."],
    ["Dzieci ___ na placu są bardzo głośne. (bawić się)","bawiące się","Действительное причастие: bawiące się."],
    ["Dziękujemy za ___ formularza. (wypełnić)","wypełnienie","Za + винительный отглагольного существительного: wypełnienie."]
  ],
  rekcja:[
    ["Boję się dużych ___. (pies)","psów","Bać się + родительный: psów."],
    ["Dziękuję ___ za pomoc. (ty)",["ci","tobie"],"Dziękować требует дательного. Ci нейтрально, tobie возможно при выделении."],
    ["Czekamy na ___. (autobus, ед. ч.)","autobus","Czekać na + винительный: autobus."],
    ["Myślę o mojej ___. (przyszłość)","przyszłości","Myśleć o + предложный: przyszłości."],
    ["Ufam temu ___. (lekarz)","lekarzowi","Ufać + дательный: lekarzowi."],
    ["Proszę o szklankę ___. (woda)","wody","Prosić o + винительный; после szklankę - родительный воды."],
    ["Zależy mi na twojej ___. (opinia)","opinii","Zależeć na + предложный: opinii."],
    ["Używam tego ___ codziennie. (program)","programu","Używać + родительный: programu."],
    ["Rozmawiam z nowym ___. (sąsiad)","sąsiadem","Rozmawiać z + творительный: sąsiadem."],
    ["Pytam nauczyciela o ___. (zadanie)","zadanie","Pytać o + винительный: zadanie."],
    ["Wierzę w twoje ___. (słowo)",["słowo","słowa"],"Wierzyć w + винительный. Здесь возможны słowo в единственном и słowa во множественном числе."],
    ["Należy do mojej ___. (rodzina)","rodziny","Należeć do + родительный: rodziny."],
    ["Marzę o podróży do ___. (Hiszpania)","Hiszpanii","O относится к теме мечты и требует предложного: o podróży. Направление поездки выражается через do с родительным: do Hiszpanii."],
    ["Słuchamy nowej ___. (piosenka)","piosenki","Słuchać + родительный: piosenki."],
    ["Zwracam się do ___ z pytaniem. (pan)","pana","Zwracać się do + родительный: pana."]
  ],
  lista:[
    ["Форма mogę принадлежит глаголу ___.","móc","Mogę - форма ja от móc."],
    ["Форма chcę принадлежит глаголу ___.","chcieć","Chcę - форма ja от chcieć."],
    ["___ pływać, ale nie mam dziś czasu.","Umiem","Уметь что-то делать: umiem + инфинитив.",["Umiem","Znam","Wiem"]],
    ["Nie ___ tej kobiety, ale wiem, kim jest.","znam","Конкретного человека: znam.",["znam","wiem","umiem"]],
    ["___ parasol, bo pada deszcz. (brać, ja)","Biorę","Brać в форме ja: biorę."],
    ["Codziennie ___ do pracy tramwajem. (jeździć, ja)","jeżdżę","Регулярное движение транспортом: jeżdżę."],
    ["Teraz ___ do domu pieszo. (iść, ja)","idę","Движение сейчас пешком: idę."],
    ["Pociąg ___ o ósmej. (odjeżdżać)","odjeżdża","Отправляется по расписанию: odjeżdża."],
    ["___, że masz rację.","Wiem","Факт или придаточное: wiem, że…",["Wiem","Znam","Umiem"]],
    ["Czy ___ mi pan powiedzieć, gdzie jest bank? (móc)",["może","mógłby"],"Вежливая просьба: czy może mi pan powiedzieć… Условная форма mógłby звучит ещё мягче и тоже нормативна."],
    ["Dzieci ___ się w ogrodzie. (bawić się)","bawią","Bawić się для one: bawią się."],
    ["Rano zawsze ___ prysznic. (brać, ja)","biorę","Устойчиво: biorę prysznic."],
    ["On ___ po angielsku i po polsku. (mówić)","mówi","Mówić для on: mówi."],
    ["Po pracy ___ do domu. (wracać, ja)","wracam","Wracać для ja: wracam."],
    ["W restauracji ___ zupę i kawę. (zamawiać, ja)","zamawiam","Заказывать: zamawiam."]
  ]
};

for(const practice of VERB_PRACTICE){
  VERB_EXTRA[practice.id].forEach(([prompt, answer, explanation, options], index) => practice.tasks.push({
    id:`v${practice.id}-extra-${index + 1}`, prompt, answers:[answer].flat(), explanation, ...(options ? {options} : {})
  }));
}

const VERB_TEST = {
  title:"Итоговый тест: польские глаголы",
  lead:"Двадцать пять заданий на формы, время, вид, наклонение и управление. Результат появится после общей проверки.",
  tasks:[
    {id:"vtest-1", prompt:"Co teraz ___? (pisać, ty)", answers:["piszesz"], explanation:"Pisać: ty piszesz."},
    {id:"vtest-2", prompt:"Oni codziennie ___ o szóstej. (wstawać)", answers:["wstają"], explanation:"Wstawać для oni: wstają."},
    {id:"vtest-3", prompt:"Wczoraj Maria ___ obiad. (ugotować)", answers:["ugotowała"], explanation:"Maria - женский род прошедшего времени: ugotowała."},
    {id:"vtest-4", prompt:"Jutro ___ do ciebie. (zadzwonić, ja)", options:["dzwonię","zadzwonię","będę zadzwonić"], answers:["zadzwonię"], explanation:"Совершенный zadzwonić даёт простое будущее zadzwonię."},
    {id:"vtest-5", prompt:"W przyszły weekend ___ mieszkanie. (sprzątać, my)", options:["będziemy sprzątać","będziemy posprzątać","posprzątaliśmy"], answers:["będziemy sprzątać"], explanation:"Несовершенный sprzątać образует составное будущее."},
    {id:"vtest-6", prompt:"___ chwilę! (czekać, ty)", answers:["Czekaj","czekaj"], explanation:"Повелительная форма czekać - czekaj."},
    {id:"vtest-7", prompt:"Czy ___ mi pan pomóc? (móc, условное)", answers:["mógłby","by mógł"], explanation:"Вежливое обращение к мужчине: Czy mógłby mi pan pomóc? Также возможно Czy by mógł mi pan pomóc?"},
    {id:"vtest-8", prompt:"Anna ___ więcej odpoczywać. (powinien)", answers:["powinna"], explanation:"Форма для ona - powinna."},
    {id:"vtest-9", prompt:"Mężczyzna ___ przy drzwiach jest moim sąsiadem. (stać)", answers:["stojący"], explanation:"Действительное причастие от stać: stojący."},
    {id:"vtest-10", prompt:"Dokument został ___. (podpisać)", options:["podpisany","podpisując","podpisanie"], answers:["podpisany"], explanation:"Пассив требует страдательного причастия podpisany."},
    {id:"vtest-11", prompt:"Dziękuję pani za ___. (pomoc)", answers:["pomoc"], explanation:"Dziękować komuś za + винительный; pomoc имеет ту же форму."},
    {id:"vtest-12", prompt:"Maria boi się ciemnych ___. (piwnica)", answers:["piwnic"], explanation:"Bać się требует родительного: piwnic."},
    {id:"vtest-13", prompt:"Zwykle ___ do pracy autobusem. (jeździć, ja)", options:["jadę","jeżdżę","idę"], answers:["jeżdżę"], explanation:"Регулярное движение транспортом: jeżdżę."},
    {id:"vtest-14", prompt:"Nie ___ jego numeru telefonu.", options:["znam","wiem","umiem"], answers:["znam"], explanation:"Назван конкретный объект: znać numer."},
    {id:"vtest-15", prompt:"Nie ___, czy on przyjdzie.", options:["znam","wiem","umiem"], answers:["wiem"], explanation:"Из этих глаголов подходит wiedzieć: nie wiem, czy on przyjdzie."},
    {id:"vtest-16", prompt:"Wczoraj długo ___ na ciebie. (czekać, ja, мужчина)", answers:["czekałem"], explanation:"Длительное действие в прошлом: czekałem."},
    {id:"vtest-17", prompt:"Jutro oni ___ nową stronę. (uruchomić)", answers:["uruchomią"], explanation:"Совершенный uruchomić образует простое будущее: uruchomią."},
    {id:"vtest-18", prompt:"Nie ___ tak szybko! (mówić, ty)", answers:["mów"], explanation:"В запрете обычно используется несовершенный вид: nie mów."},
    {id:"vtest-19", prompt:"Gdybym miał więcej czasu, ___ polskiego. (uczyć się)", answers:["uczyłbym się"], explanation:"Условная форма мужчины: uczyłbym się."},
    {id:"vtest-20", prompt:"Czy ___ mi pani pomóc? (móc, условное)", answers:["mogłaby"], explanation:"Нейтральная вежливая просьба: czy mogłaby mi pani pomóc?"},
    {id:"vtest-21", prompt:"List został ___ rano. (wysłać)", answers:["wysłany"], explanation:"Пассив: został wysłany."},
    {id:"vtest-22", prompt:"___ muzyki, pracuję lepiej. (słuchać)", answers:["Słuchając","słuchając"], explanation:"Одновременное действие: słuchając muzyki."},
    {id:"vtest-23", prompt:"Ufam mojemu ___. (przyjaciel)", answers:["przyjacielowi"], explanation:"Ufać требует дательного: przyjacielowi."},
    {id:"vtest-24", prompt:"Myślimy o nowym ___. (projekt)", answers:["projekcie"], explanation:"Myśleć o требует предложного: o projekcie."},
    {id:"vtest-25", prompt:"Codziennie ___ kawę przed pracą. (pić, ja)", answers:["piję"], explanation:"Pić для ja: piję."}
  ]
};

const ROD_ZNAK = [
 ["мужской","обычно согласная на конце","student · dom · pies · telefon · stół · nauczyciel","часть мужских названий лиц оканчивается на -a: mężczyzna, kolega, kierowca, turysta, poeta, artysta"],
 ["женский","-a","kobieta · kawa · praca · książka · ulica","плюс на согласную: noc, rzecz, mysz, sól, twarz, krew, marchew - и слова с суффиксом -ość: miłość, radość, wolność"],
 ["средний","-o · -e · -ę; у ряда заимствований -um","okno · mieszkanie · imię · muzeum · dziecko","средние на -um в единственном не склоняются: w muzeum, do muzeum; но ten album, kostium, rum - мужские. Окончание -ę тоже не гарантирует средний род: ten książę, księcia - это m1"]
];
const ROD_M = [
 ["m1 · męskoosobowy","мужские названия лиц; в согласовании также смешанные группы","обычно = Dopełniacz, но kolega → kolegę","= Dopełniacz мн.","обычно -i / -y / -e / -owie; особые формы: bracia, książęta","ci","byli"],
 ["m2 · męskozwierzęcy (męskożywotny)","мужские названия животных и часть неживого","= Dopełniacz","= Mianownik мн.","-y / -i / -e","te","były"],
 ["m3 · męskorzeczowy","большинство названий неживого","= Mianownik","= Mianownik мн.","обычно -y / -i / -e; ср. cuda","te","były"]
];
const ROD_TEST = [
 ["Widzę studenta.","Widzę psa.","Widzę telefon.","Biernik ед.: у studenta и psa совпадает с Dopełniacz, у m3 - с Mianownik. У m1 на -a бывает -ę: kolegę"],
 ["Widzę studentów.","Widzę psy.","Widzę telefony.","Biernik мн.: Dopełniacz берёт только m1; у m2 форма совпадает с m3"],
 ["ci studenci","te psy","te telefony","нейтральные формы: ci при m1, te при остальных. У m1 возможна и сниженная форма: te chłopy"],
 ["studenci byli","psy były","telefony były","прошедшее: -li только у m1"]
];
const ROD_DIFF = [
 ["problem","м.","проблема - ж."],
 ["program","м.","программа - ж."],
 ["system","м.","система - ж."],
 ["temat","м.","тема - ж."],
 ["ból","м.","боль - ж."],
 ["cel","м.","цель - ж."],
 ["stopień","м.","степень - ж."],
 ["podpis · napis","м.","подпись, надпись - ж."],
 ["medal","м.","медаль - ж."],
 ["metoda","ж.","метод - м."],
 ["kontrola","ж.","контроль - м."],
 ["pomarańcza","ж.","апельсин - м."],
 ["muzeum","ср.","музей - м."]
];

const KEND = {
 I:  [["ę"],["esz"],["e"],["emy"],["ecie"],["ą"]],
 II: [["ę"],["isz","ysz"],["i","y"],["imy","ymy"],["icie","ycie"],["ą"]],
 III:[["am"],["asz"],["a"],["amy"],["acie"],["ają","adzą"]],
 IV: [["em"],["esz"],["e"],["emy"],["ecie"],["eją","edzą","ą"]]
};
const PERS = ["ja","ty","on / ona","my","wy","oni / one"];

const KON = [
 {n:"I", mark:"-ę / -esz",
  who:"Самая большая и самая пёстрая группа. Основа часто меняется - её надо запомнить, окончания всегда одни.",
  find:"Многие односложные на -ić/-yć/-uć (pić, żyć, czuć) и их приставочные производные: wypić → wypiję, umyć → umyję, zabić → zabiję · всё на -ąć / -nąć · всё на -c (móc, piec, biec) · многие на согласный + ć (nieść, wieźć, iść), но jeść относится к IV · большинство на -ować и часть на -ywać / -iwać · часть глаголов на -ać (pisać, brać, jechać, płakać).",
  verbs:[
   ["pisać","писать",["piszę","piszesz","pisze","piszemy","piszecie","piszą"],"s → sz во всех формах"],
   ["iść","идти",["idę","idziesz","idzie","idziemy","idziecie","idą"],"d → dzi в большом крыле"],
   ["jechać","ехать",["jadę","jedziesz","jedzie","jedziemy","jedziecie","jadą"],"ja/oni - jad-, остальные - jedzi-"],
   ["móc","мочь",["mogę","możesz","może","możemy","możecie","mogą"],"g → ż в большом крыле"],
   ["brać","брать",["biorę","bierzesz","bierze","bierzemy","bierzecie","biorą"],"bior- / bierz-"],
   ["nieść","нести",["niosę","niesiesz","niesie","niesiemy","niesiecie","niosą"],"nios- / niesi-"],
   ["chcieć","хотеть",["chcę","chcesz","chce","chcemy","chcecie","chcą"],"основа не меняется"],
   ["pić","пить",["piję","pijesz","pije","pijemy","pijecie","piją"],"так же: żyć, myć, bić - вставка -j-"],
   ["czuć","чувствовать",["czuję","czujesz","czuje","czujemy","czujecie","czują"],"так же: psuć, kłuć"],
   ["pracować","работать",["pracuję","pracujesz","pracuje","pracujemy","pracujecie","pracują"],"-ować → -uj-"],
   ["dawać","давать",["daję","dajesz","daje","dajemy","dajecie","dają"],"-awać → -aj-: wstawać, sprzedawać"],
   ["zamknąć","закрыть",["zamknę","zamkniesz","zamknie","zamkniemy","zamkniecie","zamkną"],"совершенный вид → это будущее время"],
   ["wziąć","взять",["wezmę","weźmiesz","weźmie","weźmiemy","weźmiecie","wezmą"],"особые основы wezm- / weźmi-, окончания I спряжения"]
  ]},
 {n:"II", mark:"-ę / -isz · -ysz",
  who:"Второй по величине тип. Если основа чередуется в личных формах, варианты обычно распределяются так: один для ja и oni, другой для остальных лиц. У słyszeć основа одна: słyszę, słyszysz, słyszą.",
  find:"Многие глаголы на -ić / -yć (mówić, robić, tańczyć, uczyć), в том числе śnić и выведенное из него wyśnić. Сравни: wypić и umyć остаются в I · многие на -eć (widzieć, siedzieć, myśleć, słyszeć).",
  verbs:[
   ["mówić","говорить",["mówię","mówisz","mówi","mówimy","mówicie","mówią"],"основа ровная"],
   ["robić","делать",["robię","robisz","robi","robimy","robicie","robią"],""],
   ["lubić","любить; lubię coś - мне что-то нравится",["lubię","lubisz","lubi","lubimy","lubicie","lubią"],""],
   ["prosić","просить",["proszę","prosisz","prosi","prosimy","prosicie","proszą"],"si → sz только в ja / oni"],
   ["wozić","возить",["wożę","wozisz","wozi","wozimy","wozicie","wożą"],"zi → ż только в ja / oni"],
   ["płacić","платить",["płacę","płacisz","płaci","płacimy","płacicie","płacą"],"ci → c только в ja / oni"],
   ["chodzić","ходить",["chodzę","chodzisz","chodzi","chodzimy","chodzicie","chodzą"],"dzi → dz только в ja / oni"],
   ["jeździć","ездить",["jeżdżę","jeździsz","jeździ","jeździmy","jeździcie","jeżdżą"],"ździ → żdż"],
   ["widzieć","видеть",["widzę","widzisz","widzi","widzimy","widzicie","widzą"],"-eć, но спряжение II"],
   ["słyszeć","слышать",["słyszę","słyszysz","słyszy","słyszymy","słyszycie","słyszą"],"после ш/ж/cz/rz пишется -ysz, не -isz"],
   ["tańczyć","танцевать",["tańczę","tańczysz","tańczy","tańczymy","tańczycie","tańczą"],""],
   ["musieć","быть должным",["muszę","musisz","musi","musimy","musicie","muszą"],"si → sz в ja / oni"],
   ["spać","спать",["śpię","śpisz","śpi","śpimy","śpicie","śpią"],"-ać, но спряжение II; s → ś"],
   ["stać","стоять",["stoję","stoisz","stoi","stoimy","stoicie","stoją"],"так же: bać się - boję się, boisz się"]
  ]},
 {n:"III", mark:"-am / -asz",
  who:"У большинства глаголов этой группы формы регулярны. Отдельно запомни dać и его производные.",
  find:"Большинство глаголов на -ać: czytać, mieszkać, czekać, kochać, pytać, słuchać, śpiewać, oglądać, pamiętać, sprzątać, zaczynać, wracać.",
  verbs:[
   ["mieć","иметь",["mam","masz","ma","mamy","macie","mają"],"нерегулярный инфинитив, регулярное спряжение"],
   ["czytać","читать",["czytam","czytasz","czyta","czytamy","czytacie","czytają"],""],
   ["mieszkać","жить, проживать",["mieszkam","mieszkasz","mieszka","mieszkamy","mieszkacie","mieszkają"],""],
   ["znać","знать (кого/что)",["znam","znasz","zna","znamy","znacie","znają"],"не путать с wiedzieć"],
   ["czekać","ждать",["czekam","czekasz","czeka","czekamy","czekacie","czekają"],"czekać na kogo? na co?"],
   ["grać","играть",["gram","grasz","gra","gramy","gracie","grają"],"grać w piłkę / grać na gitarze"],
   ["dać","дать",["dam","dasz","da","damy","dacie","dadzą"],"oni dadzą, у производных так же: podadzą, oddadzą"]
  ]},
 {n:"IV", mark:"-em / -esz",
  who:"Закрытый список глаголов и их приставочных производных. Учится списком.",
  find:"wiedzieć · jeść · umieć · rozumieć · śmieć - и всё, что от них: powiedzieć, opowiedzieć, zjeść, zrozumieć.",
  verbs:[
   ["wiedzieć","знать, że… (с придаточным)",["wiem","wiesz","wie","wiemy","wiecie","wiedzą"],"oni wiedzą - не «wieją»"],
   ["jeść","есть, кушать",["jem","jesz","je","jemy","jecie","jedzą"],"oni jedzą"],
   ["rozumieć","понимать",["rozumiem","rozumiesz","rozumie","rozumiemy","rozumiecie","rozumieją"],"oni rozumieją"],
   ["umieć","уметь",["umiem","umiesz","umie","umiemy","umiecie","umieją"],"oni umieją"],
   ["śmieć","сметь, осмеливаться",["śmiem","śmiesz","śmie","śmiemy","śmiecie","śmieją"],"oni śmieją или śmią. Jak śmiesz! - не путать со śmiać się: śmieję się"],
   ["powiedzieć","сказать",["powiem","powiesz","powie","powiemy","powiecie","powiedzą"],"совершенный вид → будущее время"]
  ]}
];

const MOTYL = [
 ["nieść","niosę · niosą","niesiesz · niesie · niesiemy · niesiecie"],
 ["móc","mogę · mogą","możesz · może · możemy · możecie"],
 ["brać","biorę · biorą","bierzesz · bierze · bierzemy · bierzecie"],
 ["jechać","jadę · jadą","jedziesz · jedzie · jedziemy · jedziecie"],
 ["prosić","proszę · proszą","prosisz · prosi · prosimy · prosicie"],
 ["chodzić","chodzę · chodzą","chodzisz · chodzi · chodzimy · chodzicie"]
];

const KALT = [
 ["s → sz","pisać → piszę, piszesz","I"],
 ["k → cz","płakać → płaczę · piec → pieczesz","I"],
 ["g → ż","móc → możesz · strzec → strzeżesz","I"],
 ["r → rz","brać → bierzesz · prać → pierzesz","I"],
 ["t → cz","szeptać → szepczę","I"],
 ["d → dzi","jechać → jedziesz · iść → idziesz","I"],
 ["si → sz","prosić → proszę · musieć → muszę","II"],
 ["zi → ż","wozić → wożę · grozić → grożę","II"],
 ["ci → c","płacić → płacę · wrócić → wrócę","II"],
 ["dzi → dz","chodzić → chodzę · widzieć → widzę","II"],
 ["ździ → żdż","jeździć → jeżdżę","II"],
 ["ści → szcz","czyścić → czyszczę","II"]
];

const ASPEKT_JAK = [
 ["приставка","несовершенный → совершенный","robić → zrobić · pisać → napisać · czytać → przeczytać · jeść → zjeść · pić → wypić · dzwonić → zadzwonić"],
 ["суффикс -wa- · -ywa- · -iwa- · -owa- · -a-","совершенный → вторичный несовершенный","dać → dawać · kupić → kupować · otworzyć → otwierać · zamknąć → zamykać · pokazać → pokazywać · zapisać → zapisywać"],
 ["чередование в корне","без добавления новой приставки","zacząć → zaczynać · wrócić → wracać · spotkać → spotykać · rzucić → rzucać"],
 ["разные слова","супплетивы, учить парой","brać → wziąć · mówić → powiedzieć · widzieć → zobaczyć · oglądać → obejrzeć · kłaść → położyć"]
];

const PAST = [
 ["ja","robiłem","robiłam","robiłom (редко)"],
 ["ty","robiłeś","robiłaś","robiłoś (редко)"],
 ["on / ona / ono","robił","robiła","robiło"],
 ["my","robiliśmy","robiłyśmy","-"],
 ["wy","robiliście","robiłyście","-"],
 ["oni / one","robili","robiły","-"]
];
const PASTIRR = [
 ["iść","szedłem / szłam","szedł · szła","szli · szły","полностью другая основа"],
 ["jeść","jadłem / jadłam","jadł · jadła","jedli · jadły","a → e только в мужско-личном"],
 ["móc","mogłem / mogłam","mógł · mogła","mogli · mogły","mógł - с ó"],
 ["mieć","miałem / miałam","miał · miała","mieli · miały","-eć → -ał, но -eli"],
 ["musieć","musiałem / musiałam","musiał · musiała","musieli · musiały","то же правило"],
 ["chcieć","chciałem / chciałam","chciał · chciała","chcieli · chciały","то же правило"],
 ["wziąć","wziąłem / wzięłam","wziął · wzięła","wzięli · wzięły","муж. ед.: wziąłem, wziąłeś, wziął; жен., ср. и мн. имеют основу wzię-"],
 ["zacząć","zacząłem / zaczęłam","zaczął · zaczęła","zaczęli · zaczęły","муж. ед.: zacząłem, zacząłeś, zaczął; жен., ср. и мн. имеют основу zaczę-"],
 ["znaleźć","znalazłem / znalazłam","znalazł · znalazła","znaleźli · znalazły",""],
 ["nieść","niosłem / niosłam","niósł · niosła","nieśli · niosły","niósł - с ó"],
 ["usiąść","usiadłem / usiadłam","usiadł · usiadła","usiedli · usiadły",""],
 ["być","byłem / byłam","był · była","byli · były","опора для всего остального"]
];

const ASPECT = [
 ["robić","zrobić","делать"],["pisać","napisać","писать"],["czytać","przeczytać","читать"],
 ["jeść","zjeść","есть"],["pić","wypić","пить"],["kupować","kupić","покупать"],
 ["dawać","dać","давать"],["brać","wziąć","брать"],["mówić","powiedzieć","говорить"],
 ["widzieć","zobaczyć","видеть"],["oglądać","obejrzeć","смотреть"],["iść","pójść","идти"],
 ["wracać","wrócić","возвращаться"],["zaczynać","zacząć","начинать"],["kończyć","skończyć","заканчивать"],
 ["otwierać","otworzyć","открывать"],["zamykać","zamknąć","закрывать"],["spotykać się","spotkać się","встречаться"],
 ["sprzedawać","sprzedać","продавать"],["dzwonić","zadzwonić","звонить"],["pytać","zapytać","спрашивать"],
 ["uczyć się","nauczyć się","учиться / научиться; учить / выучить"],["zapamiętywać","zapamiętać","запоминать / запомнить"],["znajdować","znaleźć","находить / найти"]
];

const IMPER_PERSON = [
 ["ty","сама форма повелительного","Przeczytaj umowę. · Przyjdź na czas."],
 ["my","форма ty + -my","Wyłączmy telefony. · Bądźmy uprzejmi."],
 ["wy","форма ty + -cie","Sprawdźcie dane. · Umówcie się z szefem."],
 ["on / ona","niech + форма on: настоящее у несов., простое будущее у сов.","Niech przygotuje prezentację. · Niech wyśle dokumenty."],
 ["oni / one","niech + форма oni","Niech zadzwonią do mnie. · Niech poczekają."],
 ["pan / pani / państwo","niech + pan / pani / państwo + форма on / oni","Niech pan usiądzie. · Niech państwo wejdą."],
 ["ja","niech + форма ja, редко: «дай-ка я»","Niech pomyślę. · Niech zobaczę."]
];
const IMPER = [
 ["pisać","ty piszesz","pisz!","piszmy!","piszcie!","niech pisze! / niech piszą!","I спр.: берём форму ty, убираем окончание"],
 ["mówić","ty mówisz","mów!","mówmy!","mówcie!","niech mówi! / niech mówią!","II спр.: то же самое"],
 ["robić","ty robisz","rób!","róbmy!","róbcie!","niech robi! / niech robią!","o → ó в закрытом слоге"],
 ["czytać","oni czytają","czytaj!","czytajmy!","czytajcie!","niech czyta! / niech czytają!","III спр.: берём форму oni, убираем -ą"],
 ["jeść","oni jedzą","jedz!","jedzmy!","jedzcie!","niech je! / niech jedzą!","IV спр.: от oni"],
 ["prosić","ty prosisz","proś!","prośmy!","proście!","niech prosi! / niech proszą!","si → ś на конце"],
 ["wozić","ty wozisz","woź!","woźmy!","woźcie!","niech wozi! / niech wożą!","zi → ź"],
 ["spać","ty śpisz","śpij!","śpijmy!","śpijcie!","niech śpi! / niech śpią!","непроизносимая основа → -ij"],
 ["zapomnieć","ty zapomnisz","zapomnij!","zapomnijmy!","zapomnijcie!","niech zapomni! / niech zapomną!","то же -ij"],
 ["być","-","bądź!","bądźmy!","bądźcie!","niech będzie! / niech będą!","от будущего времени"],
 ["mieć","ty masz","miej!","miejmy!","miejcie!","niech ma! / niech mają!","нерегулярный"],
 ["wziąć","ty weźmiesz","weź!","weźmy!","weźcie!","niech weźmie! / niech wezmą!","нерегулярный"],
 ["iść","ty idziesz","idź!","idźmy!","idźcie!","niech idzie! / niech idą!",""],
 ["pomóc","ty pomożesz","pomóż!","pomóżmy!","pomóżcie!","niech pomoże! / niech pomogą!",""],
 ["dawać","ty dajesz","dawaj!","dawajmy!","dawajcie!","niech daje! / niech dają!","основа инфинитива dawa- + -j; не путай с dać → daj"],
 ["dać","ty dasz","daj!","dajmy!","dajcie!","niech da! / niech dadzą!","нерегулярный"],
 ["powiedzieć","oni powiedzą","powiedz!","powiedzmy!","powiedzcie!","niech powie! / niech powiedzą!",""]
];

const POWINIEN = [
 ["ja","powinienem","powinnam"],
 ["ty","powinieneś","powinnaś"],
 ["on / ona / ono","powinien","powinna · powinno"],
 ["my","powinniśmy","powinnyśmy"],
 ["wy","powinniście","powinnyście"],
 ["oni / one","powinni","powinny"]
];
const POWINIEN_PAST = [
 ["powinienem był zadzwonić","мне следовало позвонить"],
 ["powinnam była wiedzieć","мне следовало знать"],
 ["powinien był przyjść","ему следовало прийти"],
 ["powinni byli zapytać","им следовало спросить"]
];
const MODAL_MUST = [
 ["muszę iść","должен, обязан","необходимость, обязанность"],
 ["powinienem iść","следует, надо бы","совет и моральный долг - выбор остаётся"],
 ["to musi być prawda","должно быть, наверняка","вывод, а не обязанность: Musi być zmęczony."],
 ["pociąg powinien przyjechać o ósmej","должен, по идее","ожидание, а не долг: Powinno być gotowe."],
 ["trzeba iść","надо","безлично, лица нет вообще"],
 ["mam iść","мне предстоит идти / мне поручено идти","план или поручение в зависимости от контекста: Mam to zrobić do piątku."],
 ["nie muszę iść","не обязан","необходимости нет"],
 ["nie mogę iść","не могу","нет возможности"],
 ["nie wolno iść","нельзя","прямой запрет"]
];

const REKCJA = [
 ["dziękować","komu? za co?","Celownik + za + Biernik","благодарить кого","Dziękuję ci za pomoc.",1],
 ["pomagać","komu?","Celownik","помогать кому","Pomagam mamie."],
 ["dzwonić","do kogo?","do + Dopełniacz","звонить кому","Dzwonię do brata.",1],
 ["szukać","czego?","Dopełniacz","искать что","Szukam pracy.",1],
 ["słuchać","czego?","Dopełniacz","слушать что","Słucham muzyki.",1],
 ["uczyć się","czego?","Dopełniacz","учить что","Uczę się polskiego.",1],
 ["używać","czego?","Dopełniacz","пользоваться чем","Używam telefonu.",1],
 ["potrzebować","czego?","Dopełniacz","нуждаться в чём","Potrzebuję pomocy.",1],
 ["zapomnieć","czego? o czym?","Dopełniacz / o + Miejscownik","забыть что","Zapomniałem kluczy. · Zapomniałem o spotkaniu.",1],
 ["bać się","czego?","Dopełniacz","бояться чего","Boję się psów."],
 ["cieszyć się","z czego?","z + Dopełniacz","радоваться чему","Cieszę się z prezentu.",1],
 ["korzystać","z czego?","z + Dopełniacz","пользоваться чем","Korzystam z internetu.",1],
 ["śmiać się · żartować","z kogo? z czego?","z + Dopełniacz","смеяться, шутить над кем или над чем","Śmieję się z tego.",1],
 ["być dumnym","z kogo?","z + Dopełniacz","гордиться кем","Jestem z ciebie dumny.",1],
 ["składać się","z czego?","z + Dopełniacz","состоять из чего","Egzamin składa się z dwóch części."],
 ["chorować","na co?","na + Biernik","болеть чем","Choruję na grypę.",1],
 ["czekać","na kogo? na co?","na + Biernik","ждать кого или что","Czekam na autobus.",1],
 ["patrzeć","na co?","na + Biernik","смотреть на что","Patrzę na zdjęcie."],
 ["zapraszać","kogo? na co?","na + Biernik / Biernik лица","приглашать кого на что","Zapraszam cię na kawę."],
 ["prosić","o co?","o + Biernik","просить о чём","Proszę o pomoc.",1],
 ["pytać","o co?","o + Biernik","спрашивать о чём","Pytam o cenę.",1],
 ["martwić się","o kogo?","o + Biernik","беспокоиться о ком","Martwię się o ciebie.",1],
 ["dbać","o co?","o + Biernik","заботиться о чём","Dbam o zdrowie.",1],
 ["interesować się","czym?","Narzędnik","интересоваться чем","Interesuję się muzyką."],
 ["zajmować się","kim? czym?","Narzędnik","заниматься кем или чем","Zajmuję się dziećmi."],
 ["opiekować się","kim?","Narzędnik","ухаживать за кем","Opiekuję się babcią.",1],
 ["rozmawiać","z kim? o czym?","o + Miejscownik / z + Narzędnik","разговаривать с кем о чём","Rozmawiam z szefem o pracy."],
 ["spotykać się","z kim?","z + Narzędnik","встречаться с кем","Spotykam się z przyjaciółmi."],
 ["tęsknić","za kim? za czym?","za + Narzędnik","скучать по кому или по чему","Tęsknię za domem.",1],
 ["zakochać się","w kim?","w + Miejscownik","влюбиться в кого","Zakochałem się w niej.",1],
 ["być podobnym","do kogo?","do + Dopełniacz","быть похожим на кого","Jestem podobny do ojca.",1],
 ["ożenić się","z kim?","z + Narzędnik","жениться на ком","Ożenił się z Anną.",1],
 ["wierzyć","w kogo? w co? komu?","w + Biernik / Celownik","верить кому, верить в кого или во что","Wierzę w ciebie. · Wierzę ci."],
 ["gratulować","komu? czego?","Celownik + Dopełniacz","поздравлять с чем","Gratuluję ci sukcesu.",1],
 ["życzyć","komu? czego?","Celownik + Dopełniacz","желать чего","Życzę ci zdrowia."],
 ["grać","w co? na czym?","w + Biernik · na + Miejscownik","играть во что · на чём","Gram w piłkę. Gram na gitarze.",1],
 ["iść","po co?","po + Biernik","идти за чем","Idę po chleb.",1]
];

const REKCJA_ADJ = [
 ["dumny","z + Dopełniacz","гордиться кем","Jestem dumny z syna."],
 ["zadowolony","z + Dopełniacz","доволен чем","Jestem zadowolony z pracy."],
 ["zmęczony","Narzędnik","устал от чего","Jestem zmęczony pracą."],
 ["pewny / pewien","Dopełniacz","уверен в чём","Jestem pewien swojej racji. · pewny siebie"],
 ["podobny","do + Dopełniacz","похож на кого","Jest podobny do ojca."],
 ["gotowy","na + Biernik · do + Dopełniacz","готов к чему","Gotowy na egzamin. · Gotowy do wyjścia."],
 ["zainteresowany","Narzędnik","заинтересован в чём","Jestem zainteresowany ofertą."],
 ["dobry · słaby","w + Miejscownik","силён, слаб в чём","Jestem dobry w matematyce."],
 ["bogaty","w + Biernik","богат чем","Sok bogaty w witaminy."],
 ["odpowiedzialny","za + Biernik","отвечает за что","Jestem odpowiedzialny za projekt."],
 ["wdzięczny","Celownik + za + Biernik","благодарен кому за что","Jestem ci wdzięczny za pomoc."],
 ["zdolny","do + Dopełniacz","способен на что","Zdolny do wszystkiego."],
 ["chory","na + Biernik","болен чем","Jestem chory na grypę."],
 ["zły","na + Biernik","зол на кого","Jestem zły na siebie."],
 ["pełny / pełen","Dopełniacz","полон чего","Pokój pełen ludzi."],
 ["wolny","od + Dopełniacz","свободен от чего","Wolny od podatku."]
];
const REKCJA_FLIP = [
 ["Brat lubi zupę.","Bratu smakuje zupa.","smakować komuś","еда - Mianownik, человек - Celownik","о еде и напитках"],
 ["Lubię ten film.","Podoba mi się ten film.","podobać się komuś","то, что нравится, - Mianownik, человек - Celownik","podobać się - положительное впечатление; lubić - испытывать симпатию"],
 ["Nie mam czasu.","Brakuje mi czasu.","brakować komuś czegoś","человек - Celownik, чего нет - Dopełniacz","глагол всегда в 3-м лице"],
 ["Chcę spać.","Chce mi się spać.","chcieć się komuś","человек - Celownik + инфинитив","nie chce mi się - «мне не хочется», по контексту также «мне лень»"],
 ["Mam ból głowy.","Boli mnie głowa.","boleć kogoś","часть тела - Mianownik, человек - Biernik","boli mnie, boli go, bolą mnie nogi"],
 ["Zdałem egzamin.","Udało mi się zdać egzamin.","udać się komuś","человек - Celownik + инфинитив","подчёркивает успешный результат: удалось"],
 ["To jest dla mnie ważne.","Zależy mi na tym.","zależeć komuś na czymś","человек - Celownik, na + Miejscownik","zależy mi na pracy, na tobie"],
 ["To mnie zaciekawiło.","Zainteresowałem się tym.","zainteresować się czymś","обратно: человек - подлежащее, предмет - Narzędnik","interesuje mnie historia = interesuję się historią"]
];

const PRZEKSZT = [
 ["Wujek jest dobrym pianistą.","gra na","Wujek dobrze gra na fortepianie.","деятель → глагол, прилагательное → наречие"],
 ["Potrzebny mi jest chleb.","potrzebuję","Potrzebuję chleba.","potrzebować + Dopełniacz"],
 ["Cieszy się, że dostała tort.","cieszy się z","Cieszy się z otrzymania tortu.","придаточное → cieszyć się z + Dopełniacz"],
 ["Postaw lampę obok stolika.","przy","Postaw lampę przy stoliku.","obok + Dopełniacz → przy + Miejscownik"],
 ["Tomek zapomniał, że ma spotkanie.","zapomniał","Tomek zapomniał o spotkaniu.","придаточное → o + Miejscownik"],
 ["Kasia trzyma się z dala od tłumów.","unika","Kasia unika tłumów.","unikać + Dopełniacz"],
 ["Historia należy do zainteresowań Anny.","interesuje się","Anna interesuje się historią.","interesować się + Narzędnik"]
];

const REKCJA_N = [
 ["problem","z + Narzędnik","Mam problem z komputerem."],
 ["ochota","na + Biernik","Mam ochotę na kawę."],
 ["czas","na + Biernik","Nie mam czasu na to."],
 ["powód","do + Dopełniacz","Nie ma powodu do zmartwień."],
 ["prawo","do + Dopełniacz","Masz prawo do urlopu."],
 ["wpływ","na + Biernik","To ma wpływ na zdrowie."],
 ["zgoda","na + Biernik","Zgoda na przetwarzanie danych."],
 ["pomysł","na + Biernik","Mam pomysł na wakacje."],
 ["dostęp","do + Dopełniacz","dostęp do internetu"],
 ["strach","przed + Narzędnik","strach przed lataniem"],
 ["tęsknota","za + Narzędnik","tęsknota za domem"],
 ["brak","Dopełniacz","brak czasu · z braku miejsca"],
 ["okazja","do + Dopełniacz","okazja do świętowania"]
];

const RUCH = [
 ["iść","chodzić","идти / ходить","Idę do sklepu. · Chodzę tam co dzień."],
 ["jechać","jeździć","ехать / ездить","Jadę do Krakowa. · Jeżdżę pociągiem."],
 ["biec","biegać","бежать / бегать","Biegnę na autobus. · Biegam rano."],
 ["lecieć","latać","лететь / летать","Lecę do Wilna. · Latam rzadko."],
 ["nieść","nosić","нести / носить","Niosę torbę. · Codziennie noszę torbę do pracy."],
 ["wieźć","wozić","везти / возить","Wiozę dzieci. · Wożę je do szkoły."],
 ["płynąć","pływać","плыть / плавать","Płynę do brzegu. · Pływam w basenie."]
];
const PREF = [
 ["pójść","пойти","Pójdę tam jutro."],
 ["przyjść","прийти","Przyszedł o piątej."],
 ["wyjść","выйти","Wyszła z domu."],
 ["wejść","войти","Wejdź, proszę!"],
 ["przejść","перейти","Przejdź przez ulicę."],
 ["dojść","дойти","Jak dojść do dworca?"],
 ["odejść","отойти, уйти","Odszedł od okna."],
 ["obejść","обойти","Obeszliśmy całe miasto."]
];

const IMIES_CZ = [
 ["czytać","oni czytają","czytający / czytająca / czytające","читающий"],
 ["pracować","oni pracują","pracujący","работающий"],
 ["spać","oni śpią","śpiący","спящий"],
 ["iść","oni idą","idący","идущий"],
 ["palić","oni palą","palący","курящий"],
 ["mieszkać","oni mieszkają","mieszkający","проживающий"]
];
const IMIES_B = [
 ["-ać → -any","przeczytać → przeczytany · napisać → napisany · sprzedać → sprzedany"],
 ["у многих глаголов на -ić / -yć → -ony, с тем же чередованием, что в 1-м лице","zrobić → zrobiony · kupić → kupiony · zaprosić → zaproszony · zapłacić → zapłacony"],
 ["у некоторых глаголов на -eć → -any / -iany","widzieć → widziany · słyszeć → słyszany"],
 ["у многих на -ąć / -nąć → -ęty; ср. ciągnąć → ciągniony","zamknąć → zamknięty · wziąć → wzięty · zająć → zajęty · zacząć → zaczęty"],
 ["у части глаголов с односложной бесприставочной основой на гласный → -ty","umyć → umyty · pić → pity · zabić → zabity · nakryć → nakryty"],
 ["нерегулярное","otworzyć → otwarty"]
];
const IMIES_SIGNS = [
 ["Zamknięte","закрыто"],["Otwarte","открыто"],["Zajęte","занято"],
 ["Zarezerwowane","забронировано"],["Sprzedane","продано"],["dla palących","для курящих"]
];
const IMIES_PRZYS = [
 ["współczesny · -ąc","одновременно, только несов. вид; у być - от будущего będą, не от są","oni czytają → czytając · oni będą → będąc","Idąc do pracy, słucham muzyki. · Czekając na autobus, czytam."],
 ["uprzedni · -wszy / -łszy","раньше главного действия, только сов. вид","zrobić → zrobiwszy · przyjść → przyszedłszy","Zrobiwszy zakupy, wróciłem do domu."]
];
const PASSIVE_Z = [
 ["zostać + причастие","событие, совершенный вид","Dom został zbudowany w 1900 roku. · Zostałem zaproszony na ślub. · Bilet został kupiony online."],
 ["być + причастие","состояние, регулярное или текущее действие","Sklep jest otwarty od dziewiątej. · Obiad jest już zrobiony. · Faktury są wystawiane co miesiąc."]
];
const VNOUN = [
 ["-ać → -anie","czytać → czytanie · pisać → pisanie · parkować → parkowanie · sprzątać → sprzątanie"],
 ["у многих глаголов на -ić / -yć / -eć → -enie","palić → palenie · mówić → mówienie · myśleć → myślenie · uczyć się → uczenie się"],
 ["у ряда глаголов на -ąć и основ на гласный → -cie","zamknąć → zamknięcie · myć → mycie · żyć → życie · wziąć → wzięcie"],
 ["нерегулярное","otworzyć → otwarcie"]
];
const VNOUN_SIGNS = [
 ["Zakaz palenia","курить запрещено"],
 ["Zakaz parkowania","парковка запрещена"],
 ["Godziny otwarcia","часы работы"],
 ["Do wynajęcia","сдаётся"],
 ["Mycie rąk obowiązkowe","мытьё рук обязательно"],
 ["Uwaga, malowanie!","осторожно, идёт покраска"]
];

const VERBS = [
 ["być","быть","-","jestem","jesteś","są","był","była","-"],
 ["mieć","иметь","III","mam","masz","mają","miał","miała","-"],
 ["robić","делать","II","robię","robisz","robią","robił","robiła","zrobić"],
 ["mówić","говорить","II","mówię","mówisz","mówią","mówił","mówiła","powiedzieć"],
 ["wiedzieć","знать, że… (с придаточным)","IV","wiem","wiesz","wiedzą","wiedział","wiedziała","-"],
 ["znać","знать (кого/что)","III","znam","znasz","znają","znał","znała","poznać"],
 ["myśleć","думать","II","myślę","myślisz","myślą","myślał","myślała","pomyśleć"],
 ["chcieć","хотеть","I","chcę","chcesz","chcą","chciał","chciała","-"],
 ["móc","мочь","I","mogę","możesz","mogą","mógł","mogła","-"],
 ["musieć","быть должным","II","muszę","musisz","muszą","musiał","musiała","-"],
 ["iść","идти","I","idę","idziesz","idą","szedł","szła","pójść"],
 ["chodzić","ходить","II","chodzę","chodzisz","chodzą","chodził","chodziła","-"],
 ["jechać","ехать","I","jadę","jedziesz","jadą","jechał","jechała","pojechać"],
 ["jeździć","ездить","II","jeżdżę","jeździsz","jeżdżą","jeździł","jeździła","-"],
 ["przyjść","прийти","I","przyjdę","przyjdziesz","przyjdą","przyszedł","przyszła","сов."],
 ["brać","брать","I","biorę","bierzesz","biorą","brał","brała","wziąć"],
 ["wziąć","взять","I","wezmę","weźmiesz","wezmą","wziął","wzięła","сов."],
 ["dawać","давать","I","daję","dajesz","dają","dawał","dawała","dać"],
 ["dać","дать","III","dam","dasz","dadzą","dał","dała","сов."],
 ["jeść","есть, кушать","IV","jem","jesz","jedzą","jadł","jadła","zjeść"],
 ["pić","пить","I","piję","pijesz","piją","pił","piła","wypić"],
 ["czytać","читать","III","czytam","czytasz","czytają","czytał","czytała","przeczytać"],
 ["pisać","писать","I","piszę","piszesz","piszą","pisał","pisała","napisać"],
 ["mieszkać","жить, проживать","III","mieszkam","mieszkasz","mieszkają","mieszkał","mieszkała","zamieszkać"],
 ["pracować","работать","I","pracuję","pracujesz","pracują","pracował","pracowała","-"],
 ["kupować","покупать","I","kupuję","kupujesz","kupują","kupował","kupowała","kupić"],
 ["kupić","купить","II","kupię","kupisz","kupią","kupił","kupiła","сов."],
 ["płacić","платить","II","płacę","płacisz","płacą","płacił","płaciła","zapłacić"],
 ["lubić","любить; lubię coś - мне что-то нравится","II","lubię","lubisz","lubią","lubił","lubiła","polubić"],
 ["kochać","любить","III","kocham","kochasz","kochają","kochał","kochała","pokochać"],
 ["widzieć","видеть","II","widzę","widzisz","widzą","widział","widziała","zobaczyć"],
 ["patrzeć","смотреть на","II","patrzę","patrzysz","patrzą","patrzył","patrzyła","popatrzeć"],
 ["oglądać","смотреть (фильм)","III","oglądam","oglądasz","oglądają","oglądał","oglądała","obejrzeć"],
 ["słuchać","слушать","III","słucham","słuchasz","słuchają","słuchał","słuchała","posłuchać"],
 ["słyszeć","слышать","II","słyszę","słyszysz","słyszą","słyszał","słyszała","usłyszeć"],
 ["rozumieć","понимать","IV","rozumiem","rozumiesz","rozumieją","rozumiał","rozumiała","zrozumieć"],
 ["umieć","уметь","IV","umiem","umiesz","umieją","umiał","umiała","-"],
 ["uczyć się","учиться","II","uczę się","uczysz się","uczą się","uczył się","uczyła się","nauczyć się"],
 ["pamiętać","помнить","III","pamiętam","pamiętasz","pamiętają","pamiętał","pamiętała","zapamiętać"],
 ["zapomnieć","забыть","II","zapomnę","zapomnisz","zapomną","zapomniał","zapomniała","сов."],
 ["spać","спать","II","śpię","śpisz","śpią","spał","spała","-"],
 ["wstawać","вставать","I","wstaję","wstajesz","wstają","wstawał","wstawała","wstać"],
 ["stać","стоять","II","stoję","stoisz","stoją","stał","stała","-"],
 ["siedzieć","сидеть","II","siedzę","siedzisz","siedzą","siedział","siedziała","usiąść"],
 ["leżeć","лежать","II","leżę","leżysz","leżą","leżał","leżała","-"],
 ["czekać","ждать","III","czekam","czekasz","czekają","czekał","czekała","poczekać"],
 ["szukać","искать","III","szukam","szukasz","szukają","szukał","szukała","znaleźć"],
 ["znaleźć","найти","I","znajdę","znajdziesz","znajdą","znalazł","znalazła","сов."],
 ["pytać","спрашивать","III","pytam","pytasz","pytają","pytał","pytała","zapytać"],
 ["prosić","просить","II","proszę","prosisz","proszą","prosił","prosiła","poprosić"],
 ["dziękować","благодарить","I","dziękuję","dziękujesz","dziękują","dziękował","dziękowała","podziękować"],
 ["przepraszać","извиняться","III","przepraszam","przepraszasz","przepraszają","przepraszał","przepraszała","przeprosić"],
 ["rozmawiać","разговаривать","III","rozmawiam","rozmawiasz","rozmawiają","rozmawiał","rozmawiała","porozmawiać"],
 ["dzwonić","звонить","II","dzwonię","dzwonisz","dzwonią","dzwonił","dzwoniła","zadzwonić"],
 ["otwierać","открывать","III","otwieram","otwierasz","otwierają","otwierał","otwierała","otworzyć"],
 ["otworzyć","открыть","II","otworzę","otworzysz","otworzą","otworzył","otworzyła","сов."],
 ["zamykać","закрывать","III","zamykam","zamykasz","zamykają","zamykał","zamykała","zamknąć"],
 ["zamknąć","закрыть","I","zamknę","zamkniesz","zamkną","zamknął","zamknęła","сов."],
 ["zaczynać","начинать","III","zaczynam","zaczynasz","zaczynają","zaczynał","zaczynała","zacząć"],
 ["zacząć","начать","I","zacznę","zaczniesz","zaczną","zaczął","zaczęła","сов."],
 ["kończyć","заканчивать","II","kończę","kończysz","kończą","kończył","kończyła","skończyć"],
 ["wracać","возвращаться","III","wracam","wracasz","wracają","wracał","wracała","wrócić"],
 ["wrócić","вернуться","II","wrócę","wrócisz","wrócą","wrócił","wróciła","сов."],
 ["spotykać się","встречаться","III","spotykam się","spotykasz się","spotykają się","spotykał się","spotykała się","spotkać się"],
 ["gotować","готовить","I","gotuję","gotujesz","gotują","gotował","gotowała","ugotować"],
 ["sprzątać","убирать","III","sprzątam","sprzątasz","sprzątają","sprzątał","sprzątała","posprzątać"],
 ["myć się","мыться","I","myję się","myjesz się","myją się","mył się","myła się","umyć się"],
 ["bać się","бояться","II","boję się","boisz się","boją się","bał się","bała się","-"],
 ["tańczyć","танцевать","II","tańczę","tańczysz","tańczą","tańczył","tańczyła","zatańczyć"],
 ["śpiewać","петь","III","śpiewam","śpiewasz","śpiewają","śpiewał","śpiewała","zaśpiewać"],
 ["grać","играть","III","gram","grasz","grają","grał","grała","zagrać"],
 ["nieść","нести","I","niosę","niesiesz","niosą","niósł","niosła","zanieść"],
 ["pomagać","помогать","III","pomagam","pomagasz","pomagają","pomagał","pomagała","pomóc"],
 ["pomóc","помочь","I","pomogę","pomożesz","pomogą","pomógł","pomogła","сов."],
 ["żyć","жить","I","żyję","żyjesz","żyją","żył","żyła","-"],
 ["lecieć","лететь","II","lecę","lecisz","lecą","leciał","leciała","polecieć"],
 ["biec","бежать","I","biegnę","biegniesz","biegną","biegł","biegła","pobiec"],
 ["sprzedawać","продавать","I","sprzedaję","sprzedajesz","sprzedają","sprzedawał","sprzedawała","sprzedać"],
 ["zostać","остаться; стать","I","zostanę","zostaniesz","zostaną","został","została","сов."],
 ["należeć","принадлежать; należy - следует","II","należę","należysz","należą","należał","należała","-"],
 ["czuć się","чувствовать себя","I","czuję się","czujesz się","czują się","czuł się","czuła się","poczuć się"],
 ["wydawać się","казаться","I","wydaję się","wydajesz się","wydają się","wydawał się","wydawała się","wydać się"],
 ["wyglądać","выглядеть","III","wyglądam","wyglądasz","wyglądają","wyglądał","wyglądała","-"],
 ["udać się","отправиться; udało się komuś - у кого-то получилось","III","udam się","udasz się","udadzą się","udał się","udała się","сов."],
 ["okazać się","оказаться, выясниться","I","okażę się","okażesz się","okażą się","okazał się","okazała się","сов."],
 ["uważać","считать, полагать; быть осторожным","III","uważam","uważasz","uważają","uważał","uważała","-"],
 ["prowadzić","вести; водить","II","prowadzę","prowadzisz","prowadzą","prowadził","prowadziła","poprowadzić"],
 ["potrafić","уметь, быть в состоянии","II","potrafię","potrafisz","potrafią","potrafił","potrafiła","-"],
 ["próbować","пробовать, пытаться","I","próbuję","próbujesz","próbują","próbował","próbowała","spróbować"],
 ["pojawiać się","появляться","III","pojawiam się","pojawiasz się","pojawiają się","pojawiał się","pojawiała się","pojawić się"],
 ["dostawać","получать","I","dostaję","dostajesz","dostają","dostawał","dostawała","dostać"],
 ["oznaczać","значить, обозначать, отмечать","III","oznaczam","oznaczasz","oznaczają","oznaczał","oznaczała","oznaczyć"],
 ["działać","действовать; работать","III","działam","działasz","działają","działał","działała","zadziałać"],
 ["opowiadać","рассказывать","III","opowiadam","opowiadasz","opowiadają","opowiadał","opowiadała","opowiedzieć"],
 ["trwać","длиться, продолжаться","III","trwam","trwasz","trwają","trwał","trwała","-"],
 ["istnieć","существовать","I","istnieję","istniejesz","istnieją","istniał","istniała","-"],
 ["liczyć","считать; рассчитывать на","II","liczę","liczysz","liczą","liczył","liczyła","policzyć"],
 ["wierzyć","верить","II","wierzę","wierzysz","wierzą","wierzył","wierzyła","uwierzyć"],
 ["potrzebować","нуждаться в чём-либо","I","potrzebuję","potrzebujesz","potrzebują","potrzebował","potrzebowała","-"],
 ["powiedzieć","сказать","IV","powiem","powiesz","powiedzą","powiedział","powiedziała","сов."]
];

const TRAIN_IRR = [
 ["iść","szedłem","szli"],
 ["przyjść","przyszedłem","przyszli"],
 ["jeść","jadłem","jedli"],
 ["znaleźć","znalazłem","znaleźli"],
 ["nieść","niosłem","nieśli"]
];
const TRAIN_PAST_VARIANTS = {otworzyć:["otwarł", "otwarła"]};
const TRAIN_BYC_PRES = ["jestem","jesteś","jest","jesteśmy","jesteście","są"];
const TRAIN_AUX = ["będę","będziesz","będzie","będziemy","będziecie","będą"];

const NUM = [
 [0,"zero"],[1,"jeden"],[2,"dwa"],[3,"trzy"],[4,"cztery"],[5,"pięć"],[6,"sześć"],[7,"siedem"],
 [8,"osiem"],[9,"dziewięć"],[10,"dziesięć"],[11,"jedenaście"],[12,"dwanaście"],[13,"trzynaście"],
 [14,"czternaście"],[15,"piętnaście"],[16,"szesnaście"],[17,"siedemnaście"],[18,"osiemnaście"],
 [19,"dziewiętnaście"],[20,"dwadzieścia"]
];
const NUM10 = [
 [30,"trzydzieści"],[40,"czterdzieści"],[50,"pięćdziesiąt"],[60,"sześćdziesiąt"],
 [70,"siedemdziesiąt"],[80,"osiemdziesiąt"],[90,"dziewięćdziesiąt"],[100,"sto"],
 [200,"dwieście"],[300,"trzysta"],[400,"czterysta"],[500,"pięćset"],[600,"sześćset"],
 [700,"siedemset"],[800,"osiemset"],[900,"dziewięćset"],["1 000","tysiąc"],["10⁶","milion"]
];
const ORD = [
 [1,"pierwszy"],[2,"drugi"],[3,"trzeci"],[4,"czwarty"],[5,"piąty"],[6,"szósty"],[7,"siódmy"],
 [8,"ósmy"],[9,"dziewiąty"],[10,"dziesiąty"],[11,"jedenasty"],[12,"dwunasty"],[13,"trzynasty"],
 [14,"czternasty"],[15,"piętnasty"],[16,"szesnasty"],[17,"siedemnasty"],[18,"osiemnasty"],
 [19,"dziewiętnasty"],[20,"dwudziesty"],[30,"trzydziesty"],[40,"czterdziesty"],[50,"pięćdziesiąty"],
 [100,"setny"],[1000,"tysięczny"]
];

const NDEKL = [
 ["Mianownik","dwa · dwie · dwaj / dwóch","trzy · trzej / trzech","cztery · czterej / czterech","pięć · pięciu"],
 ["Dopełniacz","dwóch","trzech","czterech","pięciu"],
 ["Celownik","dwóm","trzem","czterem","pięciu"],
 ["Biernik","dwa · dwie · dwóch","trzy · trzech","cztery · czterech","pięć · pięciu"],
 ["Narzędnik","dwoma · dwiema","trzema","czterema","pięcioma"],
 ["Miejscownik","dwóch","trzech","czterech","pięciu"]
];

const NAGR = [
 ["1","Mianownik ед. ч.","jeden dom · jedna książka · jedno okno","jest / był, była, było"],
 ["2, 3, 4","Mianownik мн. ч.","dwa domy · trzy książki · cztery okna","są / były"],
 ["0, 5-19","Dopełniacz мн. ч.","pięć domów · dziesięć książek · czternaście okien","jest / było"],
 ["22, 23, 24","Mianownik мн. ч.","dwadzieścia dwa domy · trzydzieści trzy książki","są / były"],
 ["21, 31, 41...","Dopełniacz мн. ч.","dwadzieścia jeden domów · trzydzieści jeden książek","jest / było"],
 ["25, 35, 100...","Dopełniacz мн. ч.","dwadzieścia pięć domów · sto okien","jest / było"]
];

const MOSNUM = [
 ["dwaj · trzej · czterej","Mianownik мн. ч.","глагол во мн. ч.","Dwaj studenci czytają. · Trzej panowie śpiewali."],
 ["dwóch · trzech · czterech","Dopełniacz мн. ч.","глагол в ср. роде ед. ч.","Dwóch studentów czyta. · Trzech panów śpiewało."],
 ["pięciu · sześciu · dziesięciu","Dopełniacz мн. ч.","глагол в ср. роде ед. ч.","Pięciu studentów czekało. · Dwudziestu ludzi przyszło."]
];

const ZBIOR = [
 ["dwoje","двое","dwoje dzieci · dwoje ludzi"],
 ["troje","трое","troje rodzeństwa · troje drzwi"],
 ["czworo","четверо","czworo studentów - смешанная группа студентов"],
 ["pięcioro","пятеро","pięcioro kurcząt"],
 ["oboje","оба / обе (собирательное)","oboje rodzice (не «rodziców») · obojga rodziców · oboje dzieci"],
 ["kilkoro","несколько (собирательное)","kilkoro znajomych · kilkoro drzwi"]
];

const ULAM = [
 ["1/2","pół · połowa (существительное)","pół godziny · połowa klasy · o pół roku starszy"],
 ["1/4","ćwierć","ćwierć litra · kwadrans - это четверть часа"],
 ["3/4","trzy czwarte","trzy czwarte szklanki"],
 ["1,5","półtora · półtorej","półtora roku (м. и ср.) · półtorej godziny (ж.)"],
 ["2,5","dwa i pół","dwa i pół tygodnia"]
];
const DZIES = [
 ["0,5","zero przecinek pięć"],
 ["3,14","trzy przecinek czternaście"],
 ["2,75","dwa przecinek siedemdziesiąt pięć"],
 ["1,20 zł","jeden złoty dwadzieścia groszy"],
 ["36,6°","trzydzieści sześć przecinek sześć stopnia"]
];
const GODZ_URZ = [
 ["13:00","trzynasta","o trzynastej"],
 ["14:30","czternasta trzydzieści","o czternastej trzydzieści"],
 ["17:45","siedemnasta czterdzieści pięć","o siedemnastej czterdzieści pięć"],
 ["20:00","dwudziesta","o dwudziestej"],
 ["21:15","dwudziesta pierwsza piętnaście","o dwudziestej pierwszej piętnaście"],
 ["23:50","dwudziesta trzecia pięćdziesiąt","o dwudziestej trzeciej pięćdziesiąt"]
];
const PROCENT = [
 ["1%","jeden procent"],
 ["2%","dwa procent"],
 ["5%","pięć procent"],
 ["20%","dwadzieścia procent"],
 ["0,5%","pół procent"],
 ["100%","sto procent"]
];

const MIES = [
 ["styczeń","stycznia","январь"],["luty","lutego","февраль"],["marzec","marca","март"],
 ["kwiecień","kwietnia","апрель"],["maj","maja","май"],["czerwiec","czerwca","июнь"],
 ["lipiec","lipca","июль"],["sierpień","sierpnia","август"],["wrzesień","września","сентябрь"],
 ["październik","października","октябрь"],["listopad","listopada","ноябрь"],["grudzień","grudnia","декабрь"]
];
const DNI = [
 ["poniedziałek","w poniedziałek","понедельник"],["wtorek","we wtorek","вторник"],
 ["środa","w środę","среда"],["czwartek","w czwartek","четверг"],["piątek","w piątek","пятница"],
 ["sobota","w sobotę","суббота"],["niedziela","w niedzielę","воскресенье"]
];
const GODZ = [
 ["13:00","pierwsza","o pierwszej"],
 ["14:15","kwadrans po drugiej · druga piętnaście","kwadrans po drugiej"],
 ["14:30","wpół do trzeciej","o wpół do trzeciej"],
 ["14:45","za kwadrans trzecia","za kwadrans trzecia"],
 ["15:10","dziesięć po trzeciej","dziesięć po trzeciej"],
 ["15:50","za dziesięć czwarta","za dziesięć czwarta"]
];

const CONJ_COORD = [
 ["i","и","Kupiłem chleb i mleko.","без запятой, просто соединяет"],
 ["a","а","On czyta, a ja piszę.","лёгкое противопоставление, с запятой"],
 ["ale","но","Chciałem pójść, ale nie mogłem.","сильное противопоставление, с запятой"],
 ["lub / albo","или","Herbata lub kawa. · Albo ty, albo ja.","albo часто взаимоисключающее"],
 ["ani… ani","ни… ни","Nie mam ani czasu, ani pieniędzy.","двойное отрицание при глаголе сохраняется"],
 ["więc / zatem","поэтому, итак","Spóźniłem się, więc pobiegłem.","следствие"],
 ["dlatego","поэтому","Byłem chory, dlatego nie przyszedłem.","следствие; отдельное dlatego нейтрально"],
 ["natomiast / jednak","однако, зато","Ja lubię herbatę, natomiast on kawę. · Chciałem wyjść. Zostałem jednak w domu.","оба выражают противопоставление, но не всегда взаимозаменяемы: natomiast сопоставляет элементы, jednak мобильнее в предложении"],
 ["czyli","то есть","Jest weekend, czyli sobota i niedziela.","пояснение"],
 ["oraz","а также","Zaprosiłem rodzinę oraz przyjaciół.","соединяет однородные элементы; по значению близок i"]
];
const CONJ_SUB = [
 ["że","что","Wiem, że przyjdzie.","вводит содержание мысли или высказывания"],
 ["żeby / aby","чтобы","Chcę, żebyś przyszedł.","цель или желание; личное окончание присоединяется к żeby: żebyś, żebyśmy. В самостоятельном восклицании это частица: <a href='#s-part'>Żebyś wiedział!</a>"],
 ["ponieważ","потому что, поскольку","Nie przyszedłem, ponieważ byłem chory. · Ponieważ byłem chory, nie przyszedłem.","нейтральное, частое в письменной и официальной речи; может открывать предложение"],
 ["gdyż","так как, ибо","Nie przyszedłem, gdyż byłem chory.","книжное; имеет фиксированную позицию между главной частью и последующим объяснением"],
 ["bo","потому что","Nie przyszedłem, bo byłem chory.","нейтрально, в том числе в разговорной речи"],
 ["jeśli / jeżeli","если","Jeśli będziesz gotowy, zadzwoń.","условие"],
 ["gdyby","если бы","Gdybym miał czas, poszedłbym.","гипотетическое условие; возможен и инфинитив: Gdyby tak wyjechać wcześniej…"],
 ["gdy / kiedy","когда","Zadzwonię, gdy przyjadę.",""],
 ["chociaż / mimo że","хотя, несмотря на то что","Poszedłem, chociaż padał deszcz.",""],
 ["zanim","прежде чем","Zanim wyjdziesz, zamknij okno.",""],
 ["odkąd","с тех пор как","Odkąd tu mieszkam, jestem szczęśliwy.",""],
 ["dopóki (nie)","пока (не)","Dopóki czekam, czytam. · Czekam, dopóki nie zadzwonisz.","dopóki - пока длится состояние; dopóki nie может указывать на границу события или на длительность отрицательного состояния. Вид глагола выбирается по смыслу, а не по союзу: <span class='pl'>Dopóki nie widać rośliny, nie domyślamy się jej istnienia</span>"],
 ["skoro","раз уж, поскольку","Skoro już tu jesteś, zostań na obiad.",""]
];

const PART = [
 ["no","ну","No dobrze, mów. · No i co? · Chodź no tutaj!","Самая частая в разговоре. Не «но» - «но» это <span class='pl'>ale</span>."],
 ["czy","ли","Czy jesteś głodny? · Nie wiem, czy przyjdzie.","Открывает вопрос, на который отвечают «да/нет». В разговоре часто опускается. В <span class='pl'>nie wiem, czy…</span> это уже союз - см. <a href='#s-conj'>Союзы</a>."],
 ["chyba","наверное, кажется","Chyba tak. · Chyba będzie padać.","Неуверенность. <span class='pl'>chyba że</span> - «разве что»."],
 ["może","может быть","Może pójdziemy do kina? · Może masz rację.","Ещё и мягкое предложение."],
 ["pewnie","наверняка","Pewnie śpi. · No pewnie!","<span class='pl'>No pewnie!</span> - «ну конечно!»"],
 ["niech","пусть","Niech pan wejdzie. · Niech oni poczekają.","Повелительное для 3-го лица и вежливое обращение."],
 ["oby","хоть бы, дай бог","Oby się udało! · Oby nie padało.","Пожелание."],
 ["żeby","чтобы, вот бы","Żeby tylko zdążyć!","В придаточном это союз (<a href='#s-conj'>Союзы</a>), здесь - частица желания в самостоятельном восклицании. Сливается с окончаниями: żebym, żebyś, żebyśmy."],
 ["przecież","ведь","Przecież mówiłem! · Przecież to oczywiste.","Возражение и напоминание."],
 ["właśnie","именно, как раз","Właśnie o tym mówię. · Właśnie!","Одиночное <span class='pl'>Właśnie!</span> = «вот именно!»"],
 ["akurat","как раз","Jest akurat pięć jabłek. · Akurat!","Одиночное <span class='pl'>Akurat!</span> - ирония: «ага, конечно»."],
 ["naprawdę","правда, действительно","Naprawdę nie wiem. · Naprawdę?","Проверка и усиление."],
 ["tylko","только","Mam tylko pięć złotych. · Tylko nie to!","Ограничение."],
 ["nawet","даже","Nawet nie wiedziałem. · Nawet ładne.","Усиление."],
 ["wcale","вовсе","Wcale nie! · Wcale mi się nie podoba.","Почти всегда с <span class='pl'>nie</span>."],
 ["dopiero","только, пока лишь","Dopiero przyszedł. · Przeczytałem dopiero trzy strony.","Может указывать на время или на количество, которое говорящий считает небольшим."],
 ["owszem","да, конечно","Owszem, zgadzam się.","Вежливое, чуть книжное согласие, часто с оговоркой следом: <span class='pl'>Owszem, ale…</span>"],
 ["ależ","да что ты, ну конечно","Ależ oczywiście! · Ależ nie!","Эмоциональное усиление."],
 ["niby","якобы, вроде","Niby się uczy. · Niby wszystko dobrze.","Говорящий сомневается в чужих словах или оговаривает собственное впечатление."],
 ["raczej","скорее","Raczej nie. · Raczej tak.","Мягкий ответ вместо резкого «нет»."],
 ["aż","аж","Aż tyle? · Czekałem aż trzy godziny.","Удивление количеству."],
 ["ani","ни","Ani słowa! · Ani jeden.","Усиленное отрицание."]
];
const PARTKL = [
 ["вопросительные","czy, czyż, czyżby","Czy Ania wróciła?"],
 ["утвердительные","tak, no, owszem, wszak","Tak, trochę."],
 ["отрицательные","nie, ani, wcale","To nie jest problem."],
 ["условные","by, bym, byś, byśmy, byście","On by to zrobił dobrze."],
 ["сомнения","chyba, może, pewnie, bodaj","Może mógłbyś wysłać mi maila."],
 ["побудительные","niech, oby, żeby","Niech ona to skończy!"],
 ["усилительные","przecież, ależ, -że, to, nawet","Ależ oczywiście!"],
 ["ограничительные","tylko, jedynie","Mam tylko pięć złotych."],
 ["неопределённые","byle, lada, -kolwiek, -ś","Nie rzucaj byle gdzie."]
];
const PARTPIS = [
 ["слитно","-że, -ż с глаголами и вопросительными","idźże! · chodźże! · dlaczegoż · cóż · któż"],
 ["слитно","by, bym, byś с личной формой глагола","zrobiłbym · chciałabyś · poszliby"],
 ["слитно","закреплённые слова - целиком, а не «союз + by»","aby · ażeby · byleby · chociażby · choćby · czyżby · gdyby · jakby · jakoby · niby · żeby · oby"],
 ["слитно","обычно nie с существительными, прилагательными, наречиями от прилагательных и причастиями-прилагательными; отдельно, например, при явном противопоставлении или при отрицании существительного в роли сказуемого: To nie kot. Перед прописной буквой возможен дефис: nie-Polak","nieprawda · niegrzeczny · niedaleko · niepalący"],
 ["слитно · норма-2026","при обычном отрицании nie с прилагательными и образованными от них наречиями во всех степенях; при противопоставлении отдельно: nie lepszy, lecz gorszy","nielepszy · nienajlepszy · niegorzej · nienajlepiej"],
 ["раздельно","no, czy, niech, oby, bodaj как отдельные слова","Podejdź no tutaj! · Czy wiesz? · Niech wejdzie."],
 ["раздельно","nie с глаголами","nie wiem · nie mam · nie chcę"],
 ["раздельно","nie со словами глагольного значения. Отдельно запомни слитное niepodobna («невозможно»)","nie można · nie trzeba · nie warto · nie wolno · nie brak · nie wiadomo"],
 ["раздельно","nie с деепричастиями и формами на -no / -to","nie będąc · nie zjadłszy · nie znaleziono · nie wykryto"],
 ["раздельно","обычное отрицание перед числительным или местоимением","nie pięć · nie ja · nie ten"],
 ["раздельно · норма-2026","by после союза - всегда","czy by · bo by · jeśli byś · to byś"],
 ["раздельно","by, bym, byś после существительного, прилагательного, наречия, числительного или местоимения","On by to zrobił · My byśmy dokończyli · Czerwony by się zrobił"],
 ["раздельно","by с безличными формами","można by · trzeba by · warto by"]
];
const POTOCZNE = [
 ["w sumie","в общем, если подумать","W sumie masz rację. · W sumie to nie wiem.","Подводит итог или смягчает мнение. Разговорное, но не грубое."],
 ["po prostu","просто","Po prostu nie chcę. · To po prostu działa.","Оборот уместен и в речи, и на письме."],
 ["właściwie","собственно, вообще-то","Właściwie to nie mój problem. · O co właściwie chodzi?","Вводит уточнение или мягкое возражение."],
 ["tak naprawdę","на самом деле","Tak naprawdę chodzi o pieniądze.","Уточняет, что говорящий считает действительным, иногда вопреки сказанному раньше."],
 ["w każdym razie","в любом случае","W każdym razie zadzwoń wieczorem.","Возвращает к главному после отступления."],
 ["swoją drogą","кстати, между прочим","Swoją drogą, to dobry pomysł.","Вводит побочное замечание, часто с одобрением."],
 ["przy okazji","заодно, кстати","Przy okazji, masz chwilę?","Добавляет просьбу, вопрос или побочное замечание к разговору."],
 ["chodzi o to, że","дело в том, что","Chodzi o to, że nie mam czasu.","Рабочий зачин объяснения или отказа."],
 ["że tak powiem","так сказать","To był, że tak powiem, eksperyment.","Оговорка при неточном слове. Выделяется запятыми."],
 ["powiem szczerze","скажу честно","Powiem szczerze, nie podoba mi się.","Готовит собеседника к неприятной правде."],
 ["wiesz co","знаешь что","Wiesz co, chodźmy stąd.","Вводит предложение или смену темы. Само <span class='pl'>wiesz</span> без <span class='pl'>co</span> легко превращается в паразита."],
 ["no nie wiem","ну не знаю","No nie wiem, zobaczymy.","Вежливое сомнение вместо прямого «нет»."],
 ["no dobra","ну ладно","No dobra, niech będzie.","Согласие с уступкой. Разговорное."],
 ["jakoś","как-то, как-нибудь","Jakoś nie mam ochoty. · Jakoś to będzie.","Смягчает отказ. <span class='pl'>Jakoś to będzie</span> - «как-нибудь обойдётся»."],
 ["nie ma sprawy","без проблем","- Dzięki za pomoc. - Nie ma sprawy.","Ответ на благодарность или необременительную просьбу."],
 ["spoko","спокойно, окей","Spoko, poczekam.","Разговорное «без проблем». В официальной ситуации нейтральнее Dobrze, poczekam."],
 ["tak że","так что","Nie zdążyłem, tak że wrócę jutro.","Раздельно и с запятой перед ним. Слитное <span class='pl'>także</span> - это «также», другое слово."]
];
const REPLIKI = [
 ["reply","вот именно",["No właśnie","Właśnie","Otóż to","Właśnie tak","Dokładnie","O to właśnie chodzi","O, właśnie","O właśnie"],"подтверждаете: собеседник сказал именно то, что вы имели в виду. Введите только реплику согласия","O, właśnie! выражает узнавание своей мысли в словах собеседника. No właśnie! и Otóż to! тоже передают точное согласие. Реплика Dokładnie! распространена, хотя WSJP отмечает нормативные возражения."],
 ["reply","ну ладно",["No dobra","No dobrze","No okej","Niech będzie","Dobra","No niech będzie","No to niech będzie","No, to niech będzie","To niech będzie"],"принимаете предложенный вариант с лёгкой уступкой. Ответьте короткой репликой без уточнений","No dobra и Dobra разговорные. Niech będzie и No to niech będzie особенно явно передают уступку."],
 ["reply","без проблем",["Nie ma sprawy","Nie ma problemu","Żaden problem","Bez problemu","Żaden kłopot","Nie ma kłopotu","Nie ma żadnego kłopotu","Nie ma żadnego problemu","Spoko"],"знакомый просит о мелкой услуге. Соглашаетесь и даёте понять, что это нетрудно","Nie ma sprawy, Nie ma problemu и Nie ma kłopotu подходят в бытовой беседе. Żaden problem и Żaden kłopot дают понять, что просьба необременительна. Spoko - разговорный вариант."],
 ["reply","ну ясно",["No jasne","Jasne","No tak","No, tak"],"собеседник объяснил причину. Коротко показываете, что теперь поняли и согласны","No jasne и Jasne выражают понимание или согласие. No tak тоже подходит, когда объяснение собеседника вам понятно и вы его принимаете."],
 ["reply","ну разумеется",["Ależ oczywiście","No oczywiście","Ależ naturalnie","No jasne","No pewnie"],"подтверждаете с нажимом: странно, что вопрос вообще возник","Ależ усиливает подтверждение и добавляет эмоцию. С соответствующей интонацией подойдут разговорные No jasne и No pewnie."],
 ["reply","я же говорил",["Przecież mówiłem","Przecież mówiłam","Mówiłem przecież","Mówiłam przecież","Przecież ci mówiłem","Przecież ci mówiłam","Mówiłem ci przecież","Mówiłam ci przecież","No przecież mówiłem","No przecież mówiłam","No przecież ci mówiłem","No przecież ci mówiłam","No mówiłem przecież","No mówiłam przecież","No mówiłem ci przecież","No mówiłam ci przecież"],"напоминаете знакомому о своём предупреждении. Ответьте одной репликой с przecież, выберите форму по своему роду","Przecież напоминает о том, что собеседник уже слышал. В дружеском разговоре можно начать с no: No przecież mówiłem. Женская форма: Przecież mówiłam."],
 ["reply","сойдёт, пойдёт",["Może być","Ujdzie","Nada się","Jakoś ujdzie","Jest do przyjęcia","To jest do przyjęcia","Do przyjęcia"],"вас просят оценить предложенный вариант. Коротко отвечаете, что он не идеален, но годится","Może być и Nada się означают, что предложенное подходит. Ujdzie и Jakoś ujdzie подчёркивают, что оно едва устраивает. Jest do przyjęcia означает «приемлемо»."],
 ["reply","ага, как же",["Akurat","Tak, jasne","No jasne","Ta, jasne","Jasne"],"вам дают неправдоподобное обещание. Коротко отвечаете с иронией","Akurat прямо выражает недоверие. Jasne и Tak, jasne в этом контексте передают его за счёт иронической интонации. В непринуждённой речи встречается сокращённое Ta, jasne."],
 ["reply","серьёзно?",["Serio","Naprawdę","Poważnie","Na serio","Mówisz serio","Mówisz poważnie","Mówisz na serio","Na poważnie","Mówisz na poważnie"],"пытаетесь понять, шутит собеседник или говорит всерьёз. Переспросите кратко или с mówisz","Serio? и Na serio? употребляются в непринуждённом разговоре. Можно переспросить и полным вопросом: Mówisz na serio?"],
 ["link","в общем, если подумать",["W sumie"],"подводите итог сказанному, буквально «в сумме»","W sumie masz rację. Дословно «в сумме», отсюда значение «если сложить всё вместе»."],
 ["link","на самом деле",["Tak naprawdę","W rzeczywistości","W istocie","W gruncie rzeczy","W istocie rzeczy"],"вводите истинную причину вопреки первому впечатлению: «На самом деле речь шла о деньгах». Введите только вводный оборот","Tak naprawdę chodziło o pieniądze. Действительную причину можно также ввести оборотом W istocie rzeczy."],
 ["link","дело в том, что",["Chodzi o to, że","Rzecz w tym, że","Cała rzecz w tym, że","Chodzi o to, iż","Sęk w tym, że"],"начинаете объяснение или отказ, например потому, что у вас нет времени. Введите зачин до союза включительно","Chodzi o to, że вводит объяснение. Sęk w tym, że подчёркивает, в чём загвоздка. Книжный союз iż тоже возможен. Вариант (cała) rzecz w tym, że распространён, хотя WSJP отмечает его как спорный. Перед że и iż ставится запятая."],
 ["link","кстати, между прочим",["Swoją drogą","Nawiasem mówiąc","Tak na marginesie","Na marginesie","À propos","Notabene","Przy okazji","Tak przy okazji","A tak przy okazji"],"добавляете замечание по теме разговора: «Кстати, это хорошая идея». Введите только вводный оборот","Swoją drogą разговорнее, nawiasem mówiąc книжнее. Przy okazji тоже может вводить попутное замечание."],
 ["link","заодно, раз уж зашла речь",["Przy okazji","A skoro już o tym mowa","Skoro już o tym mowa","Skoro już o tym mówimy","Tak przy okazji","Skoro o tym mowa","A skoro o tym mowa","A skoro już o tym mówimy","Skoro o tym mówimy","A skoro o tym mówimy","A tak przy okazji"],"спрашиваете по ходу беседы: «Кстати, у тебя есть минутка?» Введите только вводный оборот","Например, Przy okazji, masz chwilę? Оборот Skoro o tym mowa прямо связывает вопрос с темой беседы. Частица już здесь необязательна."],
 ["link","в любом случае",["W każdym razie","Tak czy inaczej","Tak czy owak","Tak czy tak","Tak czy siak"],"после отступления возвращаетесь к главному: «В любом случае позвони вечером». Введите только вводный оборот","Эти обороты позволяют вернуться к главному после отступления. Tak czy siak - разговорный вариант."],
 ["link","так что",["Tak że","Więc","Toteż","Zatem","Dlatego"],"вводите следствие: «Не успел, так что вернусь завтра». Введите только слово или союз между частями","Союз tak że пишется раздельно. Перед ним ставится запятая: Nie zdążyłem, tak że wrócę jutro. Следствие можно также ввести через więc, toteż, zatem или dlatego. Слитное także значит «также»."],
 ["link","знаешь что",["Wiesz co"],"меняете тему или вносите предложение","Wiesz co, chodźmy stąd. Одно wiesz без co легко превращается в слово-паразит."],
 ["link","то есть",["To znaczy","Czyli","To jest","Znaczy się","Innymi słowy","Inaczej mówiąc"],"переформулируете сказанное: «То есть мы закончим завтра». Введите только вводное слово или оборот","To znaczy, czyli и to jest вводят пояснение. Znaczy się в этой роли разговорное. Innymi słowy и Inaczej mówiąc вводят ту же мысль, сказанную другими словами."],
 ["soften","ну не знаю",["No nie wiem","No, nie wiem","No ja nie wiem","No, ja nie wiem"],"начните с частицы no. Используйте только отрицательную форму wiedzieć и, по желанию, ja","Мягче, чем Nie. Местоимение ja может подчеркнуть, что это сомнение самого говорящего."],
 ["soften","скорее нет",["Raczej nie","Chyba nie"],"мягко отказываете","Raczej nie звучит чуть решительнее, chyba nie оставляет больше сомнения."],
 ["soften","как-то",["Jakoś","Tak jakoś","Jakoś tak","Coś"],"смягчаете отказ: как-то не хочется","Jakoś nie mam ochoty и разговорное Coś nie mam ochoty смягчают отказ. Здесь jakoś и coś показывают, что причина нежелания не ясна."],
 ["soften","просто",["Po prostu","Zwyczajnie","Najzwyczajniej","Najzwyczajniej w świecie"],"даёте понять, что за простым объяснением ничего больше не стоит: «Я просто не хочу»","Po prostu nie chcę. Najzwyczajniej w świecie подчёркивает ту же мысль, когда собеседник ищет более сложную причину."],
 ["soften","вообще-то, собственно",["Właściwie","Właściwie to","Tak naprawdę","Tak naprawdę to","W zasadzie","W zasadzie to","W sumie to","W sumie"],"мягко уточняете свою позицию: «Вообще-то это не моя проблема». Введите только вводный оборот, с to или без него","Właściwie to nie mój problem. W zasadzie и разговорное W sumie тоже могут вводить такую оговорку."],
 ["soften","скажу честно",["Powiem szczerze","Szczerze powiem","Szczerze mówiąc","Szczerze powiedziawszy","Powiem ci szczerze","Szczerze ci powiem"],"готовите знакомого к неприятной оценке: «Скажу честно, мне не нравится». Введите только зачин","Powiem szczerze, nie podoba mi się. Обращение можно сделать явным: Powiem ci szczerze. Szczerze mówiąc означает «честно говоря»."],
 ["soften","так сказать",["Że tak powiem","Że tak się wyrażę","Że tak to ujmę","Jeśli można tak powiedzieć","By tak rzec"],"вставляете оговорку: «Это был, так сказать, эксперимент». Введите только оговорку","To był, że tak powiem, eksperyment. Книжный вариант: by tak rzec. В середине предложения оговорку выделяют с двух сторон."],
 ["soften","как-нибудь обойдётся",["Jakoś to będzie","Jakoś się to ułoży","Jakoś się ułoży","Jakoś to się ułoży","Jakoś się wszystko ułoży","Jakoś wszystko się ułoży","Wszystko jakoś się ułoży","Wszystko się jakoś ułoży"],"коротко успокаиваете: всё как-нибудь уладится само","Чтобы успокоить собеседника, можно сказать Jakoś to będzie или Jakoś się to ułoży. Если речь обо всей ситуации, подойдёт и Jakoś wszystko się ułoży."],
 ["soften","дай бог, хоть бы",["Oby"],"выражаете надежду одним словом","Oby! как отдельная реплика или Oby się udało перед сказуемым."]
];
const REKCJA_TRAIN = [
 ["verb","Dziękuję ___ za pomoc. (ty)",["ci","tobie"],"благодарить кого","Dziękować требует Celownik, а не Biernik: dziękuję ci. Полное tobie - при выделении.",1],
 ["verb","Pomagam ___. (mama)",["mamie"],"помогать кому","Pomagać + Celownik, как и в русском: pomagam mamie."],
 ["verb","Dzwonię ___. (brat)",["do brata"],"звонить кому","Русское «звонить кому» тянет к Celownik, но польский требует do + Dopełniacz.",1],
 ["verb","Szukam ___. (praca)",["pracy"],"искать что","Szukać + Dopełniacz. Русский Biernik здесь не работает: не szukam pracę.",1],
 ["verb","Słucham ___. (muzyka)",["muzyki"],"слушать что","Słuchać + Dopełniacz: słucham muzyki, а не muzykę.",1],
 ["verb","Uczę się ___. (polski)",["polskiego"],"учить что","Uczyć się + Dopełniacz: uczę się polskiego.",1],
 ["verb","Używam ___. (telefon)",["telefonu"],"пользоваться чем","Używać + Dopełniacz. Русский Narzędnik сюда не переносится.",1],
 ["verb","Potrzebuję ___. (pomoc)",["pomocy"],"нуждаться в чём","Potrzebować + Dopełniacz: potrzebuję pomocy.",1],
 ["verb","Zapomniałem ___. (klucze)",["kluczy","o kluczach"],"забыть что","В этом упражнении принимаются zapomniałem kluczy и zapomniałem o kluczach. Во втором варианте o требует предложного.",1],
 ["verb","Boję się ___. (psy)",["psów"],"бояться чего","Bać się + Dopełniacz, как и в русском."],
 ["verb","Cieszę się ___. (prezent)",["z prezentu","prezentem"],"радоваться чему","Cieszyć się допускает z с родительным или творительный без предлога.",1],
 ["verb","Korzystam ___. (internet)",["z internetu"],"пользоваться чем","Korzystać z + Dopełniacz. Синоним używać идёт без предлога.",1],
 ["verb","Śmieję się ___. (to)",["z tego"],"смеяться над чем","Śmiać się z + Dopełniacz, а не «над». Так же żartować z kogoś.",1],
 ["verb","Jestem ___ dumny. (ty)",["z ciebie"],"гордиться кем","Być dumnym z + Dopełniacz.",1],
 ["verb","Egzamin składa się ___. (dwie części)",["z dwóch części","z dwu części","ze dwóch części"],"сообщаете точное число частей в письменном описании экзамена","Składać się z + Dopełniacz. В родительном допустимы dwóch и dwu. Обычно пишут z dwóch części. Встречается и ze dwóch części."],
 ["verb","Choruję ___. (grypa)",["na grypę"],"болеть чем","Chorować na + Biernik: choruję na grypę.",1],
 ["verb","Czekam ___. (autobus)",["na autobus"],"ждать кого или что","Czekać na + Biernik. Русское «ждать автобуса» без предлога не переносится.",1],
 ["verb","Patrzę ___. (zdjęcie)",["na zdjęcie"],"смотреть на что","Patrzeć na + Biernik, как и в русском."],
 ["verb","Zapraszam cię ___. (kawa)",["na kawę"],"приглашать на что","Zapraszać na + Biernik: zapraszam na kawę."],
 ["verb","Proszę ___. (pomoc)",["o pomoc"],"просить о чём","Prosić o + Biernik. Русское «просить помощи» без предлога сюда не переносится.",1],
 ["verb","Pytam ___. (cena)",["o cenę"],"спрашивать о чём","Pytać o + Biernik: pytam o cenę.",1],
 ["verb","Martwię się ___. (ty)",["o ciebie"],"переживать за благополучие человека. Используйте конструкцию с предлогом","В конструкции martwić się o + винительный указывают, за кого переживают: martwię się o ciebie. Творительный может назвать причину тревоги: martwię się twoim zdrowiem.",1],
 ["verb","Dbam ___. (zdrowie)",["o zdrowie"],"заботиться о чём","Dbać o + Biernik: dbam o zdrowie.",1],
 ["verb","Interesuję się ___. (muzyka)",["muzyką"],"интересоваться чем","Interesować się + Narzędnik, как и в русском."],
 ["verb","Zajmuję się ___. (dzieci)",["dziećmi"],"заниматься чем","Zajmować się + Narzędnik. Множественное от dziecko: dziećmi."],
 ["verb","Opiekuję się ___. (babcia)",["babcią"],"ухаживать за кем","Opiekować się + Narzędnik без предлога: opiekuję się babcią.",1],
 ["verb","Rozmawiam ___ o pracy. (szef)",["z szefem"],"разговаривать с кем","Rozmawiać z + Narzędnik, тема через o + Miejscownik."],
 ["verb","Spotykam się ___. (przyjaciele)",["z przyjaciółmi"],"встречаться с кем","Spotykać się z + Narzędnik. Множественное: z przyjaciółmi."],
 ["verb","Tęsknię ___. (dom)",["za domem","do domu"],"скучать по дому","О доме можно сказать tęsknić za domem или tęsknić do domu.",1],
 ["verb","Zakochałem się ___. (ona)",["w niej"],"влюбиться в кого","Zakochać się w + Miejscownik. Русский Biernik сюда не переносится.",1],
 ["verb","Jestem podobny ___. (ojciec)",["do ojca"],"быть похожим на кого","Być podobnym do + Dopełniacz, а не «на».",1],
 ["verb","Wierzę ___. (ty)",["w ciebie","ci","tobie"],"верить в кого-то или верить кому-то","Wierzę w ciebie - верю в тебя. Wierzę ci или, при выделении, wierzę tobie - верю тебе."],
 ["verb","Gratuluję ci ___. (sukces)",["sukcesu"],"поздравлять с чем","Gratulować + Celownik лица и Dopełniacz повода: gratuluję ci sukcesu.",1],
 ["verb","Życzę ci ___. (zdrowie)",["zdrowia"],"желать чего","Życzyć + Celownik лица и Dopełniacz предмета."],
 ["verb","Gram ___. (piłka)",["w piłkę"],"играть во что","Grać w + Biernik об игре, grać na + Miejscownik об инструменте.",1],
 ["verb","Idę ___. (chleb)",["po chleb"],"идти за чем","Iść po + Biernik означает «идти за чем-то». Idę po chleb: иду за хлебом.",1],
 ["adjective","Jestem dumny ___. (syn)",["z syna"],"гордиться кем","Dumny z + Dopełniacz."],
 ["adjective","Jestem zadowolony ___. (praca)",["z pracy"],"доволен чем","Zadowolony z + Dopełniacz."],
 ["adjective","Jestem zmęczony ___. (praca)",["pracą"],"устал от работы, впишите форму без предлога","В конструкции zmęczony pracą стоит творительный без предлога.",1],
 ["adjective","Jestem pewien ___. (swoja racja)",["swojej racji"],"уверен в чём","Pewien и pewny требуют Dopełniacz: pewien swojej racji.",1],
 ["adjective","Jest podobny ___. (matka)",["do matki"],"похож на кого","Podobny do + Dopełniacz.",1],
 ["adjective","Jestem gotowy ___. (egzamin)",["na egzamin","do egzaminu"],"готов к чему","С egzamin возможны две конструкции: gotowy na egzamin и gotowy do egzaminu. Выбор между na и do зависит от сочетания и контекста.",1],
 ["adjective","Jestem zainteresowany ___. (oferta)",["ofertą"],"заинтересован в чём","Zainteresowany + Narzędnik без предлога.",1],
 ["adjective","Jestem dobry ___. (matematyka)",["w matematyce"],"силён в чём, используйте предлог w","Dobry w + Miejscownik. Так же słaby w czymś.",1],
 ["adjective","Sok bogaty ___. (witaminy)",["w witaminy"],"богат чем","Bogaty w + Biernik, а не Narzędnik.",1],
 ["adjective","Jestem odpowiedzialny ___. (projekt)",["za projekt"],"отвечает за что","Odpowiedzialny za + Biernik."],
 ["adjective","Jestem ci wdzięczny ___. (pomoc)",["za pomoc"],"благодарен за что","Wdzięczny + Celownik лица и za + Biernik повода."],
 ["adjective","Jest zdolny ___. (wszystko)",["do wszystkiego"],"способен на что","Zdolny do + Dopełniacz, а не «на».",1],
 ["adjective","Jestem chory ___. (angina)",["na anginę"],"болен чем","Chory na + Biernik.",1],
 ["adjective","Jestem zły ___. (siebie)",["na siebie"],"зол на кого","Zły na + Biernik."],
 ["adjective","Pokój pełen ___. (ludzie)",["ludzi"],"полон чего","Pełen и pełny требуют Dopełniacz."],
 ["adjective","Dochód wolny ___. (podatek)",["od podatku"],"свободен от чего","Wolny od + Dopełniacz."],
 ["noun","Mam problem ___. (komputer)",["z komputerem"],"проблема с чем","Problem z + Narzędnik."],
 ["noun","Mam ochotę ___. (kawa)",["na kawę"],"желание чего","Ochota na + Biernik: mam ochotę na kawę.",1],
 ["noun","Nie mam czasu ___. (to)",["na to"],"время на что","Czas na + Biernik."],
 ["noun","Nie ma powodu ___. (zmartwienia)",["do zmartwień"],"повод для чего","Powód do + Dopełniacz, а не «для».",1],
 ["noun","Masz prawo ___. (urlop)",["do urlopu"],"право на что","Prawo do + Dopełniacz, а не «на».",1],
 ["noun","To ma wpływ ___. (zdrowie)",["na zdrowie"],"влияние на что","Wpływ na + Biernik."],
 ["noun","To jest zgoda ___. (przetwarzanie danych)",["na przetwarzanie danych"],"согласие на что","Zgoda na + Biernik."],
 ["noun","Mam pomysł ___. (wakacje)",["na wakacje"],"идея чего","Pomysł na + Biernik: pomysł na wakacje.",1],
 ["noun","Mamy dostęp ___. (internet)",["do internetu"],"доступ к чему","Dostęp do + Dopełniacz.",1],
 ["noun","To strach ___. (latanie)",["przed lataniem"],"страх перед чем","Strach przed + Narzędnik."],
 ["noun","To tęsknota ___. (rodzina)",["za rodziną","do rodziny"],"тоска по семье","О семье можно сказать tęsknota za rodziną или tęsknota do rodziny.",1],
 ["noun","Ciągły brak ___. (czas)",["czasu"],"нехватка чего","Brak + Dopełniacz без предлога."],
 ["noun","To dobra okazja ___. (świętowanie)",["do świętowania"],"повод отпраздновать, используйте предлог do","В okazja do świętowania предлог do требует родительного.",1]
];
const NIEOKR = [
 ["-ś","-то, -нибудь","ktoś · coś · gdzieś · kiedyś · jakiś"],
 ["-kolwiek","-нибудь (любой)","ktokolwiek · cokolwiek · gdziekolwiek · jakikolwiek"],
 ["byle","кто, где, как попало; в другой конструкции «лишь бы»","byle kto · byle gdzie · byle jak · Byle zdążyć na pociąg."],
 ["lada","lada kto - кто попало; lada dzień - со дня на день; lada chwila - с минуты на минуту","lada dzień · lada chwila · lada kto"],
 ["отрицательные слова","при отрицании сказуемого сочетаются с nie: Nikt nic nie wie.","nikt · nic · nigdy · nigdzie · żaden"]
];

const PAN_DEKL = [
 ["Mianownik","pan","pani","państwo","panowie","panie"],
 ["Dopełniacz","pana","pani","państwa","panów","pań"],
 ["Celownik","panu","pani","państwu","panom","paniom"],
 ["Biernik","pana","panią","państwa","panów","panie"],
 ["Narzędnik","panem","panią","państwem","panami","paniami"],
 ["Miejscownik","panu","pani","państwu","panach","paniach"]
];
const PAN_USE = [
 ["Czy pan ma chwilę?","к мужчине","глагол в 3-м лице единственного"],
 ["Czy pani wie, gdzie…?","к женщине","то же"],
 ["Czy państwo są gotowi?","к смешанной группе","3-е лицо множественного, мужско-личное"],
 ["Czy panowie czekają?","к нескольким мужчинам","мужско-личное"],
 ["Czy panie sobie życzą?","к нескольким женщинам","не мужско-личное"],
 ["Państwo Kowalscy byli wczoraj u nas.","супруги Ковальские","мужско-личное согласование"],
 ["Proszę pana! · Proszę pani!","оклик незнакомого","устойчивое обращение, не Wołacz"],
 ["Panie Adamie · Pani Anno","имя после pan / pani","знакомы, но на «вы»"]
];
const NAZW_DEKL = [
 ["Mianownik","Adam Kowalski","Anna Kowalska","Kowalscy"],
 ["Dopełniacz","Adama Kowalskiego","Anny Kowalskiej","Kowalskich"],
 ["Celownik","Adamowi Kowalskiemu","Annie Kowalskiej","Kowalskim"],
 ["Biernik","Adama Kowalskiego","Annę Kowalską","Kowalskich"],
 ["Narzędnik","Adamem Kowalskim","Anną Kowalską","Kowalskimi"],
 ["Miejscownik","Adamie Kowalskim","Annie Kowalskiej","Kowalskich"]
];
const NAZW_TYP = [
 ["-ski · -cki · -dzki","Kowalski","склоняется как прилагательное","Kowalska - тоже как прилагательное","Kowalscy"],
 ["согласная","Nowak","как существительное: Nowaka, Nowakowi, Nowakiem","Nowak - не склоняется вообще","Nowakowie"],
 ["-o после твёрдой согласной","Kościuszko","по женскому образцу: Kościuszki, Kościuszce, Kościuszkę","Kościuszko - не склоняется","Kościuszkowie"],
 ["-a","Zaręba","по женскому образцу: Zaręby, Zarębie, Zarębę","Zaręba - так же, по женскому","Zarębowie"],
 ["иностранная на согласную","Smith","как польская мужская: Smitha, Smithem","Smith - не склоняется","Smithowie"]
];
const LIST_FORM = [
 ["незнакомому, официально","Szanowna Pani, · Szanowny Panie,","Z poważaniem"],
 ["нейтральное начало, официальное завершение","Dzień dobry,","Z wyrazami szacunku"],
 ["знакомому, на pan","Dzień dobry, Panie Marku,","Pozdrawiam serdecznie"],
 ["на ty","Cześć, Aniu, · Droga Aniu,","Pozdrawiam · Trzymaj się"]
];
const KRAJE = [
 ["Polska","w Polsce","do Polski","Polak","Polka","po polsku"],
 ["Białoruś","w / na Białorusi","do Białorusi / na Białoruś","Białorusin","Białorusinka","po białorusku"],
 ["Ukraina","w Ukrainie / na Ukrainie","do Ukrainy / na Ukrainę","Ukrainiec","Ukrainka","po ukraińsku"],
 ["Litwa","na Litwie","na Litwę","Litwin","Litwinka","po litewsku"],
 ["Łotwa","na Łotwie","na Łotwę","Łotysz","Łotyszka","po łotewsku"],
 ["Węgry","na / we Węgrzech (обычно na)","na Węgry / do Węgier","Węgier","Węgierka","po węgiersku"],
 ["Słowacja","na Słowacji","na Słowację","Słowak","Słowaczka","po słowacku"],
 ["Rosja","w Rosji","do Rosji","Rosjanin","Rosjanka","po rosyjsku"],
 ["Niemcy","w Niemczech","do Niemiec","Niemiec","Niemka","po niemiecku"],
 ["Czechy","w Czechach","do Czech","Czech","Czeszka","po czesku"],
 ["Włochy","we Włoszech","do Włoch","Włoch","Włoszka","po włosku"],
 ["Francja","we Francji","do Francji","Francuz","Francuzka","po francusku"],
 ["Anglia","w Anglii","do Anglii","Anglik","Angielka","po angielsku"],
 ["Stany Zjednoczone","w Stanach Zjednoczonych / w Stanach","do Stanów Zjednoczonych / do Stanów","Amerykanin","Amerykanka","po angielsku"]
];
const JEZYK = [
 ["Mówię po polsku.","наречие, не склоняется","как говорю"],
 ["Uczę się polskiego.","Dopełniacz - управление uczyć się","что учу"],
 ["Znam polski.","Biernik - управление znać","чем владею"],
 ["Tłumaczę na polski.","na + Biernik","на какой перевожу"],
 ["z rosyjskiego na polski","z + Dopełniacz, na + Biernik","с какого на какой"],
 ["Jestem Polakiem. · Jestem Polką.","Narzędnik после być","кто я по национальности"]
];
const FEMIN = [
 ["-ka","самый продуктивный, в этих примерах основа не меняется","student → studentka · kelner → kelnerka · dyrektor → dyrektorka · tłumacz → tłumaczka"],
 ["-arz / -erz → -arka / -erka","rz чередуется с r: tancerz → tancerka","lekarz → lekarka · pisarz → pisarka · malarz → malarka · dziennikarz → dziennikarka · kucharz → kucharka"],
 ["-ka, k → cz","у ряда названий на -nik","prawnik → prawniczka · urzędnik → urzędniczka · rolnik → rolniczka"],
 ["-ka, g → ż","у ряда названий на -log и -g","psycholog → psycholożka · filolog → filolożka · pedagog → pedagożka"],
 ["-ca → -czyni","продуктивно у слов на -ca","sprzedawca → sprzedawczyni · wychowawca → wychowawczyni · twórca → twórczyni"],
 ["-ica · -nica","небольшая группа","pracownik → pracownica · robotnik → robotnica"],
 ["особые формы","менее частотные модели, запоминать","gospodarz → gospodyni · gość → gościni · król → królowa"],
 ["pani + мужская форма","один из вариантов, особенно в официальном обращении","pani doktor · pani prezes · pani minister · pani inżynier; название профессии после pani не склоняется"]
];

const DIM_M = [["kot","kotek","koteczek","кот"],["pies","piesek","pieseczek","пёс"],["dom","domek","domeczek","дом"],
 ["chłopiec","chłopczyk","","мальчик"],["brat","braciszek","","брат"],["ząb","ząbek","","зуб"],
 ["nos","nosek","","нос"],["stół","stolik","","стол"],["kwiat","kwiatek","kwiatuszek","цветок"]];
const DIM_F = [["książka","książeczka","","книга"],["kawa","kawka / kawusia","","кофе"],["mama","mamusia","","мама"],
 ["córka","córeczka","","дочь"],["ręka","rączka","","рука"],["gwiazda","gwiazdka","","звезда"],
 ["torba","torebka","","сумка"],["chwila","chwilka","","момент"],["siostra","siostrzyczka","","сестра"]];
const DIM_N = [["okno","okienko","","окно"],["dziecko","dzieciątko","ласково, чаще о младенце","ребёнок"],["mleko","mleczko","","молоко"],
 ["słońce","słoneczko","","солнце"],["jajko","jajeczko","","яйцо"],["piwo","piwko","","пиво"]];
const DIM_ADJ = [["mały","malutki","maluteńki / maciupeńki","маленький"],["ładny","ładniutki","","красивый"],
 ["cichy","cichutki","cichuteńki","тихий"],["słodki","słodziutki","","сладкий, милый"],["biedny","biedniutki","","бедный, бедненький"]];
const DIM_NAME = [["Anna","Ania","Anusia - ласково; Anka - фамильярно","Аня, Анечка"],["Piotr","Piotrek","Piotruś","Петя, Петенька"],
 ["Katarzyna","Kasia","Kasieńka","Катя, Катенька"],["Michał","Michałek","Misiek","Миша, Мишенька"],
 ["Elżbieta","Ela","Elunia","Эля, Элечка"],["babcia","babcia → babunia","","бабушка → бабуля"]];

const QWORDS = [
 ["kto","кто","Kto to jest?"],
 ["co","что","Co to jest?"],
 ["jaki / jaka / jakie","какой (качество, любой признак)","Jaki jest ten film? - Ciekawy."],
 ["który / która / które","который (выбор из известного набора)","Który dzień tygodnia lubisz najbardziej?"],
 ["czyj / czyja / czyje","чей","Czyja to torba?"],
 ["ile / ilu","сколько; в M./B. ilu - с мужско-личной группой","Ile osób przyszło? · Ilu studentów przyszło?"],
 ["gdzie","где","Gdzie mieszkasz?"],
 ["dokąd","куда","Dokąd idziesz?"],
 ["skąd","откуда","Skąd jesteś?"],
 ["kiedy","когда","Kiedy wracasz?"],
 ["dlaczego / czemu","почему; czemu - разговорное","Dlaczego się spóźniłeś? · Czemu jesteś smutny?"],
 ["jak","как","Jak się masz?"],
 ["po co","зачем","Po co to robisz?"]
];
const QPREP = [
 ["o czym","о чём","O czym myślisz?"],
 ["o kim","о ком","O kim mówisz?"],
 ["z kim","с кем","Z kim idziesz do kina?"],
 ["do kogo","к кому; с dzwonić - кому","Do kogo dzwonisz?"],
 ["dla kogo","для кого","Dla kogo to jest?"],
 ["na co","на что; с czekać - чего","Na co czekasz?"],
 ["na kogo","на кого; с czekać - кого","Na kogo czekasz?"],
 ["u kogo","у кого","U kogo mieszkasz?"],
 ["za co","за что","Za co mi dziękujesz?"],
 ["w czym / na czym","в чём; первая модель разговорная","W czym problem? · Na czym polega problem?"],
 ["z czego","из чего","Z czego to jest zrobione?"]
];
const KTORY = [
 ["Mianownik","który","która","które","którzy","które"],
 ["Dopełniacz","którego","której","którego","których","których"],
 ["Celownik","któremu","której","któremu","którym","którym"],
 ["Biernik","który (m3) / którego (m1, m2)","którą","które","których","które"],
 ["Narzędnik","którym","którą","którym","którymi","którymi"],
 ["Miejscownik","którym","której","którym","których","których"]
];
const CZYJ = [
 ["Mianownik","czyj","czyja","czyje","czyi","czyje"],
 ["Dopełniacz","czyjego","czyjej","czyjego","czyich","czyich"],
 ["Celownik","czyjemu","czyjej","czyjemu","czyim","czyim"],
 ["Biernik","czyj (m3) / czyjego (m1, m2)","czyją","czyje","czyich","czyje"],
 ["Narzędnik","czyim","czyją","czyim","czyimi","czyimi"],
 ["Miejscownik","czyim","czyjej","czyim","czyich","czyich"]
];
const KTORY_SENT = [
 ["sklep, w którym pracuję","магазин, в котором я работаю","Miejscownik м. р. - согласован со sklep, падеж от pracować w czym?"],
 ["kobieta, którą znam","женщина, которую я знаю","Biernik ж. р. - согласован с kobieta, падеж от znać co? kogo?"],
 ["ludzie, którzy przyszli","люди, которые пришли","Mianownik мн. мужско-личное - który здесь подлежащее придаточного"],
 ["pani, której szukam","женщина, которую я ищу","Dopełniacz ж. р. - согласован с pani, но падеж от szukać kogo? czego?"],
 ["dom, który kupiłem","дом, который я купил","Biernik м. р., неодуш. - forma który, не którego"],
 ["mężczyzna, którego znam","мужчина, которого я знаю","Biernik м. р., одуш. - forma którego, не który"]
];

const KTO_CO = [
 ["Mianownik","kto","co"],
 ["Dopełniacz","kogo","czego"],
 ["Celownik","komu","czemu"],
 ["Biernik","kogo","co"],
 ["Narzędnik","kim","czym"],
 ["Miejscownik","(o) kim","(o) czym"]
];
const KTO_RODZ = [
 ["kto · co","вопрос","Kogo szukasz? · Czym piszesz? · O czym myślisz?"],
 ["ktoś · coś","кто-то, что-то","kogoś · komuś · kimś || czegoś · czemuś · czymś"],
 ["nikt · nic","никто, ничто","nikogo · nikomu · nikim || niczego · niczemu · niczym"],
 ["ktokolwiek · cokolwiek","кто угодно, что угодно","kogokolwiek · komukolwiek || czegokolwiek · czymkolwiek"],
 ["ten, kto… · to, co…","тот, кто… · то, что…","Ten, kto to zrobił, powinien przeprosić. · Nie wierzę w to, co mówisz."]
];

const NIKT_DEKL = [
 ["Mianownik","nikt","nic"],
 ["Dopełniacz","nikogo","niczego"],
 ["Celownik","nikomu","niczemu"],
 ["Biernik","nikogo","nic"],
 ["Narzędnik","nikim","niczym"],
 ["Miejscownik","(o) nikim","(o) niczym"]
];
const NEG_MULTI = [
 ["Nikt nic nie wie.","Никто ничего не знает.","2 отрицательных слова + nie"],
 ["Nigdy nikomu nic nie mówię.","Я никогда никому ничего не говорю.","3 отрицательных слова + nie"],
 ["Nigdzie nikogo nie widziałem.","Я нигде никого не видел.","2 отрицательных слова + nie"],
 ["Nikt nigdy tu nie przychodzi.","Никто никогда сюда не приходит.","2 отрицательных слова + nie"]
];
const NEG_OBJECT = [
 ["Mam bilet.","Nie mam biletu.","Biernik → Dopełniacz"],
 ["Czytam książkę.","Nie czytam książki.","Biernik → Dopełniacz"],
 ["Widzę Annę.","Nie widzę Anny.","Biernik → Dopełniacz"],
 ["Pomagam bratu.","Nie pomagam bratu.","Celownik остаётся"],
 ["Interesuję się muzyką.","Nie interesuję się muzyką.","Narzędnik остаётся"]
];
const NIEMA_JEST = [
 ["W lodówce nie ma mleka.","Dopełniacz","безличное отсутствие: в холодильнике нет молока"],
 ["Nie ma czasu.","Dopełniacz","безличное: в данной ситуации нет времени"],
 ["On nie ma czasu.","Dopełniacz","личная форма mieć: у него нет времени"],
 ["To nie jest prawda.","Mianownik","отрицание тождества: это неправда"],
 ["On nie jest lekarzem.","Narzędnik","отрицание роли/профессии - как и в утверждении, jest + Narzędnik"],
 ["Jej nie ma w domu.","Dopełniacz","сообщаем об отсутствии человека дома"],
 ["Ona nie jest w domu.","Miejscownik","отрицаем её местонахождение: она не дома"],
 ["Wczoraj nie było czasu.","Dopełniacz","в прошлом безличное nie ma меняется на nie było"]
];

const SIE_POS = [
 ["Jak się nazywasz?","się - после вопросительного слова, перед глаголом","не в начале"],
 ["Nazywam się Jan.","się стоит рядом с глаголом; часто - после него","позиция зависит от всей фразы: Jak się nazywasz?"],
 ["Nie martw się.","się - в конце короткой фразы","после отрицания + глагол"],
 ["Czy podoba ci się ten film?","ci się - нейтральный порядок","при выделении адресата: Czy tobie podoba się ten film?"],
 ["Widziałem go wczoraj.","go - нейтральная краткая форма","при выделении: Jego widziałem wczoraj, nie Piotra."]
];
const CLITICS = [
 ["się","возвратная частица","Uczę się polskiego."],
 ["mi","мне","Powiedz mi prawdę."],
 ["ci","тебе","Podoba ci się?"],
 ["go","здесь: его (Biernik)","Znam go dobrze."],
 ["mu","ему","Pomogę mu jutro."],
 ["jej","здесь: ей (Celownik)","Dam jej kwiaty."]
];
const TEMA_REMA = [
 ["Gdzie są klucze?","Klucze są na stole.","na stole - где именно"],
 ["Co jest na stole?","Na stole są klucze.","klucze - что именно"],
 ["Kto kupił bilety?","Bilety kupiła Anna.","Anna - кто именно"]
];
const QVERB_ORDER = [
 ["Ile kosztuje bilet?","нейтрально: вопросительное слово + глагол + подлежащее","Ile bilet kosztuje? возможно, но выделяет bilet"],
 ["Gdzie mieszka twoja siostra?","вопросительное слово + глагол + подлежащее",""],
 ["Kiedy wraca ojciec?","то же самое",""]
];

const IMPERS_MODAL = [
 ["trzeba","надо, нужно","Trzeba iść do lekarza."],
 ["można","можно: есть разрешение или возможность","Można tu zapłacić kartą."],
 ["wolno / nie wolno","разрешено / запрещено","Czy wolno tu usiąść? · Nie wolno palić."],
 ["warto","стоит (имеет смысл)","Warto to przeczytać."],
 ["należy","следует (книжно и официально)","Należy wypełnić formularz."],
 ["powinno się","следует, рекомендуется","Powinno się pić więcej wody."]
];
const MOWI_SIE = [
 ["Jak się mówi po polsku «hello»?","Как сказать по-польски «hello»?"],
 ["Mówi się, że będzie drożej.","Говорят, что будет дороже."],
 ["Tu się nie pali.","Здесь не курят."],
 ["Jak dojeżdża się na lotnisko?","Как добраться в аэропорт?"],
 ["Wczoraj dobrze się pracowało.","Вчера хорошо работалось."]
];
const PASSIVE_NO = [
 ["zbudować → zbudowany","zbudowano","Dom zbudowano w 1900 roku."],
 ["otworzyć → otwarty","otwarto","Sklep otwarto o dziesiątej."],
 ["napisać → napisany","napisano","Napisano nową książkę."],
 ["czytać","czytano","Cały wieczór czytano dokumenty."],
 ["pracować","pracowano","Wczoraj pracowano do późna."]
];

const PREP_E = [
 ["w","we","we Wrocławiu, we wtorek, we mnie"],
 ["z","ze","ze mną, ze szkoły, ze sobą"],
 ["od","ode","ode mnie"],
 ["bez","beze","beze mnie"],
 ["przez","przeze","przeze mnie"],
 ["przed","przede","przede wszystkim"],
 ["pod","pode","pode mną"],
 ["nad","nade","nade mną"]
];

const PREPS = [
 ["w","Miejscownik","где","w sklepie, w domu, w pracy"],
 ["w","Biernik","куда; в какой день","w góry, w kieszeń, w środę"],
 ["na","Miejscownik","где (на поверхности, на мероприятии, в некоторых учреждениях)","na stole, na poczcie, na uniwersytecie"],
 ["na","Biernik","куда","idę na pocztę, na obiad"],
 ["do","Dopełniacz","куда, к кому","do sklepu, do lekarza, do domu"],
 ["z","Dopełniacz","откуда, из","z Warszawy, z domu"],
 ["z","Narzędnik","с кем, с чем","kawa z mlekiem, z bratem"],
 ["od","Dopełniacz","от кого, с какого времени","od lekarza, od poniedziałku"],
 ["u","Dopełniacz","у кого","u lekarza, u mamy"],
 ["dla","Dopełniacz","для","dla dziecka"],
 ["bez","Dopełniacz","без","bez cukru"],
 ["obok / koło","Dopełniacz","рядом с, возле","obok sklepu, koło drzewa"],
 ["przy","Miejscownik","при, возле","przy oknie, przy kasie"],
 ["o","Miejscownik","о чём; во сколько","o pogodzie, o piątej"],
 ["o","Biernik","просить/спрашивать о","proszę o pomoc, pytam o cenę"],
 ["po","Miejscownik","после; по территории или поверхности","po pracy, chodzić po parku"],
 ["po","Biernik","за чем-то (сходить)","idę po chleb"],
 ["przez","Biernik","через, в течение","przez miasto, przez godzinę"],
 ["przed","Narzędnik","где; перед чем","przed domem, przed spotkaniem"],
 ["przed","Biernik","куда, в пространство перед","wyjść przed dom"],
 ["nad","Narzędnik","где, в области над","latać nad miastem"],
 ["nad","Biernik","куда, в область над","wzbić się nad miasto"],
 ["pod","Narzędnik","где, в области под","spać pod stołem"],
 ["pod","Biernik","куда, в область под","wejść pod stół"],
 ["za","Narzędnik","где, в области за","stać za domem"],
 ["za","Biernik","куда, в область за","pobiec za dom"],
 ["między","Narzędnik","где, между объектами","między stołem a oknem"],
 ["między","Biernik","куда, в пространство между","wejść między drzewa"],
 ["dzięki","Celownik","благодаря","dzięki tobie"]
];

const PREP_PRACTICE = [
{
  id:"government", title:"Предлог сразу выбирает падеж",
  lead:"Отработай частые связки как единое целое: do sklepu, u lekarza, bez cukru, przy oknie.",
  tasks:[
    {id:"prepgo-1", prompt:"Idę do ___. (sklep)", answers:["sklepu"], explanation:"Do требует родительного: do sklepu."},
    {id:"prepgo-2", prompt:"Wracam z ___. (Warszawa)", answers:["Warszawy"], explanation:"Z в значении «из» требует родительного: z Warszawy."},
    {id:"prepgo-3", prompt:"Jestem teraz u ___. (lekarz)", answers:["lekarza"], explanation:"U + родительный: u lekarza."},
    {id:"prepgo-4", prompt:"To prezent dla ___. (dziecko)", answers:["dziecka"], explanation:"Dla требует родительного: dla dziecka."},
    {id:"prepgo-5", prompt:"Poproszę kawę bez ___. (cukier)", answers:["cukru"], explanation:"Bez требует родительного: bez cukru."},
    {id:"prepgo-6", prompt:"Stolik stoi przy ___. (okno)", answers:["oknie"], explanation:"Przy требует предложного: przy oknie."},
    {id:"prepgo-7", prompt:"Rozmawiamy o ___. (pogoda)", answers:["pogodzie"], explanation:"O в значении темы требует предложного: o pogodzie."},
    {id:"prepgo-text", prompt:"После рабочего дня", passage:[
      "Wracam ",{key:"a",options:["z","ze","od"],answers:["z"],label:"предлог перед pracy"}," pracy do ",
      {key:"b",answers:["domu"],hint:"dom",label:"форма dom после do"},". Po ",
      {key:"c",answers:["obiedzie"],hint:"obiad",label:"форма obiad после po"}," idę na spacer."
    ], explanation:"Z pracy и do domu требуют родительного; po obiedzie - предложного."}
  ]
},
{
  id:"space", title:"Где или куда",
  lead:"В этом блоке сравниваем положение и направление с w, na, pod и przed. В парах вроде na poczcie / na pocztę положение обозначают предложным или творительным, направление - винительным.",
  tasks:[
    {id:"prepsp-1", prompt:"Jestem na ___. (poczta)", answers:["poczcie"], explanation:"Где? Na + предложный: na poczcie."},
    {id:"prepsp-2", prompt:"Idę na ___. (poczta)", answers:["pocztę"], explanation:"Куда? Na + винительный: na pocztę."},
    {id:"prepsp-3", prompt:"Kot śpi pod ___. (stół)", answers:["stołem"], explanation:"Где? Pod + творительный: pod stołem."},
    {id:"prepsp-4", prompt:"Kot wbiegł z korytarza pod ___ i tam się zatrzymał. (stół)", answers:["stół"], explanation:"Кот переместился в новую область под столом: pod + винительный, pod stół."},
    {id:"prepsp-5", prompt:"Czekam przed ___. (dom)", answers:["domem"], explanation:"Положение перед объектом: przed + творительный."},
    {id:"prepsp-6", prompt:"Z ogrodu przeszedłem przed ___ i tam czekałem. (dom)", answers:["dom"], explanation:"Конечная область движения находится перед домом: przed + винительный, przed dom."},
    {id:"prepsp-7", prompt:"Latem jedziemy w ___. (góry)", answers:["góry"], explanation:"Направление: устойчиво w góry, винительный."},
    {id:"prepsp-text", prompt:"Переставляем вещи", passage:[
      "Klucze leżą na ",{key:"a",answers:["stole"],hint:"stół · где",label:"форма stół после na"},". Kładę telefon na ",
      {key:"b",options:["stole","stół","stołem"],answers:["stół"],label:"форма stół при направлении"},". Krzesło stoi między ",
      {key:"c",answers:["stołem a oknem"],hint:"stół a okno",label:"формы после między"},"."
    ], explanation:"Na stole - где; na stół - куда; między stołem a oknem - положение, творительный."}
  ]
},
{
  id:"meaning", title:"Одинаковый предлог - разные конструкции",
  lead:"Различай z, o и po по смыслу, а расширенные формы we, ze, ode, beze, przeze, przede, pode и nade запоминай в частотных сочетаниях.",
  tasks:[
    {id:"prepme-1", prompt:"Kawa ___ mlekiem.", options:["z","ze","od"], answers:["z"], explanation:"Z + творительный означает совместность: z mlekiem."},
    {id:"prepme-2", prompt:"Wychodzę ___ domu.", options:["z","ze","od"], answers:["z"], explanation:"Z + родительный означает движение изнутри: z domu."},
    {id:"prepme-3", prompt:"Proszę ___ pomoc.", options:["o","po","za"], answers:["o"], explanation:"Prosić o + винительный: proszę o pomoc."},
    {id:"prepme-4", prompt:"Idę ___ chleb.", options:["o","po","do"], answers:["po"], explanation:"Iść po + винительный означает идти за чем-то: po chleb."},
    {id:"prepme-5", prompt:"Czekaliśmy ___ godzinę. (один раз, целый час)", options:["przez","od","po"], answers:["przez"], explanation:"Длительность: przez + винительный, przez godzinę."},
    {id:"prepme-6", prompt:"Mieszkam ___ Wrocławiu.", options:["w","we","na"], answers:["we"], explanation:"С названием Wrocław в этом сочетании употребляем we: we Wrocławiu."},
    {id:"prepme-7", prompt:"Chodź ___ mną.", options:["z","ze","ode"], answers:["ze"], explanation:"Перед mną употребляется ze: ze mną."},
    {id:"prepme-text", prompt:"Короткое сообщение. Во всех пропусках употребите расширенный предлог с -e.", passage:[
      {key:"a",options:["W","We","Na"],answers:["We"],label:"предлог перед wtorek"}," wtorek wracam ze szkoły razem ",
      {key:"b",options:["z","ze","od"],answers:["ze"],label:"предлог перед wszystkimi"}," wszystkimi. To ważne ",
      {key:"c",options:["przed","przede","pode"],answers:["przede"],label:"предлог перед wszystkim"}," wszystkim dla mnie."
    ], explanation:"We wtorek, ze wszystkimi, przede wszystkim показывают расширенные формы предлогов с беглым e."}
  ]
}
];

const PREP_EXTRA = {
  government:[
    ["Mieszkam niedaleko ___. (park)","parku","Niedaleko требует родительного: parku."],
    ["Spotkajmy się obok ___. (kino)","kina","Obok + родительный: obok kina."],
    ["Nie ma tu nikogo oprócz ___. (ja)","mnie","Oprócz + родительный: oprócz mnie."],
    ["Idę do ___ po receptę. (apteka)","apteki","Do + родительный: do apteki."],
    ["Wracam z ___. (apteka)","apteki","Пара к do apteki: возвращаемся z apteki, z + родительный."],
    ["Książka leży między ___ a lampą. (komputer)","komputerem","Положение: między + творительный."],
    ["Czekam na ciebie przed ___. (spotkanie)","spotkaniem","Przed здесь означает время «перед встречей, до начала встречи» и требует творительного."],
    ["Mówimy o tym po ___. (polski)","polsku","Устойчиво: po polsku."],
    ["Pracuję od ___ do piątku. (poniedziałek)","poniedziałku","Od + родительный: od poniedziałku."],
    ["Dzieci są teraz w ___. (szkoła)","szkole","W + предложный: w szkole."],
    ["Zostaw klucze przy ___. (drzwi)","drzwiach","Przy + предложный множественного: przy drzwiach."],
    ["To informacja według ___. (regulamin)","regulaminu","Według + родительный: według regulaminu."]
  ],
  space:[
    ["Książka leży w ___. (torba)","torbie","Где? W + предложный: w torbie."],
    ["Wkładam książkę do ___. (torba)","torby","В этом сочетании направление внутрь сумки выражаем через do с родительным: włożyć książkę do torby."],
    ["Samochód stoi za ___. (sklep)","sklepem","Где? Za + творительный."],
    ["Samochód przejechał z parkingu za ___ i tam się zatrzymał. (sklep)","sklep","Конечная область находится за магазином: za + винительный, za sklep."],
    ["Lampa wisi nad ___. (stół)","stołem","Где? Nad + творительный."],
    ["Wieszam lampę nad ___. (stół)","stołem","Лампа получает устойчивое расположение над столом: nad + творительный."],
    ["Siedzimy między ___ a Anną. (Piotr)","Piotrem","Положение между: творительный."],
    ["Siadam między ___ a Anną. (Piotr)","Piotrem","Итоговое место между людьми: między + творительный, między Piotrem a Anną."],
    ["Jestem w ___. (Warszawa)","Warszawie","Где? W Warszawie."],
    ["Jadę do ___. (Warszawa)","Warszawy","Направление к городу: do Warszawy."],
    ["Dzieci biegają po ___. (park)","parku","По пространству: po + предложный."],
    ["Idziemy na ___. (spacer)","spacer","На прогулку: na + винительный."]
  ],
  meaning:[
    ["Wracam ___ lekarza do domu.","od","Откуда, от человека: od lekarza."],
    ["Nie idź ___ mnie.","beze","Устойчивая расширенная форма перед mnie: beze mnie."],
    ["Zadzwonię do ciebie ___ obiedzie.","po","После обеда: po obiedzie."],
    ["Czekam ___ autobus już dziesięć minut.","na","Ждать кого/что: czekać na."],
    ["Płacę ___ bilet kartą.","za","Платить за: płacić za."],
    ["Przyjadę ___ godzinę.","za","Через час: za godzinę."],
    ["Mieszkam tu ___ 2020 roku.","od","С 2020 года: od."],
    ["Ten tekst został napisany ___ mnie.","przeze","Устойчивая расширенная форма перед mnie: przeze mnie."],
    ["Idę ___ lekarza, bo jestem chory.","do","К врачу: do lekarza."],
    ["Rozmawialiśmy ___ twojej nowej pracy. (предлог одним словом)","o","Тема разговора выражается через o с предложным: o twojej nowej pracy. Можно также переформулировать с помощью na temat и родительного падежа."],
    ["Jestem gotowy ___ wszystko.","na","Готов к чему: gotowy na + винительный."],
    ["Lampa wisi ___ mną. (форма nad)","nade","Устойчивая расширенная форма перед mną: nade mną."]
  ]
};

for(const practice of PREP_PRACTICE){
  PREP_EXTRA[practice.id].forEach(([prompt, answer, explanation], index) => practice.tasks.push({
    id:`prep-${practice.id}-extra-${index + 1}`, prompt, answers:[answer], explanation
  }));
}

const PREP_TEST = {
  title:"Итоговый тест: польские предлоги",
  lead:"Двадцать пять заданий на выбор предлога, падеж после него и различие положения и направления.",
  tasks:[
    {id:"preptest-1", prompt:"Jedziemy do ___. (Kraków)", answers:["Krakowa"], explanation:"Do + родительный: do Krakowa."},
    {id:"preptest-2", prompt:"Wracam z ___. (uniwersytet)", answers:["uniwersytetu"], explanation:"Z в значении «из» + родительный: z uniwersytetu."},
    {id:"preptest-3", prompt:"Mieszkam u ___. (siostra)", answers:["siostry"], explanation:"U + родительный: u siostry."},
    {id:"preptest-4", prompt:"Herbata bez ___. (cytryna)", answers:["cytryny"], explanation:"Bez + родительный: bez cytryny."},
    {id:"preptest-5", prompt:"Spotkajmy się przy ___. (wejście)", answers:["wejściu"], explanation:"Przy + предложный: przy wejściu."},
    {id:"preptest-6", prompt:"Rozmawiamy o ___. (film)", answers:["filmie"], explanation:"Тема разговора: o + предложный, o filmie."},
    {id:"preptest-7", prompt:"Pytam ___ cenę.", options:["o","po","za"], answers:["o"], explanation:"Pytać o + винительный: o cenę."},
    {id:"preptest-8", prompt:"Po ___ odpoczywam. (praca)", answers:["pracy"], explanation:"После чего: po + предложный, po pracy."},
    {id:"preptest-9", prompt:"Idę po ___. (иду за кофе, kawa)", answers:["kawę"], explanation:"За чем: po + винительный, po kawę."},
    {id:"preptest-10", prompt:"Dron lata nad ___. (miasto)", answers:["miastem"], explanation:"Где движется? Nad + творительный: nad miastem."},
    {id:"preptest-11", prompt:"Dron wzbił się nad ___ i zawisł dokładnie nad ulicami. (miasto, куда поднялся?)", answers:["miasto"], explanation:"Дрон поднялся в новую область над городом: nad + винительный, nad miasto."},
    {id:"preptest-12", prompt:"Samochód stoi za ___. (dom)", answers:["domem"], explanation:"Где? Za + творительный: za domem."},
    {id:"preptest-13", prompt:"Czekałem ___ godzinę. (один раз, целый час)", options:["przez","po","od"], answers:["przez"], explanation:"Длительность действия: przez godzinę."},
    {id:"preptest-14", prompt:"Pracuję ___ poniedziałku.", options:["od","ode","z"], answers:["od"], explanation:"Перед обычным существительным: od poniedziałku."},
    {id:"preptest-15", prompt:"Dostałem wiadomość ___ niego. (он её прислал)", options:["od","ode","z"], answers:["od"], explanation:"Нормально od niego; форма ode нужна прежде всего перед mnie."},
    {id:"preptest-16", prompt:"Nie zaczynajcie ___ mnie. (без моего участия)", options:["beze","bez","ode"], answers:["beze"], explanation:"Перед mnie употребляется расширенная форма: beze mnie."},
    {id:"preptest-17", prompt:"Dzięki ___ zdążyliśmy. (ty)", answers:["tobie"], explanation:"Dzięki требует дательного: dzięki tobie."},
    {id:"preptest-18", prompt:"Usiądź między ___ a Piotrem. (Anna)", answers:["Anną"], explanation:"Положение между объектами: między + творительный, między Anną a Piotrem."},
    {id:"preptest-19", prompt:"Wkładam telefon do ___. (torba)", answers:["torby"], explanation:"Do + родительный: do torby."},
    {id:"preptest-20", prompt:"Telefon leży w ___. (torba)", answers:["torbie"], explanation:"W + положение требует предложного: w torbie."},
    {id:"preptest-21", prompt:"Ten list został napisany ___ mnie. (я автор письма)", options:["przeze","przez","beze"], answers:["przeze"], explanation:"Перед mnie употребляется расширенная форма: przeze mnie."},
    {id:"preptest-22", prompt:"Mieszkam tu ___ pięciu lat.", options:["od","za","przez"], answers:["od"], explanation:"С какого времени: od pięciu lat."},
    {id:"preptest-23", prompt:"Przyjdę ___ dziesięć minut.", options:["za","od","po"], answers:["za"], explanation:"Через десять минут: za dziesięć minut."},
    {id:"preptest-24", prompt:"Wrócił ___ godzinie.", options:["po","przez","za"], answers:["po"], explanation:"Возвращение спустя час: po godzinie."},
    {id:"preptest-25", prompt:"Niebo ___ mną było bezchmurne.", options:["nade","nad","pode"], answers:["nade"], explanation:"Перед mną употребляется расширенная форма: nade mną."}
  ]
};
const topicTasks=(prefix,rows)=>rows.map(([prompt,answer,explanation,options],index)=>({id:`${prefix}-${index+1}`,prompt,answers:[answer].flat(),explanation,...(options?{options}:{})}));
const CONJ_PRACTICE={id:"conjunctions",title:"Практика: союзы",lead:"20 заданий на выбор союза по контексту.",tasks:[]};
const PART_PRACTICE={id:"particles",title:"Практика: частицы",lead:"20 заданий на смысл и употребление частиц.",tasks:[]};
const ALT_PRACTICE={id:"alternations",title:"Практика: чередования",lead:"20 заданий на варианты основы в падежах, мужско-личном множественном и глагольных формах. Выбери полную форму по контексту.",tasks:topicTasks("alt",[
 ["В какой паре меняется гласная основы?","róg → rogu","В rogu основа rog- чередуется с róg-. У król → królu и lekarz → lekarzu меняется только окончание.",["róg → rogu","król → królu","lekarz → lekarzu"]],
 ["Nie ma tu dużego ___. (stół)","stołu","Dopełniacz: stół → stołu, ó ↔ o. Ł остаётся без изменения.",["stołu","stółu","stole"]],
 ["Nie ma mojego ___. (mąż)","męża","Dopełniacz: mąż → męża, ą ↔ ę.",["męża","mąża","mężu"]],
 ["Bolą mnie ___. (ząb, Mianownik мн.)","zęby","Mianownik множественного: ząb → zęby, ą ↔ ę.",["zęby","ząby","zębów"]],
 ["Ona wczoraj ___ studia. (zacząć)","zaczęła","Прошедшее время, форма ona: zacząć → zaczęła, ą ↔ ę.",["zaczęła","zacząła","zaczęli"]],
 ["Pracuję w ___. (apteka)","aptece","Miejscownik: apte-c-e. В основе k → c, окончание -e.",["aptece","apteke","apteku"]],
 ["Samochód stoi na ___. (droga)","drodze","Miejscownik: dro-dz-e. В основе g → dz, окончание -e.",["drodze","droge","drogu"]],
 ["Czytam artykuł o ___. (mucha)","musze","Miejscownik: mu-sz-e. В основе ch → sz, окончание -e.",["musze","muche","muchu"]],
 ["Dzieci są w ___. (szkoła)","szkole","Miejscownik: szko-l-e. В основе ł → l, окончание -e.",["szkole","szkołe","szkołu"]],
 ["Spotykamy się w ___. (sklep)","sklepie","Miejscownik: sklepi-e. I показывает мягкость p в варианте основы, окончание -e.",["sklepie","sklepe","sklepu"]],
 ["Widziałam kota w otwartym ___. (okno)","oknie","Miejscownik: okni-e. I показывает мягкость n в варианте основы, окончание -e.",["oknie","okne","oknu"]],
 ["Boję się dużego ___. (pies)","psa","Dopełniacz: pies → psa. Гласная e исчезает в варианте основы ps-.",["psa","piesa","psu"]],
 ["Ci ___ mieszkają w Warszawie. (Polak, национальность)","Polacy","Mianownik мужско-личного множественного: Polak → Polacy, k → c и окончание -y.",["Polacy","Polaki","Polakowie"]],
 ["Ci ___ czekają na egzamin. (student)","studenci","В именительном мужско-личного множественного student → studenci. Звук t чередуется с ć; перед окончанием -i пишем c.",["studenci","studenty","studentowie"]],
 ["Ja codziennie ___ po polsku. (pisać)","piszę","Форма ja: pisać → piszę, s → sz.",["piszę","piszęsz","pisam"]],
 ["Czy ty ___ to zrobić? (móc)","możesz","Форма ty: móc → możesz, g → ż.",["możesz","mogesz","możę"]],
 ["Ty zawsze ___ tę książkę. (brać)","bierzesz","Форма ty: brać → bierzesz; нужно запомнить вариант основы bierz-.",["bierzesz","biorzesz","brzesz"]],
 ["Ty teraz ___ pociągiem. (jechać)","jedziesz","Форма ty: jechać → jedziesz; вариант основы jedzi-.",["jedziesz","jadziesz","jechasz"]],
 ["On wczoraj nie ___ zostać dłużej. (móc)","mógł","В прошедшем времени ó появляется в форме on: mógł, но ona mogła.",["mógł","mogł","mogła"]],
 ["Oni wczoraj ___ zostać dłużej. (musieć)","musieli","Мужско-личное множественное: musieli. В единственном и немужско-личном множественном: musiał, musiała, musiały.",["musieli","musiali","musiały"]]
] )};
const PEOPLE_PRACTICE={id:"people",title:"Практика: люди и вежливость",lead:"20 заданий на pan/pani, обращения, фамилии, страны и языки.",tasks:topicTasks("people",[["Czy pan ___ czas? (mieć)","ma","Pan требует 3-го лица."],["Czy pani ___ pomóc? (móc)","może","Pani + 3-е лицо."],["Dziękuję ___ za pomoc. (pan)","panu","Дательный: panu."],["Rozmawiam z ___. (pani)","panią","Творительный: z panią."],["Proszę ___, gdzie jest bank? (pan)","pana","Устойчивая формула: proszę pana."],["Panie ___, mam pytanie. (Adam)","Adamie","Обращение: Adamie."],["Pani ___, zapraszam. (Anna)","Anno","Имя в звательном: Anno."],["Nie ma pana ___. (Kowalski)","Kowalskiego","Мужская фамилия склоняется."],["Dla pani ___ (Nowak)","Nowak","Женская фамилия на согласную не склоняется."],["Państwo Kowalscy ___ już gotowi. (być, настоящее время)","są","Państwo вежливо: 3-е лицо множественного."],["Jestem z ___. (Polska)","Polski","Z + родительный: z Polski."],["Mieszkam w ___. (Polska)","Polsce","W + предложный: w Polsce."],["Jadę do ___. (Polska)","Polski","Do + родительный: do Polski."],["Mówię po ___. (polski)","polsku","Po polsku - наречие."],["Uczę się ___. (polski)","polskiego","Uczyć się + родительный."],["Znam ___ język. (polski)","polski","Znać + винительный."],["Ona jest ___. (Polak)","Polką","Женская национальность: Polka в творительном."],["On jest ___. (Niemiec)","Niemcem","Niemiec в творительном: Niemcem."],["W ___ mieszkają moi znajomi. (Niemcy)","Niemczech","W Niemczech."],["Na ___ jest ciepło. (Węgry)","Węgrzech","Na Węgrzech - закрытая норма."]] )};
const ALPHA_PRACTICE={id:"alphabet",title:"Практика: алфавит и произношение",lead:"20 заданий на буквы, сочетания, носовые, ассимиляцию, ударение и основные правила письма.",tasks:topicTasks("alpha",[
 ["Как читается буква c в слове cena?","ц [t͡s]","Польское c обозначает [t͡s], а не к или ч.",["ц [t͡s]","к [k]","ч [t͡ʂ]"]],
 ["Как читается ł в слове mały?","неслоговое у [w]","Ł обозначает губной [w], близкий к белорусскому ў; это не л.",["неслоговое у [w]","твёрдое л [ɫ]","мягкое ль [lʲ]"]],
 ["Какая буква произносится так же, как польское u?","ó","Ó и u обозначают один звук [u], но пишутся по разным орфографическим правилам.",["ó","y","o"]],
 ["Что представляет собой szcz в слове szczęście?","два диграфа и два звука: sz + cz","Szcz состоит из sz и cz и произносится [ʂt͡ʂ], это не один диграф и не русский щ.",["два диграфа и два звука: sz + cz","один диграф и один звук","одна буква с диакритикой"]],
 ["Какая запись передаёт звук dź [d͡ʑ] перед гласной в слове dziecko?","dzi","В dziecko буквы dzi обозначают звук dź перед e; отдельного звука i здесь нет.",["dzi","dż","dz"]],
 ["Какова роль i в начале слова ciasto?","только обозначает мягкость c","В сочетании ci + другая гласная буква i отдельного слога не образует, а обозначает мягкость.",["только обозначает мягкость c","образует отдельный слог","делает c твёрдым"]],
 ["Какова роль i в начале слова cisza?","это гласная [i], которая также смягчает c","Если следующим звуком служит само i, оно произносится как гласная и одновременно показывает мягкость предыдущей согласной.",["это гласная [i], которая также смягчает c","это только знак мягкости без собственного звука","это согласный [j]"]],
 ["Какая упрощённая запись передаёт ą / ę перед b и p?","[om] / [em]","Перед губными b и p появляется носовая согласная [m]: dąb [dɔmp], zęby [ˈzɛmbɨ].",["[om] / [em]","[on] / [en]","[oŋ] / [eŋ]"]],
 ["Какая упрощённая запись передаёт ą / ę перед t, d, c и dz?","[on] / [en]","Перед t, d, c и dz появляется [n]: kąt [kɔnt], ręce [ˈrɛnt͡sɛ].",["[on] / [en]","[om] / [em]","чистые [o] / [e]"]],
 ["Какая упрощённая запись передаёт ą / ę перед k и g?","[oŋ] / [eŋ]","Перед заднеязычными k и g появляется заднеязычный носовой [ŋ]: mąka [ˈmɔŋka], ręka [ˈrɛŋka].",["[oŋ] / [eŋ]","[on] / [en]","[om] / [em]"]],
 ["Что слышно в ą / ę перед щелевыми, например в wąs и węch?","носовой переход без отдельного n или m","Перед щелевыми сохраняется асинхронный носовой переход; вставлять отдельное n или m не нужно.",["носовой переход без отдельного n или m","обязательное n","обязательное m"]],
 ["Как произносится конечное ą в нейтральной норме, например в idą?","с носовым переходом, без отдельного n","Конечное ą сохраняет носовой компонент: в широкой МФА [ˈidɔw̃].",["с носовым переходом, без отдельного n","как сочетание on","как чистое o без носовости"]],
 ["Как обычно произносится конечное ę, например в proszę?","с ослабленной носовостью или как [ɛ]","У конечного ę носовость ослабляется и в обычной речи может исчезать; полная сильная носовость не является более тщательной нормой.",["с ослабленной носовостью или как [ɛ]","обязательно как en","обязательно с полной сильной носовостью"]],
 ["Что происходит с конечным b в произношении слова chleb?","оглушается до [p]","В конце слова звонкий препятственный обычно оглушается: chleb [chlep].",["оглушается до [p]","остаётся [b]","переходит в [v]"]],
 ["Почему prośba произносится приближённо [proźba]?","ś озвончается перед b","Перед звонким препятственным b глухое ś обычно озвончается до ź.",["ś озвончается перед b","b оглушается до p","ś исчезает"]],
 ["Как читается предлог w в сочетании w parku?","как [f]","Ассимиляция переходит границу слов: перед глухим p предлог w оглушается до [f].",["как [f]","как [v]","как [w]"]],
 ["На какой слог падает ударение в слове Warszawa?","на sza: War-SZA-wa","По основному правилу ударение падает на предпоследний слог.",["на sza: War-SZA-wa","на War: WAR-sza-wa","на wa: War-sza-WA"]],
 ["Как правильно распределено ударение в двух формах?","BY-li-śmy; zro-BI-li-by-śmy","В прошедших формах на -śmy ударение нормативно падает на третий слог от конца, в условных 1-го лица множественного - на четвёртый.",["BY-li-śmy; zro-BI-li-by-śmy","by-LI-śmy; zro-bi-LI-by-śmy","by-li-ŚMY; zro-bi-li-by-ŚMY"]],
 ["Какая пара написана по проверяемым чередованиям ch / sz и rz / r?","słuch - słyszeć; wzorzec - wzorcowy","Ch проверяется чередованием с sz, а rz - чередованием с r.",["słuch - słyszeć; wzorzec - wzorcowy","słuh - słyszeć; wzorżec - wzorcowy","słuch - słyszeć; wzorżec - wzorcowy"]],
 ["Как по действующей с 2026 года норме пишутся эти городские названия?","Plac Zbawiciela; ulica Długa","Родовое слово в названии городского объекта пишется с большой, но ulica остаётся исключением со строчной.",["Plac Zbawiciela; ulica Długa","plac Zbawiciela; Ulica Długa","plac zbawiciela; ulica długa"]]
])};
const DIM_PRACTICE={id:"diminutives",title:"Практика: уменьшительные",lead:"20 заданий на формы и уместность уменьшительных.",tasks:[]};
const BRIDGE_PRACTICE={id:"bridges",title:"Практика: мосты и ложные друзья",lead:"20 контекстных заданий из всех пяти тематических групп.",tasks:[]};
const NUM_PRACTICE={id:"numerals",title:"Практика: числительные",lead:"20 заданий на количество, согласование, склонение, даты и время.",tasks:topicTasks("num",[["dwadzieścia jeden ___ (dom, вся группа в именительном)","domów","В именительном dwadzieścia jeden управляет родительным множественного: dwadzieścia jeden domów. В предложном вся группа меняет падеж: przy dwudziestu jeden domach."],["pięć ___ domów (duży)","dużych","В pięć dużych domów прилагательное и существительное имеют форму родительного множественного."],["dwie ___ (książka)","książki","Женский род после dwie."],["Dwa okna ___ otwarte. (być, прошедшее)","były","После dwa сказуемое стоит во множественном числе: dwa okna były."],["___ studentów przyszło. (12, группа мужчин)","Dwunastu","Для указанной группы подходит форма dwunastu: Dwunastu studentów przyszło."],["dwadzieścia dwa ___ (kot, вся группа в именительном)","koty","В именительном dwadzieścia dwa согласуется с существительным: dwadzieścia dwa koty. В предложении Widzę dwadzieścia dwa koty та же форма стоит в винительном."],["dwadzieścia pięć ___ (kot)","kotów","Последний член pięć требует dopełniacz множественного."],["Ile masz ___? (rok)","lat","Возраст: ile masz lat?"],["Jest godzina ___. (2:00, одним словом)","druga","Час - порядковое женского рода."],["Spotkajmy się o ___. (3:00, одним словом)","trzeciej","O której? - o trzeciej."],["Dzisiaj jest ___ maja. (5)","piąty","Дата с jest: piąty maja."],["Urodziłem się ___ maja. (5)","piątego","Когда: piątego maja."],["___ studenci czytają. (2)","Dwaj","Форма dwaj требует mianownik множественного и сказуемое во множественном: Dwaj studenci czytają."],["___ dobrych studentów czekało. (пять мужчин)","Pięciu","Для пяти мужчин здесь нужна форма pięciu: Pięciu dobrych studentów czekało."],["___ dzieci bawiło się w ogrodzie. (3)","Troje","Собирательное: troje dzieci."],["Rozmawiam z ___ studentami. (3)","trzema","В narzędnik числительное trzy имеет форму trzema."],["półtorej ___ (godzina)","godziny","Półtorej для женского рода."],["dwa ___ (procent)","procent","При обозначении процентной величины после числительного: dwa procent, pięć procent."],["To wydarzyło się w roku tysiąc osiemset ___. (1)","pierwszym","Если в составном порядковом числительном нет десятков, изменяется только последнее слово: w roku tysiąc osiemset pierwszym."],["Zapisz słownie 3,14, używając słowa przecinek. Cyfry po przecinku odczytaj jako jedną liczbę.","trzy przecinek czternaście","Десятичный разделитель читается przecinek: trzy przecinek czternaście."]] )};
const QUESTION_PRACTICE={id:"questions",title:"Практика: вопросы",lead:"20 заданий на общий, альтернативный и косвенный вопрос, вопросительные слова, падежные формы и относительное który.",tasks:topicTasks("question",[
  ["___ mieszkasz? - W Gdańsku.","Gdzie","Спрашиваем о месте: gdzie?",["Gdzie","Skąd","Dokąd"]],
  ["___ idziesz? (точно: куда?) - Do sklepu.","Dokąd","Точный вопрос о конечной точке движения: dokąd? В разговоре возможно Gdzie idziesz?",["Dokąd","Skąd","Którędy"]],
  ["___ wracasz? - Z pracy.","Skąd","Спрашиваем об исходной точке: skąd?",["Skąd","Gdzie","Dokąd"]],
  ["___ masz dziś czas?","Czy","Общий вопрос «да / нет» можно явно открыть частицей czy.",["Czy","Kto","Co"]],
  ["___ jesteś smutny? - Bo tęsknię. (нейтрально)","Dlaczego","Ответ причиной исключает kiedy: спрашиваем «почему». Нейтральное слово - dlaczego, разговорный синоним - czemu.",["Dlaczego","Kiedy","Czyj"]],
  ["___ jest ten film? - Ciekawy.","Jaki","Спрашиваем о качестве: jaki?",["Jaki","Który","Czyj"]],
  ["___ z tych filmów wybierasz?","Który","Спрашиваем, какой именно фильм: który film? У неодушевлённого film винительный совпадает с именительным.",["Który","Którą","Którego"]],
  ["___ szukasz? (książka)","Czego","Szukać требует Dopełniacz: czego?",["Czego","Co","Czemu"]],
  ["___ pomagasz? (sąsiad)","Komu","Pomagać требует Celownik: komu?",["Komu","Kogo","Kim"]],
  ["___ piszesz? (орудие письма: długopis)","Czym","Орудие действия стоит в Narzędnik: czym?",["Czym","Czemu","Co"]],
  ["Wolisz kawę ___ herbatę?","czy","В альтернативном вопросе czy соединяет варианты и значит «или».",["czy","że","żeby"]],
  ["___ czekasz? (autobus)","Na co","Czekać na co? - na autobus.",["Na co","Na kogo","Do czego"]],
  ["___ dzwonisz? (lekarz - адресат звонка)","Do kogo","Dzwonić do kogo? - do lekarza.",["Do kogo","O kim","Z kim"]],
  ["___ torby szukasz? - Anny.","Czyjej","Czyj согласуется с предметом; szukać требует Dopełniacz: czyjej torby?",["Czyjej","Czyją","Czyja"]],
  ["___ wracasz? - Wieczorem.","Kiedy","Спрашиваем о времени: kiedy?",["Kiedy","Skąd","Dokąd"]],
  ["___ mówisz po polsku? - Dobrze.","Jak","Спрашиваем о способе или качестве: jak?",["Jak","Czy","Dlaczego"]],
  ["___ to robisz? (вопрос именно о цели) - Żeby pomóc.","Po co","Вопрос о цели: po co?",["Po co","Kiedy","Czym"]],
  ["___ studentów przyszło na zajęcia?","Ilu","С мужско-личным существительным спрашиваем ilu?: Ilu studentów przyszło?",["Ilu","Ile","Które"]],
  ["Nie wiem, ___ jutro pracujesz. (косвенный вопрос «да / нет»)","czy","В косвенном общем вопросе используется czy; перед придаточной частью стоит запятая.",["czy","że","żeby"]],
  ["To jest sklep, w ___ pracuję.","którym","Род и число от sklep, Miejscownik требуется предлогом w: w którym.",["którym","którego","który"]]
] )};
const NEG_PRACTICE={id:"negation",title:"Практика: отрицание",lead:"23 задания на nie, родительный отрицания, отрицательные местоимения и различие nie ma / nie jest.",tasks:topicTasks("neg",[
  ["Nie mam ___. (czas)","czasu","Прямое дополнение czas в Biernik при отрицании переходит в Dopełniacz: nie mam czasu."],
  ["Nikt nic nie ___. (wiedzieć, настоящее)","wie","При отрицательных словах сказуемое сохраняет nie: Nikt nic nie wie."],
  ["Nigdy tam nie ___. (być, ja, мужчина, прошедшее)","byłem","Мужская форма прошедшего времени: Nigdy tam nie byłem."],
  ["Dzisiaj nie ma ___ w domu. (Anna)","Anny","Безличное nie ma требует Dopełniacz: nie ma Anny."],
  ["Anna nie ___ lekarzem. (być, настоящее)","jest","Nie jest отрицает роль; lekarzem остаётся в Narzędnik."],
  ["Nie widzę żadnego ___. (pies)","psa","Żaden согласуется с существительным в Dopełniacz: żadnego psa."],
  ["Nie mam ani ___, ani pieniędzy. (czas)","czasu","При сказуемом остаётся nie, перед повторным ani ставится запятая."],
  ["Nigdzie nie ___ kluczy. (widzieć, ja, настоящее)","widzę","Nigdzie требует отрицания сказуемого: nigdzie nie widzę."],
  ["Nie chcę ___. (kawa)","kawy","Chcę kawę с винительным. При отрицании глагола дополнение переходит в родительный: Nie chcę kawy."],
  ["Czy ktoś dzwoni? - Nie, ___ nie dzwoni.","nikt","С полным сказуемым: Nikt nie dzwoni."],
  ["Nie rozmawiam z ___. (nikt)","nikim","В значении «с кем» предлог z требует Narzędnik: z nikim."],
  ["Teraz on nie ___ w pracy. (być)","jest","Nie jest отрицает местонахождение названного подлежащего."],
  ["W lodówce nie ma ___. (mleko)","mleka","Безличное nie ma + Dopełniacz: nie ma mleka."],
  ["Wczoraj żaden z nich nie ___. (przyjść)","przyszedł","Wczoraj задаёт прошедшее время: żaden nie przyszedł."],
  ["Nie mogę znaleźć swoich ___. (okulary)","okularów","Прямое дополнение при znaleźć под отрицанием стоит в Dopełniacz множественного: okularów."],
  ["Teraz nikomu nic nie ___. (mówić, ja)","mówię","Nikomu и nic не заменяют nie при сказуемом: nie mówię."],
  ["To nie ___ prawda. (być, настоящее)","jest","С конструкцией to jest именная часть стоит в Mianownik: To nie jest prawda."],
  ["Nie słyszę ___. (muzyka)","muzyki","Biernik muzykę при отрицании меняется на Dopełniacz: muzyki."],
  ["Teraz nikt nie ___, gdzie on jest. (wiedzieć)","wie","Teraz задаёт настоящее время: Nikt nie wie."],
  ["Teraz bez ciebie nie ___ tego zrobić. (móc, ja)","mogę","Настоящее время: nie mogę tego zrobić."],
  ["Отрицайте целое предложение, сохранив порядок слов: Czytam książkę. ___.","Nie czytam książki","Książkę стоит в Biernik. При отрицании сказуемого нужна форма Dopełniacz: książki."],
  ["Отрицайте целое предложение, сохранив порядок слов: Pomagam bratu. ___.","Nie pomagam bratu","Pomagam требует Celownik. При отрицании форма bratu сохраняется."],
  ["Отрицайте целое предложение: Śpię. ___.","Nie śpię","Śpię здесь употребляется без дополнения. Достаточно поставить nie перед глаголом."]
] )};
const ORDER_PRACTICE={id:"word-order",title:"Практика: порядок слов",lead:"20 заданий на клитики, się и нейтральный порядок.",tasks:[]};
const IMPERS_PRACTICE={id:"impersonal",title:"Практика: безличные конструкции",lead:"20 заданий на модальные слова, формы с się, -no/-to, время и отличие от пассива.",tasks:[]};
IMPERS_PRACTICE.tasks = topicTasks("impers",[
  ["На табличке нужен однозначный запрет:","Nie wolno tu palić.","Nie wolno однозначно сообщает запрет.",["Nie wolno tu palić.","Nie można tu palić, bo nie mamy papierosów.","Warto tu palić."]],
  ["Дверь заперта, поэтому войти физически невозможно:","Nie można wejść, bo drzwi są zamknięte.","Nie można здесь обозначает практическую невозможность.",["Nie wolno wejść, bo drzwi są zamknięte.","Nie można wejść, bo drzwi są zamknięte.","Nie trzeba wejść, bo drzwi są zamknięte."]],
  ["Нужно срочно вызвать врача:","Trzeba szybko wezwać lekarza.","Trzeba выражает необходимость.",["Warto szybko wezwać lekarza.","Trzeba szybko wezwać lekarza.","Można szybko wezwać lekarza."]],
  ["Совет основан на пользе действия:","Warto przeczytać tę książkę.","Warto значит, что действие имеет смысл.",["Wolno przeczytać tę książkę.","Warto przeczytać tę książkę.","Należy przeczytać tę książkę."]],
  ["Официальная инструкция в регламенте:","Należy zapłacić do piątku.","Należy характерно для книжной и официальной инструкции.",["Warto zapłacić do piątku.","Należy zapłacić do piątku.","Można zapłacić do piątku."]],
  ["Общая рекомендация о здоровье:","Powinno się pić więcej wody.","Powinno się выражает безличную рекомендацию.",["Powinien pić więcej wody.","Powinno się pić więcej wody.","Pito więcej wody."]],
  ["Нам пришлось выйти раньше. Используйте trzeba:","Trzeba było wyjść wcześniej.","Прошедшее от trzeba строится с było и инфинитивом.",["Trzeba wyjść wcześniej.","Trzeba było wyjść wcześniej.","Należało było wyjść wcześniej."]],
  ["Вчера войти было невозможно:","Nie można było wejść.","Прошедшее от można строится с było.",["Nie można wejść.","Nie należało wejść.","Nie można było wejść."]],
  ["Завтра появится возможность оплатить картой:","Jutro będzie można zapłacić kartą.","Будущее от można строится с będzie.",["Jutro można było zapłacić kartą.","Jutro będzie można zapłacić kartą.","Jutro można zapłacić kartą wczoraj."]],
  ["В следующем году потребуется подать новый документ:","W przyszłym roku będzie należało złożyć nowy dokument.","Будущее от należy: będzie należało.",["W przyszłym roku będzie należy złożyć nowy dokument.","W przyszłym roku należało złożyć nowy dokument.","W przyszłym roku będzie należało złożyć nowy dokument."]],
  ["Выберите безличный вопрос «Как по-английски сказать dzień dobry?»","Jak się mówi po angielsku «dzień dobry»?","Mówi się без названного деятеля передаёт обобщённое действие.",["Jak mówi po angielsku «dzień dobry»?","Jak się mówi po angielsku «dzień dobry»?","Jak są mówione po angielsku «dzień dobry»?"]],
  ["Сообщите обычное правило поведения:","Tu się nie pali.","Форма 3-го лица единственного числа с się выражает общее правило.",["Tu się nie pali.","Tu nie palono jutro.","Tu nie jest palony."]],
  ["Выберите безличную конструкцию с się в прошлом:","Wczoraj dobrze się pracowało.","В прошедшем времени безличная форма с się стоит в среднем роде единственного числа: pracowało.",["Wczoraj dobrze się pracował.","Wczoraj dobrze się pracowali.","Wczoraj dobrze się pracowało."]],
  ["В каком предложении się не создаёт безличную конструкцию?","Jak nazywają się te ulice?","Te ulice является подлежащим, а глагол согласуется с ним во множественном числе.",["Mówi się, że będzie drożej.","Jak nazywają się te ulice?","Tu się nie pali."]],
  ["Выберите завершённое действие без названного исполнителя:","Wczoraj wypełniono formularz.","Совершенный вид wypełnić даёт результативную форму wypełniono.",["Wczoraj wypełnia się formularz.","Wczoraj wypełniono formularz.","Wczoraj formularz był wypełniać."]],
  ["Выберите форму на -to:","O ósmej otwarto drzwi.","От otworzyć образуется безличная форма otwarto.",["O ósmej otwarto drzwi.","O ósmej otwierano jutro drzwi.","O ósmej drzwi została otwarta."]],
  ["Как передать длительный процесс без названного исполнителя?","Wczoraj długo pracowano.","Несовершенный вид pracować даёт процессуальное pracowano.",["Wczoraj długo pracowano.","Wczoraj długo pracowało się pracownicy.","Wczoraj długo zostało pracowane."]],
  ["Выберите правильный винительный после формы на -no:","Napisano nową książkę.","Дополнение остаётся в Biernik: nową książkę.",["Napisano nowa książka.","Napisano nowej książki.","Napisano nową książkę."]],
  ["В каком предложении используется страдательный залог с подлежащим?","Książka została napisana po polsku.","Została napisana согласуется с подлежащим książka и образует пассив.",["Napisano książkę po polsku.","Książka została napisana po polsku.","Po polsku pisano książkę."]],
  ["Нейтрально спросите, можно ли вам войти:","Czy wolno mi wejść?","Разрешение относится к лицу в дательном. В нейтральном вопросе употребляется краткое mi. Полная форма mnie возможна при смысловом выделении.",["Czy wolno mnie wejść?","Czy wolno ja wejść?","Czy wolno mi wejść?"]]
]);
ORDER_PRACTICE.tasks = topicTasks("order",[
  ["Нейтральный вопрос о собеседнике:","Jak się nazywasz?","Się не открывает предложение и здесь стоит перед глаголом.",["Się jak nazywasz?","Jak się nazywa ty?","Jak się nazywasz?"]],
  ["Нейтральная просьба о помощи:","Czy możesz mi pomóc?","Краткая безударная форма mi стоит при глагольной группе.",["Czy możesz mnie pomóc?","Czy możesz mi pomóc?","Czy możesz mi pomagam?"]],
  ["Выберите естественный короткий запрет:","Nie martw się.","В короткой фразе się может стоять после глагола.",["Się nie martw.","Nie się martw.","Nie martw się."]],
  ["Нейтральная просьба сказать правду:","Powiedz mi prawdę.","Без контраста употребляется краткая форма mi.",["Powiedz mnie prawdę.","Powiedz mi prawdę.","Powiedz mi mówię prawdę."]],
  ["Нейтральный порядок двух клитик:","Czy podoba ci się ten film?","Для активной речи полезно запомнить частотный порядок ci się.",["Czy podoba ciebie ten film?","Czy podoba ci się ten film?","Czy ci się podobać ten film?"]],
  ["Нейтрально: «Я его хорошо знаю».","Znam go dobrze.","Без логического выделения употребляется краткая форма go.",["Go znam dobrze.","Znam on dobrze.","Znam go dobrze."]],
  ["После предлога do:","Idę do niego.","После предлога нужна форма niego, а не краткое go.",["Idę do go.","Idę do niego.","Idę go do."]],
  ["Выделите именно его, а не Петра:","Jego widziałem wczoraj, nie Piotra.","В начале и при контрасте употребляется полная форма jego.",["Go widziałem wczoraj, nie Piotra.","Jego widziałem wczoraj, nie Piotra.","Widziałem go wczoraj, nie jego."]],
  ["Нейтральный короткий вопрос о сестре:","Gdzie mieszka twoja siostra?","Частотная модель: вопросительное слово + глагол + подлежащее.",["Gdzie mieszkać twoja siostra?","Gdzie mieszka twoja siostra?","Mieszka gdzie twoja siostra czy?"]],
  ["Выберите нормативный вопрос, где подлежащее стоит перед глаголом:","Z kim Piotr wyjechał?","После вопросительной группы подлежащее может стоять перед глаголом.",["Z kim Piotr wyjechał?","Z kim wyjechał się Piotr?","Piotr z kim wyjechał czy?"]],
  ["Ответ на Co jest na stole? (новое сообщение в конце)","Na stole są klucze.","Новое сообщение klucze естественно стоит в конце.",["Klucze są na stole.","Na stole są klucze.","Są klucze na stole co?"]],
  ["Ответ на Gdzie są klucze? (новое сообщение в конце)","Klucze są na stole.","Тема klucze стоит раньше, новое место na stole - в конце.",["Na stole są klucze.","Klucze na stole są co.","Klucze są na stole."]],
  ["Ответ с билетами как уже известной темой на Kto kupił bilety?:","Bilety kupiła Anna.","Тема bilety стоит раньше, новое сообщение Anna - в конце.",["Bilety kupił Anna.","Bilety kupiła Anna.","Kupiła bilety Anna kto."]],
  ["Выделите адресата: «Тебе нравится этот фильм?»","Czy tobie podoba się ten film?","При логическом выделении ci заменяется полной формой tobie.",["Czy ci podoba się ten film?","Czy się ci podoba ten film?","Czy tobie podoba się ten film?"]],
  ["После предлога o:","On myśli tylko o sobie.","После предлога нужна падежная форма sobie, а не się.",["On myśli tylko o się.","On myśli tylko o sobie.","On myśli tylko się sobie."]],
  ["«Я разговариваю сам с собой»:","Rozmawiam sam ze sobą.","После ze употребляется творительный sobą.",["Rozmawiam sam ze się.","Rozmawiam sam ze siebie.","Rozmawiam sam ze sobą."]],
  ["В какой фразе позиция się не подходит для нейтральной речи?","Się uczę polskiego.","В нейтральной фразе się стоит внутри предложения. Начальное się встречается, например, в шутливом Się wie!",["Uczę się polskiego.","Polskiego się uczę.","Się uczę polskiego."]],
  ["Название языка в порядке существительное + прилагательное:","Uczę się języka polskiego.","Классифицирующее прилагательное polski обычно стоит после существительного język.",["Uczę się polskiego języka.","Uczę się języka polskiego.","Polskiego uczę języka się."]],
  ["Контраст: я пригласил тебя, а не его.","Zaprosiłem ciebie, a nie jego.","При противопоставлении употребляются полные формы ciebie и jego.",["Zaprosiłem ciebie, a nie on.","Zaprosiłem ciebie, a nie jego.","Zaprosiłem ty, a nie jego."]],
  ["Какой порядок слов не подходит для нейтральной речи?","Się jeszcze uczę.","В нейтральной фразе się обычно стоит внутри предложения. Разговорная формула Się wie! допускает начальное się.",["Jeszcze się uczę.","Uczę się jeszcze.","Się jeszcze uczę."]]
]);
PEOPLE_PRACTICE.tasks[11] = {id:"people-12",prompt:"Rozmawiam z panią ___. (doktor)",answers:["doktor"],explanation:"После pani название профессии в этой модели не склоняется: z panią doktor."};
PEOPLE_PRACTICE.tasks[12] = {id:"people-13",prompt:"Ona jest ___. (psycholog, женская форма)",answers:["psycholożką"],explanation:"Женская форма psycholożka после być стоит в творительном: psycholożką. Мужское название в применении к женщине - Ona jest psychologiem - тоже нормативно, но здесь тренируем феминатив."};
PEOPLE_PRACTICE.tasks[15] = {id:"people-16",prompt:"Znam ___. (polski)",answers:["polski"],explanation:"Znać + Biernik: Znam polski."};
PEOPLE_PRACTICE.tasks[19].explanation = "Na Węgrzech - традиционный и наиболее привычный вариант; современная норма допускает также we Węgrzech.";
NUM_PRACTICE.tasks[17].explanation = "В этой конструкции после dwa: dwa procent. Слово procent в других падежах склоняется: o dwóch procentach.";
CONJ_PRACTICE.tasks = topicTasks("conj",[
  ["Kupiłem chleb ___ mleko.","i","Соединяем два предмета: i. Здесь также возможно oraz.",["i","ale","więc"]],
  ["On czyta, ___ ja piszę.","a","Лёгкое противопоставление: a.",["a","oraz","czyli"]],
  ["Chciałem pójść, ___ nie mogłem.","ale","Сильное противопоставление: ale.",["ale","czyli","oraz"]],
  ["Możesz zamówić herbatę ___ kawę.","lub","Обычный выбор в утверждении: lub.",["lub","ale","więc"]],
  ["Nie mam ani czasu, ___ pieniędzy.","ani","Парная конструкция ani… ani, запятая перед вторым ani.",["ani","lub","oraz"]],
  ["Spóźniłem się, ___ pobiegłem.","więc","Следствие: więc.",["więc","czyli","oraz"]],
  ["Byłem chory, ___ nie przyszedłem.","dlatego","Следствие в отдельной части: dlatego.",["dlatego","oraz","ani"]],
  ["Ja lubię herbatę, ___ on kawę.","natomiast","Сопоставляем два элемента: natomiast.",["natomiast","czyli","bo"]],
  ["Jest weekend, ___ sobota i niedziela.","czyli","Пояснение другими словами: czyli.",["czyli","ale","oraz"]],
  ["Zaprosiłem rodzinę ___ przyjaciół.","oraz","Соединяем однородные элементы: oraz. Здесь также возможно i.",["oraz","ale","ani"]],
  ["Wiem, ___ przyjdzie.","że","После глагола знания: że.",["że","żeby","gdyby"]],
  ["Chcę, ___ przyszedł wcześniej. (хочу, чтобы он пришёл)","żeby","Желание при разных субъектах: żeby. Книжный синоним - aby.",["żeby","że","bo"]],
  ["Nie przyszedłem, ___ byłem chory. (выберите союз для формального письма)",["ponieważ","gdyż"],"Оба союза выражают причину: ponieważ и gdyż. В повседневной речи обычен bo.",["ponieważ","bo","gdyż"]],
  ["Nie idę, ___ pada deszcz. (выберите самый разговорный союз)","bo","Для непринуждённой реплики из этих вариантов лучше подходит bo.",["bo","ponieważ","gdyż"]],
  ["___ będziesz gotowy, zadzwoń.","Jeśli","Реальное условие: jeśli. Равноправный вариант - jeżeli.",["Jeśli","Gdyby","Odkąd"]],
  ["___ miał czas, poszedłby.","Gdyby","Нереальное условие: gdyby, дальше условное наклонение.",["Gdyby","Odkąd","Zanim"]],
  ["Zadzwonię, ___ przyjadę. (когда приеду)","gdy","Время будущего действия: gdy. Равноправный вариант - kiedy.",["gdy","czyli","chociaż"]],
  ["Poszedłem, ___ padał deszcz.","chociaż","Уступка: chociaż. Синоним - mimo że, но запятая тогда идёт перед mimo.",["chociaż","czyli","oraz"]],
  ["___ wyjdziesz, zamknij okno.","Zanim","Сначала одно действие, потом другое: zanim.",["Zanim","Odkąd","Czyli"]],
  ["___ tu mieszkam, jestem szczęśliwy.","Odkąd","Начальная точка длительного состояния: odkąd.",["Odkąd","Zanim","Czyli"]]
]);
PART_PRACTICE.tasks = topicTasks("part",[
  ["___ dobrze, mów.","No","Разговорное «ну»: no.",["Wcale","No","Dopiero"]],
  ["___ jesteś głodny? (нейтральный вопрос)","Czy","Вопрос да/нет: czy.",["Czy","Niby","Aż"]],
  ["___ będzie padać.","Chyba","Неуверенное предположение: chyba.",["Owszem","Wcale","Chyba"]],
  ["___ pójdziemy do kina? (предложение)","Może","Мягкое предложение: może.",["Może","Wcale","Dopiero"]],
  ["On ___ śpi. (предположение)","pewnie","Уверенное предположение: pewnie.",["ależ","pewnie","owszem"]],
  ["___ pan wejdzie. (пригласите войти)","Niech","Вежливое побуждение: niech.",["Czy","Wcale","Niech"]],
  ["___ się udało! (пожелайте, чтобы всё получилось)","Oby","Пожелание передаёт oby: Oby się udało!",["Oby","Wcale","Owszem"]],
  ["___ tylko zdążyć na pociąg!","Żeby","Пожелание / восклицание: żeby.",["Nawet","Żeby","Przecież"]],
  ["___ mówiłem, że będzie trudno. (напоминание: «я же говорил»)","Przecież","Напоминание собеседнику: przecież.",["Wcale","Dopiero","Przecież"]],
  ["- To dokładnie o tym mówiłem. - ___.","Właśnie","Подтверждение «вот именно»: właśnie.",["Właśnie","Dopiero","Nawet"]],
  ["Jest ___ pięć miejsc, więc wszyscy się zmieścimy.","akurat","Ровно столько, сколько нужно: akurat.",["dopiero","akurat","wcale"]],
  ["___ nie wiem, gdzie on jest.","Naprawdę","Усиление искренности: naprawdę.",["Dopiero","Owszem","Naprawdę"]],
  ["Mam ___ pięć złotych. (всего пять)","tylko","Ограничение количества: tylko.",["tylko","niby","owszem"]],
  ["___ nie wiedziałem o tej zmianie.","Nawet","Усиление: nawet.",["Nawet","Dopiero","Owszem"]],
  ["To mi się ___ nie podoba. (совсем не нравится)","wcale","«Совсем не» с nie: wcale.",["dopiero","wcale","owszem"]],
  ["Jest ___ piąta, mamy czas. (ещё только пять)","dopiero","«Только» о времени: dopiero.",["akurat","nawet","dopiero"]],
  ["- Czy zgadzasz się? - ___, ale mam pytanie.","Owszem","Вежливое согласие: owszem.",["Wcale","Owszem","Ależ"]],
  ["___ nie! To niemożliwe.","Ależ","Эмоциональное усиление: ależ.",["Dopiero","Owszem","Ależ"]],
  ["On ___ się uczy, ale nie widzę efektów. (якобы учится)","niby","Сомнение в видимости действия: niby.",["niby","akurat","owszem"]],
  ["___ nie pójdę dziś na spotkanie. (скорее всего не пойду)","Raczej","Мягкое «скорее нет»: raczej.",["Raczej","Owszem","Dopiero"]]
]);
DIM_PRACTICE.tasks = [
  {id:"dim-1",prompt:"Обычная уменьшительная форма от kot:",options:["kotek","kotunia","kociątko"],answers:["kotek"],explanation:"Обычная уменьшительная форма: kotek."},
  {id:"dim-2",prompt:"Нейтральное уменьшительное от pies:",options:["piesek","piesunia","psiak"],answers:["piesek"],explanation:"Нейтральная уменьшительная форма: piesek."},
  {id:"dim-3",prompt:"Нейтральное уменьшительное от dom:",options:["domek","domunia","domczek"],answers:["domek"],explanation:"Нейтральная уменьшительная форма: domek."},
  {id:"dim-4",prompt:"Нейтральное уменьшительное от książka:",options:["książeczka","książunia","książkaś"],answers:["książeczka"],explanation:"Нейтральная уменьшительная форма: książeczka."},
  {id:"dim-5",prompt:"Выберите экспрессивную форму kawa с суффиксом -k-:",options:["kawka","kawunia","kawieczka"],answers:["kawka"],explanation:"Kawka образовано с суффиксом -k-. Экспрессивная форма kawunia тоже существует, но образована иначе."},
  {id:"dim-6",prompt:"Обычная ласковая форма от mama:",options:["mamusia","mamulka","mamka"],answers:["mamusia"],explanation:"Обычная ласковая форма: mamusia."},
  {id:"dim-7",prompt:"Ласковая форма от córka на -eczka:",options:["córeczka","córunia","córeńka"],answers:["córeczka"],explanation:"Córeczka - ласковая форма от córka."},
  {id:"dim-8",prompt:"Нейтральное уменьшительное от ręka:",options:["rączka","ręczka","rękusia"],answers:["rączka"],explanation:"Чередование: ręka → rączka."},
  {id:"dim-9",prompt:"Нейтральное уменьшительное от okno:",options:["okienko","oknoś","okieneczko"],answers:["okienko"],explanation:"Нейтральная уменьшительная форма: okienko."},
  {id:"dim-10",prompt:"Нейтральное уменьшительное от mleko:",options:["mleczko","mleczunia","mleczek"],answers:["mleczko"],explanation:"Нейтральная уменьшительная форма: mleczko."},
  {id:"dim-11",prompt:"Обычная уменьшительная форма от słońce:",options:["słoneczko","słońcko","słoneko"],answers:["słoneczko"],explanation:"Słoneczko - обычная уменьшительная форма; słonko тоже живое ласковое слово."},
  {id:"dim-12",prompt:"Какая форма может быть обычным названием небольшой сумки, а не выражением нежности?",options:["torebka","torunia","toreńka"],answers:["torebka"],explanation:"Torebka лексикализовалась в значениях небольшой сумки и упаковки."},
  {id:"dim-13",prompt:"Форма от mały с суффиксом -utki:",options:["malutki","maleńki","małuszek"],answers:["malutki"],explanation:"Форма с суффиксом -utki: malutki. Maleńki - тоже нормальное слово, но образовано иначе."},
  {id:"dim-14",prompt:"Экспрессивная форма от ładny:",options:["ładniutki","ładniuszek","ładnicek"],answers:["ładniutki"],explanation:"Ładniutki добавляет положительную оценку: хорошенький."},
  {id:"dim-15",prompt:"В официальном письме выберите нейтральную просьбу об оплате:",options:["Proszę o przesłanie pieniążków.","Proszę o przesłanie pieniędzy.","Podeślij pieniążki."],answers:["Proszę o przesłanie pieniędzy."],explanation:"В официальном письме безопасна нейтральная форма pieniędzy."},
  {id:"dim-16",prompt:"Медсестра обращается к незнакомому взрослому пациенту:",options:["Pobierzemy krew do probówki.","Pobierzemy krewkę do probóweczki.","Weźmiemy krwieczkę."],answers:["Pobierzemy krew do probówki."],explanation:"Уменьшительные krewka и probóweczka могут прозвучать инфантилизирующе; нейтральны krew и probówka."},
  {id:"dim-17",prompt:"Наиболее нейтральная разговорная форма имени Anna:",options:["Ania","Anusia","Anka"],answers:["Ania"],explanation:"Ania - наиболее нейтральная форма; Anusia и Anka тоже употребляются, но несут другой оттенок."},
  {id:"dim-18",prompt:"Официант говорит Kawka dla pani? Как точнее описать kawka?",options:["разговорно-экспрессивная форма, уместность зависит от тона","полностью нейтральный термин меню","обязательно маленькая чашка"],answers:["разговорно-экспрессивная форма, уместность зависит от тона"],explanation:"Kawka часто звучит дружелюбно, но остаётся экспрессивной и не сообщает размер порции."},
  {id:"dim-19",prompt:"Родитель утешает ребёнка после царапины. Выберите естественную реплику:",options:["Pokaż rączkę.","Proszę okazać rękę.","Pokaż ręka."],answers:["Pokaż rączkę."],explanation:"В близком общении с ребёнком ласковое rączkę естественно."},
  {id:"dim-20",prompt:"Что верно о форме dzieciątko?",options:["это ласковая форма, особенно частая о младенце","это нейтральное название любого взрослого","это обязательное множественное число"],answers:["это ласковая форма, особенно частая о младенце"],explanation:"Dzieciątko чаще относится к младенцу; о старшем ребёнке может звучать шутливо или иронически."}
];

const PREF_ALL = [
 ["przy-","приближение, прибытие","przyjść · przyjechać","przynieść · przywieźć · przypisać"],
 ["od-","удаление, обратное действие","odejść · odjechać","oddać · odpisać (ответить) · odłożyć"],
 ["do-","достижение цели","dojść · dojechać","dodać · dopłacić · dokończyć"],
 ["w-","внутрь","wejść · wjechać","włożyć · wpisać · wrzucić"],
 ["wy-","наружу; до конца","wyjść · wyjechać","wyjąć · wypić · wypisać · wypełnić"],
 ["prze-","сквозь, через; заново","przejść · przejechać","przeczytać · przepisać · przenieść"],
 ["pod-","под; вплотную; вверх (podnieść)","podejść · podjechać","podpisać · podnieść · podać"],
 ["ob- · o-","вокруг, кругом","obejść · objechać","opisać · obejrzeć · owinąć"],
 ["roz- (иногда с się)","в разные стороны","rozejść się · rozjechać się","rozłożyć · rozpakować · rozdać"],
 ["za-","по пути, ненадолго; начало","zajść · zajechać","zapisać · zamknąć · zacząć"],
 ["po-","начало движения; недолго","pójść · pojechać","poczytać · posiedzieć · pobiegać"],
 ["z- · s-","вниз; до конца","zejść · zjechać","zrobić · zjeść · skończyć · spisać"],
 ["na-","на поверхность; накопление","najechać","napisać · nalać · nasypać · najeść się"],
 ["u-","отделение; завершение","ujść","uciec · ugotować · umyć · uszyć"]
];
const PREF_ASPEKT = [
 ["przyjść","przychodzić","przyjechać","przyjeżdżać"],
 ["wyjść","wychodzić","wyjechać","wyjeżdżać"],
 ["wejść","wchodzić","wjechać","wjeżdżać"],
 ["odejść","odchodzić","odjechać","odjeżdżać"],
 ["dojść","dochodzić","dojechać","dojeżdżać"],
 ["przejść","przechodzić","przejechać","przejeżdżać"]
];
const SKROTY = [
 ["np.","na przykład","например"],
 ["itd.","i tak dalej","и так далее"],
 ["itp.","i tym podobne","и тому подобное"],
 ["m.in.","między innymi","в частности, среди прочего"],
 ["tzn.","to znaczy","то есть"],
 ["tzw.","tak zwany","так называемый"],
 ["ok.","około","около, примерно"],
 ["godz.","godzina","час; godz. pracy = godziny pracy (часы работы)"],
 ["ul. · al. · pl. · os.","ulica · aleja · plac · osiedle","улица, проспект, площадь, микрорайон"],
 ["nr","numer","номер"],
 ["zł · gr","złoty · grosz","злотый, грош"],
 ["szt.","sztuka","штука"],
 ["pn.–pt.","poniedziałek – piątek","пн - пт"],
 ["dot.","dotyczy","касательно"],
 ["ws.","w sprawie","по вопросу"],
 ["ww.","wyżej wymieniony","вышеупомянутый"],
 ["br.","bieżącego roku","текущего года"],
 ["wg","według","согласно"],
 ["ds.","do spraw","по делам - в названиях должностей"],
 ["dr · mgr · inż. · prof.","doktor · magister · inżynier · profesor","учёные степени, научные и профессиональные титулы"]
];
const MOWA_ZAL = [
 ["«Przyjdę jutro».","Powiedział, że przyjdzie następnego dnia.","будущее осталось будущим; изменились лицо глагола и обозначение дня"],
 ["«Jestem chory».","Powiedział, że jest chory.","настоящее осталось настоящим"],
 ["«Byłem w domu».","Powiedział, że był w domu.","прошедшее осталось прошедшим"],
 ["«Czy masz czas?»","Zapytał, czy mam czas.","вопрос да/нет → czy"],
 ["«Gdzie mieszkasz?»","Zapytał, gdzie mieszkam.","вопросительное слово сохраняется, порядок прямой"],
 ["«Zrób to!»","Powiedział, żebym to zrobił. · Kazał mi to zrobić.","приказ → żeby с личным окончанием или kazać + инфинитив"]
];
const CZAS_WYR = [
 ["za + Biernik","через сколько - в будущем","za godzinę · za tydzień · za dwa lata"],
 ["… temu","сколько назад","godzinę temu · tydzień temu · dwa lata temu"],
 ["przez + Biernik","сколько длилось","przez godzinę · przez cały dzień · przez rok"],
 ["w ciągu + Dopełniacz","за какой срок успею","w ciągu godziny · w ciągu tygodnia"],
 ["od … do … + Dopełniacz","с и до","od poniedziałku do piątku · od dziewiątej do piątej"],
 ["od + Dopełniacz","с какого момента","od rana · od dwóch lat; с наречием: od wczoraj"],
 ["do + Dopełniacz","до какого момента","do piątku · do końca miesiąca"],
 ["na + Biernik","на какой срок","jadę na tydzień · na chwilę; с наречием: na zawsze"],
 ["po + Miejscownik","после чего","po pracy · po obiedzie · po wakacjach"],
 ["przed + Narzędnik","перед чем","przed obiadem · przed wyjazdem"],
 ["co + Biernik","каждые","co dzień · co tydzień · co miesiąc · co dwie godziny"],
 ["w + Biernik","в какой день","w poniedziałek · we wtorek · w środę"],
 ["w + Miejscownik","в каком месяце, году","w maju · w tym roku · w 2026 roku"],
 ["o + Miejscownik","во сколько","o piątej; отдельно o wpół do ósmej (do + родительный)"]
];

const ASPEKT_UWAGI = {
 "znać": "начало знакомства или получение знания: poznawać / poznać",
 "oznaczać": "в значении «отмечать, помечать»",
 "myśleć": "подумать; значение зависит от контекста",
 "liczyć": "в значении «сосчитать»; liczyć na pomoc значит «рассчитывать на помощь»",
 "mieszkać": "начало состояния: zamieszkać",
 "lubić": "начало состояния: polubić",
 "kochać": "начало состояния: pokochać",
 "patrzeć": "недолго: popatrzeć",
 "słuchać": "недолго: posłuchać",
 "uczyć się": "результат: nauczyć się",
 "pamiętać": "переход к состоянию: zapamiętać; видовая пара: zapamiętywać / zapamiętać",
 "siedzieć": "смена положения: siadać / usiąść",
 "czekać": "подождать какое-то время",
 "szukać": "возможный результат поиска: znaleźć; видовая пара: znajdować / znaleźć",
 "rozmawiać": "поговорить",
 "nieść": "результат движения: отнести"
};

const WYBOR = [
 ["процесс, «был этим занят»","несов.","Wczoraj czytałem tę książkę."],
 ["результат достигнут","сов.","Wczoraj przeczytałem tę książkę."],
 ["привычка, повторяющийся процесс","несов.","Codziennie robię zakupy."],
 ["один достигнутый результат","сов.","Dziś zrobiłem zakupy."],
 ["фон, на котором что-то случилось","несов.","Kiedy czytałem, zadzwonił telefon."],
 ["единичное событие, показанное целиком на фоне процесса","сов.","Kiedy czytałem, zadzwonił telefon."],
 ["после chcieć, musieć - процесс","несов.","Chcę czytać. · Muszę robić to codziennie."],
 ["после chcieć, musieć - результат","сов.","Chcę przeczytać. · Muszę zrobić to dziś."],
 ["сколько длился процесс","несов.","Czytałem przez godzinę."],
 ["за какой срок удалось закончить действие","сов.","Przeczytałem to w godzinę."],
 ["отрицание общего факта","несов.","Nie czytałem tej książki."],
 ["приказ добиться результата","сов.","Zrób to!"],
 ["обычный запрет на действие","несов.","Nie rób tego!"]
];
const WYBOR_SLOWA = [
 ["несовершенный тянут","zawsze · często · zwykle · codziennie · długo · przez godzinę · ciągle"],
 ["совершенный тянут","nagle · wreszcie · w końcu · od razu · nareszcie · w godzinę"],
 ["тянут в обе стороны","już · nigdy: Już to zrobiłem - сов., Już czytam - несов., Nigdy tego nie zrobiłem - сов."]
];

const LICZ_GRUPA = [
 ["1","jeden duży dom","Mianownik ед.","jest · był","Jeden duży dom stoi pusty."],
 ["2, 3, 4","dwa duże domy","Mianownik мн.","są · były","Dwa duże domy zostały sprzedane."],
 ["0, 5-19","pięć dużych domów","Dopełniacz мн.","jest · było","Pięć dużych domów zostało sprzedanych."],
 ["2-4, мужчины","dwaj dobrzy studenci","Mianownik мн.","czytają · czytali","Dwaj dobrzy studenci czytają."],
 ["2-4, мужчины - вариант","dwóch dobrych studentów","Dopełniacz мн.","czyta · czytało","Dwóch dobrych studentów czyta."],
 ["мужско-личная группа с pięciu","pięciu dobrych studentów","Dopełniacz мн.","czeka · czekało","Pięciu dobrych studentów czekało."]
];

const ROD_PRACTICE = {
  id:"gender", title:"Практика: род существительных", lead:"20 заданий на род, согласование и три типа мужских существительных.",
  tasks:[
    {id:"gender-1",prompt:"___ książka leży na stole.",options:["Ten","Ta","To"],answers:["Ta"],explanation:"Książka - женский род: ta książka."},
    {id:"gender-2",prompt:"___ album leży na stole.",options:["Ten","Ta","To"],answers:["Ten"],explanation:"Album заканчивается буквами -um, но это склоняемое существительное мужского рода: ten album, z albumu."},
    {id:"gender-3",prompt:"___ telefon jest nowy.",options:["Ten","Ta","To"],answers:["Ten"],explanation:"Telefon - мужской род: ten telefon."},
    {id:"gender-4",prompt:"To jest dobry ___ (kolega).",answers:["kolega"],explanation:"Kolega оканчивается на -a, но обозначает мужчину: dobry kolega."},
    {id:"gender-5",prompt:"___ studenci przyszli pierwsi.",options:["Ci","Te","Tych"],answers:["Ci"],explanation:"Studenci требует мужско-личной формы множественного числа: ci studenci."},
    {id:"gender-6",prompt:"___ kobiety przyszły pierwsze.",options:["Ci","Te","Tych"],answers:["Te"],explanation:"Группа женщин не является мужско-личной: te kobiety."},
    {id:"gender-7",prompt:"___ psy są bardzo spokojne.",options:["Ci","Te","Tych"],answers:["Te"],explanation:"Животные во множественном - не мужско-личные: te psy."},
    {id:"gender-8",prompt:"Anna i Piotr ___ już w domu.",options:["byli","były","było"],answers:["byli"],explanation:"В смешанной группе есть мужчина, поэтому мужско-личная форма: byli."},
    {id:"gender-9",prompt:"Moje dzieci ___ jeszcze małe.",options:["jest","są","byli"],answers:["są"],explanation:"Dzieci - немужско-личное множественное число: są / były / małe."},
    {id:"gender-10",prompt:"Widzę dobrego ___ (pies).",answers:["psa"],explanation:"Pies - m2: в винительном единственного форма как в родительном, psa."},
    {id:"gender-11",prompt:"Widzę nowy ___ (telefon).",answers:["telefon"],explanation:"Telefon - m3: винительный совпадает с именительным, telefon."},
    {id:"gender-12",prompt:"Widzę nowych ___ (student).",answers:["studentów"],explanation:"Student - m1: винительный множественного совпадает с родительным, studentów."},
    {id:"gender-13",prompt:"Widzę dwa małe ___ (pies).",answers:["psy"],explanation:"Во множественном m2 использует немужско-личную модель: dwa małe psy."},
    {id:"gender-14",prompt:"___ muzeum jest blisko centrum.",options:["Ten","Ta","To"],answers:["To"],explanation:"Muzeum - среднее заимствованное существительное на -um: to muzeum."},
    {id:"gender-15",prompt:"Palę ___. (papieros)",options:["papieros","papierosa","papierosem"],answers:["papierosa"],explanation:"Papieros обозначает вещь, но лексически относится к m2: Biernik единственного совпадает с Dopełniacz, papierosa."},
    {id:"gender-16",prompt:"___ mężczyzna czeka przed domem. (согласуйте указательное слово с существительным)",options:["Ten","Ta","To"],answers:["Ten"],explanation:"Mężczyzna на -a, но это мужской род: ten mężczyzna."},
    {id:"gender-17",prompt:"Moi rodzice ___ bardzo zmęczeni.",options:["byli","były","było"],answers:["byli"],explanation:"Rodzice - мужско-личное множественное: byli."},
    {id:"gender-18",prompt:"___ drzwi są zamknięte.",options:["Ci","Te","Tych"],answers:["Te"],explanation:"Drzwi существуют только во множественном и не являются мужско-личными: te drzwi."},
    {id:"gender-19",prompt:"Ta metoda jest bardzo ___.",options:["dobry","dobra","dobre"],answers:["dobra"],explanation:"Metoda - женский род: dobra metoda."},
    {id:"gender-20",prompt:"___ problem jest trudny. (согласуйте указательное слово с существительным)",options:["Ten","Ta","To"],answers:["Ten"],explanation:"Problem - мужской род: ten problem."}
  ]
};

const ADV_PRACTICE = {
  id:"adverbs", title:"Практика: наречия", lead:"20 заданий на форму наречия, время, место, частотность и сравнение.",
  tasks:[
    {id:"adv-1",prompt:"Mówię ___ po polsku. (dobry)",answers:["dobrze"],explanation:"Наречие от dobry - dobrze: говорит как?"},
    {id:"adv-2",prompt:"Pociąg jedzie bardzo ___. (szybki)",answers:["szybko"],explanation:"Наречие от szybki - szybko."},
    {id:"adv-3",prompt:"Z całej grupy Anna mówi po polsku ___.",options:["dobrze","lepiej","najlepiej"],answers:["najlepiej"],explanation:"Сравнение со всей группой требует превосходной степени: najlepiej."},
    {id:"adv-4",prompt:"Ten raport opisuje problem ___ niż poprzedni.",options:["szczegółowo","bardziej szczegółowo","najbardziej szczegółowo"],answers:["bardziej szczegółowo"],explanation:"Niż вводит второй элемент сравнения. Среди данных вариантов сравнительная степень - bardziej szczegółowo."},
    {id:"adv-5",prompt:"On mówi ___ niż ja. (cicho)",answers:["ciszej"],explanation:"Сравнительная степень от cicho - ciszej."},
    {id:"adv-6",prompt:"Autobus jest już ___.",options:["blisko","bliski","bliską"],answers:["blisko"],explanation:"Blisko - неизменяемое наречие «близко»."},
    {id:"adv-7",prompt:"W weekend wstaję ___. (późny)",answers:["późno"],explanation:"Наречие от późny - późno."},
    {id:"adv-8",prompt:"Czy możesz mówić trochę ___? (wolno)",answers:["wolniej"],explanation:"Сравнительная степень: wolno → wolniej."},
    {id:"adv-9",prompt:"W dni robocze wstaję bardzo ___. (очень рано утром)",options:["wcześnie","rano","wczoraj"],answers:["wcześnie","rano"],explanation:"Bardzo wcześnie значит «очень рано», а bardzo rano - «очень рано утром». В этой фразе подходят оба варианта."},
    {id:"adv-10",prompt:"Nie mieszkam tutaj; mieszkam ___.",options:["tam","teraz","zawsze"],answers:["tam"],explanation:"Tam - там, противопоставляется tutaj - здесь."},
    {id:"adv-11",prompt:"Ona śpiewa ___. (piękny)",answers:["pięknie"],explanation:"Наречие от piękny - pięknie."},
    {id:"adv-12",prompt:"___ chodzę na basen? Dwa razy w tygodniu.",options:["Jak często","Dokąd","Dlaczego"],answers:["Jak często"],explanation:"О частоте спрашиваем jak często?"},
    {id:"adv-13",prompt:"Robię to ___ niż wcześniej. (łatwo)",answers:["łatwiej"],explanation:"Сравнительная степень наречия: łatwo → łatwiej."},
    {id:"adv-14",prompt:"Idź ___, bo jest ślisko. (ostrożny)",answers:["ostrożnie"],explanation:"Наречие от ostrożny - ostrożnie."},
    {id:"adv-15",prompt:"On ___ rozumie po polsku. (zły)",answers:["źle"],explanation:"От прилагательного zły образуется наречие źle."},
    {id:"adv-16",prompt:"Im wcześniej wyjdziemy, tym ___.",options:["dobrze","lepiej","najlepiej"],answers:["lepiej"],explanation:"В конструкции im…, tym… используются сравнительные формы: tym lepiej."},
    {id:"adv-17",prompt:"Dzieci bawią się ___.",options:["na zewnątrz","zewnętrzne","na zewnętrznym"],answers:["na zewnątrz"],explanation:"В этой конструкции естественно устойчивое сочетание bawić się na zewnątrz."},
    {id:"adv-18",prompt:"Usiądź trochę ___, proszę. (blisko)",options:["blisko","bliżej","najbliżej"],answers:["bliżej"],explanation:"Bliżej - сравнительная степень от blisko. Trochę обозначает небольшую степень различия: «немного ближе»."},
    {id:"adv-19",prompt:"W tym sklepie jest ___ niż w tamtym. (tani)",answers:["taniej"],explanation:"Сравнительная степень наречия: tanio → taniej."},
    {id:"adv-20",prompt:"Wracam do domu ___.",options:["codziennie","codzienny","codzienna"],answers:["codziennie"],explanation:"Codziennie - каждый день, наречие частоты."}
  ]
};

const PRON_PRACTICE = {
  id:"pronouns", title:"Практика: местоимения", lead:"31 задание на личные, возвратные, указательные, притяжательные и обобщающие местоимения.",
  tasks:[
    {id:"pron-1",prompt:"В нейтральной фразе: Znam Adama. Często ___ widzę.",options:["go","nim","jemu"],answers:["go"],explanation:"Нейтральная безударная форма винительного от on - go; полное jego возможно при контрастном ударении."},
    {id:"pron-2",prompt:"Idę do Adama. Idę do ___.",options:["go","niego","jemu"],answers:["niego"],explanation:"После предлога появляется n-: do niego."},
    {id:"pron-3",prompt:"Daję Ani książkę. Daję ___ książkę.",options:["jej","ją","niej"],answers:["jej"],explanation:"Daję komu? jej - дательный."},
    {id:"pron-4",prompt:"Rozmawiam o Ani. Rozmawiam o ___.",options:["jej","nią","niej"],answers:["niej"],explanation:"После o нужна форма с n-: o niej."},
    {id:"pron-5",prompt:"Нейтрально, без противопоставления: Myję ___.",options:["się","sobie","sobą"],answers:["się"],explanation:"Нейтральная краткая форма: myję się. Полное siebie возможно при противопоставлении: Myję siebie, nie dziecko."},
    {id:"pron-6",prompt:"Nie myśl tylko o ___.",options:["się","sobie","sobą"],answers:["sobie"],explanation:"O + предложный: o sobie."},
    {id:"pron-7",prompt:"To jest ___ książka. (ja)",options:["mój","moja","moje"],answers:["moja"],explanation:"Książka - женского рода: moja książka."},
    {id:"pron-8",prompt:"Используйте возвратное притяжательное: Biorę ___ bilet. (обладатель - я)",options:["mój","swój","jego"],answers:["swój"],explanation:"Нейтральный вариант при совпадении обладателя с подлежащим: Biorę swój bilet. При явном противопоставлении можно выделить обладателя: Biorę mój bilet, nie twój. В разговоре mój возможно и без такого контраста."},
    {id:"pron-9",prompt:"___ ludzie czekają na autobus.",options:["Ci","Te","Tych"],answers:["Ci"],explanation:"Мужско-личный именительный множественного: ci ludzie."},
    {id:"pron-10",prompt:"Widzę ___ kobietę. (письменная норма)",options:["ta","tę","tą"],answers:["tę"],explanation:"Литературная норма винительного женского рода: tę kobietę."},
    {id:"pron-11",prompt:"Nie znam ___ adresu.",options:["ten","tego","tym"],answers:["tego"],explanation:"Сравни znam ten adres и nie znam tego adresu: винительный прямого дополнения становится родительным."},
    {id:"pron-12",prompt:"Dzwonię do ___ codziennie. (ty)",options:["cię","ciebie","tobą"],answers:["ciebie"],explanation:"Do + родительный: do ciebie."},
    {id:"pron-13",prompt:"Interesuję się Adamem. Interesuję się ___.",options:["nim","niego","go"],answers:["nim"],explanation:"Творительный местоимения on: nim, также без предлога."},
    {id:"pron-14",prompt:"Maria zrobiła to ___. (без чужой помощи)",options:["sam","sama","sobie"],answers:["sama"],explanation:"Maria - женский род: sama, без чужой помощи."},
    {id:"pron-15",prompt:"Idę z Anną. Idę z ___.",options:["nią","niej","ją"],answers:["nią"],explanation:"Z в значении «с» требует творительного: z nią."},
    {id:"pron-16",prompt:"___ przyszli na spotkanie.",options:["Wszyscy","Wszystkie","Wszystko"],answers:["Wszyscy"],explanation:"Группа мужчин или смешанная группа: wszyscy."},
    {id:"pron-17",prompt:"Patrzę na okno. Patrzę na ___.",options:["nie","je","nim"],answers:["nie"],explanation:"После предлога na форма je получает n-: patrzę na nie."},
    {id:"pron-18",prompt:"Daję Piotrowi książkę. Daję ___ książkę. (нейтрально)",options:["mu","jemu","niego"],answers:["mu"],explanation:"Нейтральная безударная форма дательного от on - mu."},
    {id:"pron-19",prompt:"To jest dom ___ rodziców.",options:["ich","ichni","nimi"],answers:["ich"],explanation:"Ich - неизменяемое притяжательное местоимение: их родителей."},
    {id:"pron-20",prompt:"Какую функцию выполняет się во фразе Drzwi się otworzyły?",options:["изменение состояния","взаимность","безличность"],answers:["изменение состояния"],explanation:"Двери изменили состояние без названного внешнего деятеля."},
    {id:"pron-21",prompt:"Tylko Piotrowi ufam. Tylko ___ ufam.",options:["jemu","mu","niego"],answers:["jemu"],explanation:"После tylko местоимение логически выделено, поэтому нужна полная форма jemu."},
    {id:"pron-22",prompt:"Rozmawiam z rodzicami. Rozmawiam z ___.",options:["nimi","ich","nie"],answers:["nimi"],explanation:"Z в значении «с» требует творительного. Здесь множественное число: z nimi."},
    {id:"pron-23",prompt:"Ten kubek jest przy mnie, a ___ stoi na drugim końcu sali. (явно укажите удалённый предмет)",options:["tamten","ten","taki"],answers:["tamten"],explanation:"Tamten явно отодвигает второй предмет в пространстве."},
    {id:"pron-24",prompt:"Od roku mieszkamy w ___ domu. (всё в том же доме)",options:["tym samym","takim samym","tamtym"],answers:["tym samym"],explanation:"Ten sam означает тот же конкретный объект: w tym samym domu."},
    {id:"pron-25",prompt:"Pod żadnym pozorem ___ otwieraj drzwi.",options:["nie","bez","nic"],answers:["nie"],explanation:"Żaden сохраняет отрицание при сказуемом: pod żadnym pozorem nie otwieraj."},
    {id:"pron-26",prompt:"___ rodzice przyszli na zebranie. (мама и папа)",options:["Oboje","Oba","Obaj"],answers:["Oboje"],explanation:"О родителях как смешанной паре: oboje rodzice."},
    {id:"pron-27",prompt:"Rozmawiam z ___ rodziców.",options:["obojgiem","obiema","obu"],answers:["obojgiem"],explanation:"Творительный собирательного oboje: z obojgiem rodziców."},
    {id:"pron-28",prompt:"___ dzieci wróciły już do domu.",options:["Wszystkie","Wszyscy","Wszystko"],answers:["Wszystkie"],explanation:"Dzieci относятся к немужско-личной группе: wszystkie dzieci."},
    {id:"pron-29",prompt:"___ uczeń dostał własną kartę pracy.",options:["Każdy","Wszyscy","Wszystkie"],answers:["Każdy"],explanation:"Распределительное значение «каждый отдельно»: każdy uczeń."},
    {id:"pron-30",prompt:"Nie zostawiaj dziecka ___. (не оставляй ребёнка одного)",options:["samego","sam","sobą"],answers:["samego"],explanation:"Прямое дополнение zostawiać при отрицании переходит из винительного в родительный: dziecka. Форма samego согласуется с ним и описывает ребёнка."},
    {id:"pron-31",prompt:"Чьё здоровье имеется в виду в Trzeba dbać o swoje zdrowie?",options:["Того, кто должен о нём заботиться","Всегда того, кто произнёс фразу","Обязательно другого человека"],answers:["Того, кто должен о нём заботиться"],explanation:"В безличной фразе обладателя подсказывает действие инфинитива: кто должен заботиться, тот заботится о собственном здоровье."}
  ]
};

const GLOSS_TERMS = [
 ["rzeczownik","существительное","s-cases","Существительные"],
 ["przymiotnik","прилагательное","s-adj","Прилагательные"],
 ["czasownik","глагол","s-verbs","Глаголы"],
 ["przysłówek","наречие","s-adv","Наречия"],
 ["zaimek (osobowy, zwrotny, dzierżawczy, wskazujący)","местоимение (личное, возвратное, притяжательное, указательное)","s-pron","Местоимения"],
 ["liczebnik (główny, porządkowy, zbiorowy)","числительное (количественное, порядковое, собирательное)","s-num","Числительные"],
 ["przyimek","предлог","s-preps","Предлоги"],
 ["spójnik","союз","s-conj","Союзы"],
 ["partykuła","частица","s-part","Частицы"],
 ["wyraz · forma podstawowa","слово · начальная (словарная) форма","",""],
 ["końcówka · temat","окончание · основа","s-alt","Чередования"],
 ["oboczność","чередование","s-alt","Чередования"],
 ["rodzaj męski · żeński · nijaki","мужской · женский · средний род","s-rodz","Род"],
 ["rodzaj męskoosobowy · niemęskoosobowy","мужско-личный · немужско-личный род","s-rodz/~три-мужских-рода","Род"],
 ["liczba pojedyncza (l.poj.) · mnoga (l.mn.)","единственное · множественное число","s-cases","Существительные"],
 ["przypadek · odmiana (deklinacja)","падеж · склонение","s-cases","Существительные"],
 ["koniugacja · osoba","спряжение · лицо","s-verbs/conj","Спряжения"],
 ["bezokolicznik","инфинитив, неопределённая форма","s-verbs/conj","Спряжения"],
 ["czas teraźniejszy","настоящее время","s-verbs/conj","Спряжения"],
 ["czas przeszły","прошедшее время","s-verbs/czasy","Времена"],
 ["czas przyszły (prosty, złożony)","будущее время (простое, составное)","s-verbs/czasy","Времена"],
 ["aspekt dokonany · niedokonany","совершенный · несовершенный вид","s-verbs/czasy","Времена"],
 ["tryb oznajmujący","изъявительное наклонение (обычные времена)","s-verbs/czasy","Времена"],
 ["tryb rozkazujący","повелительное наклонение","s-verbs/tryby","Наклонения"],
 ["tryb przypuszczający","условное наклонение","s-verbs/tryby","Наклонения"],
 ["strona czynna · bierna","действительный · страдательный залог","s-verbs/formy","Причастия и пассив"],
 ["imiesłów","причастие, деепричастие","s-verbs/formy","Причастия и пассив"],
 ["rzeczownik odczasownikowy","отглагольное существительное","s-verbs/formy","Причастия и пассив"],
 ["czasownik zwrotny","возвратный глагол (с się)","s-pron","Местоимения"],
 ["rekcja","управление (какой падеж требует слово)","s-verbs/rekcja","Управление"],
 ["stopień równy · wyższy · najwyższy","положительная · сравнительная · превосходная степень","s-adj/~степени-сравнения-как-образуется","Прилагательные"],
 ["zdanie (główne, podrzędne, względne)","предложение (главное, придаточное, относительное, например с który)","s-conj","Союзы"],
 ["mowa zależna","косвенная речь","s-conj/~косвенная-речь","Союзы"],
 ["pytanie · przeczenie","вопрос · отрицание","s-neg","Отрицание"],
 ["szyk wyrazów","порядок слов","s-order","Порядок слов"],
 ["zdrobnienie","уменьшительная форма","s-dim","Уменьшительные"],
 ["samogłoska · spółgłoska · akcent","гласная · согласная · ударение","s-alpha","Алфавит"]
];
const GLOSS_TASKS = [
 ["Proszę uzupełnić tekst / zdania","Заполните текст / предложения (впишите пропущенное)"],
 ["poprawną / właściwą formą wyrazów w nawiasach","правильной формой слов в скобках"],
 ["zgodnie z podanym przykładem","по данному образцу"],
 ["Proszę przekształcić zdania","Преобразуйте предложения по условию задания"],
 ["bez zmiany znaczenia","не меняя смысла"],
 ["Proszę podkreślić właściwy wyraz","Подчеркните правильное слово"],
 ["Proszę wybrać / zaznaczyć poprawną odpowiedź","Выберите / отметьте правильный ответ"],
 ["Proszę połączyć","Соедините (части, пары)"],
 ["Proszę wpisać","Впишите"],
 ["Proszę ułożyć zdania z podanych wyrazów","Составьте предложения из данных слов"],
 ["Proszę utworzyć formy / odmienić","Образуйте формы / просклоняйте, проспрягайте"],
 ["Proszę zamienić … na …","Замените … на …"],
 ["Proszę użyć","Используйте"],
 ["Proszę poprawić błędy","Исправьте ошибки"],
 ["Proszę odpowiedzieć na pytania","Ответьте на вопросы"],
 ["prawda / fałsz (P / F)","верно / неверно"],
 ["w czasie teraźniejszym / przeszłym / przyszłym","в настоящем / прошедшем / будущем времени"],
 ["w liczbie mnogiej / pojedynczej","во множественном / единственном числе"],
 ["(ja - parkować) · (my - szukać)","в скобках: лицо и глагол, форму ставят в этом лице"],
 ["(nie - spóźniać się, wy)","nie значит отрицание: запрет или отрицательная форма"],
 ["przykład · np. · itp.","образец · например · и т. п."]
];
const TABS = [["s-index","Оглавление"],["s-alpha","Алфавит"],["s-rodz","Род"],["s-cases","Существительные"],["s-alt","Чередования"],["s-adj","Прилагательные"],["s-adv","Наречия"],["s-pron","Местоимения"],["s-q","Вопросы"],["s-num","Числительные"],["s-verbs","Глаголы"],["s-vocab","Словарь"],["s-talk","Разговорная практика"],["s-neg","Отрицание"],["s-order","Порядок слов"],["s-impers","Безличные"],["s-conj","Союзы"],["s-part","Частицы"],["s-ludzie","Люди"],["s-dim","Уменьшительные"],["s-preps","Предлоги"],["s-bridge","Мосты"],["s-games","Все игры"],["s-mil","Milionerzy"],["s-sek","До последней секунды"],["s-det","Языковой детектив"],["s-zd","Собери фразу"],["s-sources","Источники"]];

const GROUPS = [
  ["Основы", [
    ["s-alpha","32 буквы, диграфы, носовые, ударение и ассимиляция"],
    ["s-rodz","Три мужских рода, исключения и несклоняемые слова на -um"],
    ["s-alt","Сводная карта ó/o, ą/ę и изменений согласных"],
  ]],
  ["Склонение", [
    ["s-cases","Семь падежей: когда нужен, предлоги, окончания и чередования"],
    ["s-adj","Согласование, полная парадигма и степени сравнения"],
    ["s-pron","Личные, притяжательные, возвратные, указательные"],
    ["s-num","Какой падеж требует число и что делает с глаголом"],
  ]],
  ["Глагол", [
    ["s-verbs","Спряжения, времена и вид, причастия и управление слов"],
  ]],
  ["Словарь и речь", [
    ["s-vocab","400 полезных слов: глаголы, существительные, прилагательные и наречия"],
    ["s-talk","Готовые фразы, конструкторы, мини-диалоги и фразы спасения"],
  ]],
  ["Предложение", [
    ["s-q","czy для общего вопроса, вопросительное слово для частного"],
    ["s-neg","Отрицания накапливаются, а не гасят друг друга"],
    ["s-order","Тема, новое сообщение и ограничения для безударных слов"],
    ["s-impers","Язык объявлений, вывесок и учреждений"],
  ]],
  ["Служебные слова", [
    ["s-adv","Формы на -o / -e, сравнение и частые непроизводные наречия"],
    ["s-preps","Управление падежом, значения и различия «где / куда»"],
    ["s-conj","Сочинение, подчинение и границы, на которых ставится запятая"],
    ["s-part","Частицы и другие короткие слова: значение, оттенок и написание"],
  ]],
  ["Живая речь", [
    ["s-ludzie","Вежливое «вы» - третье лицо; имена, фамилии, национальности"],
    ["s-dim","Размер, эмоциональная оценка, близость и ирония"],
    ["s-bridge","Фонетические соответствия, белорусский мост, ложные друзья"],
  ]],
  ["Игры", [
    ["s-games","Все игры и как они связаны со справочником"],
    ["s-mil","Пятнадцать вопросов, три подсказки, две несгораемые суммы"],
    ["s-sek","60 секунд на род, вид глагола и орфографию"],
    ["s-det","Найдите ошибку в предложении или докажите, что её нет"],
    ["s-zd","Соберите фразу из слов, среди которых есть лишние"],
  ]],
  ["О проекте", [
    ["s-sources","Как проверяется материал и какие источники имеют приоритет"],
  ]],
];

const LADDER = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 1000000];
const LADDER_SAFE = [5, 10];

const SPEED_CLOCK = {start:60, bonus:2, penalty:5};
const SPEED_SKIP = [
 "aby","ażeby","byleby","chociażby","choćby","czyżby","gdyby","jakby","jakoby","niby","żeby","oby",
 "polski","Burek","Stare Miasto","Nowy Rok","Sejm"
];
const SPEED_ORTHO = [
 ["st(ó)ł","stół → stoły: ó чередуется с o","стол"],["s(ó)l","sól → soli: ó чередуется с o"],["r(ó)g","róg → rogi: ó чередуется с o","рог"],
 ["w(ó)z","wóz → wozy: ó чередуется с o"],["d(ó)ł","dół → doły: ó чередуется с o","существительное «низ, яма»"],["ogr(ó)d","ogród → ogrody: ó чередуется с o"],
 ["samoch(ó)d","samochód → samochody: ó чередуется с o"],["m(ó)j","mój → moja: ó чередуется с o"],["tw(ó)j","twój → twoja: ó чередуется с o"],
 ["sw(ó)j","swój → swoja: ó чередуется с o"],["dw(ó)r","dwór → dworu: ó чередуется с o"],["wiecz(ó)r","wieczór → wieczory: ó чередуется с o"],
 ["p(ó)ł","pół → połowa: ó чередуется с o"],["pok(ó)j","pokój → pokoje: ó чередуется с o","комната"],["mi(ó)d","miód → miodu: ó чередуется с o"],
 ["wr(ó)cić","wracać → wrócić: ó чередуется с a"],["ni(ó)sł","niesie → niósł: ó чередуется с e"],
 ["student(ó)w","окончание -ów"],["dom(ó)w","окончание -ów"],["Krak(ó)w","конец названия -ów, ср. Krakowa"],
 ["poczt(ó)wka","суффикс -ówka"],["stoł(ó)wka","суффикс -ówka"],["(ó)smy","в начале этого слова пишется ó"],["(ó)semka","в начале этого слова пишется ó"],
 ["g(ó)ra","без чередования: написание запоминается"],["kr(ó)l","без чередования: написание запоминается"],["m(ó)zg","без чередования: написание запоминается"],
 ["pr(ó)ba","в формах этого слова пишется ó: próba, próby, próbę"],["wr(ó)bel","без чередования: написание запоминается"],["wsp(ó)lny","без чередования: написание запоминается"],
 ["dom(u)","в конце этой польской формы пишется u"],["ojc(u)","в конце этой польской формы пишется u"],["t(u)","в конце этой польской формы пишется u"],["tem(u)","в конце этой польской формы пишется u"],
 ["(u)lica","в начале этого слова пишется u"],["(u)czeń","в начале этого слова пишется u"],["(u)waga","в начале этого слова пишется u"],
 ["mal(u)tki","суффикс -utki"],["opiek(u)n","суффикс -un"],["podar(u)nek","суффикс -unek"],["leni(u)ch","суффикс -uch"],["ham(u)lec","суффикс -ulec"],["mal(u)szek","суффикс -uszek"],
 ["prac(u)ję","формы глаголов на -ować: pracuję, pracujesz"],["dzięk(u)ję","формы глаголов на -ować: dziękuję, dziękujesz"],["kup(u)jesz","формы глаголов на -ować: kupuję, kupujesz"],
 ["sk(u)wka","производное от skuwać: сохраняется u"],["zas(u)wka","производное от zasuwać: сохраняется u"],
 ["p(rz)yjaciel","в этом слове после p пишется rz"],["t(rz)y","в этом слове после t пишется rz"],["k(rz)esło","в этом слове после k пишется rz"],["g(rz)yb","в этом слове после g пишется rz"],
 ["w(rz)esień","в этом слове после w пишется rz"],["b(rz)eg","в этом слове после b пишется rz"],["d(rz)wi","в этом слове после d пишется rz"],
 ["mala(rz)","суффикс -arz"],["leka(rz)","суффикс -arz"],["kucha(rz)","суффикс -arz"],["tance(rz)","суффикс -erz"],["żołnie(rz)","существительное оканчивается на -erz"],
 ["dwo(rz)ec","dwór → dworzec: rz чередуется с r"],["na gó(rz)e","góra → na górze: rz чередуется с r"],["mo(rz)e","morze → morski: rz чередуется с r","море"],
 ["(rz)eka","без правила: написание запоминается"],["(rz)ecz","без правила: написание запоминается"],
 ["ksią(ż)ka","księga → książka: ż чередуется с g"],["odwa(ż)ny","odwaga → odważny: ż чередуется с g"],["wa(ż)ny","waga → ważny: ż чередуется с g"],
 ["dro(ż)szy","drogi → droższy: ż чередуется с g"],["dru(ż)yna","druh → drużyna: ż чередуется с h"],["gro(ż)ę","groźny → grożę: ż чередуется с ź"],
 ["mro(ż)ony","mróz → mrożony: ż чередуется с z"],["mał(ż)eństwo","в этом слове после ł пишется ż"],["skar(ż)yć","в этом слове после r пишется ż"],["oran(ż)ada","после n пишется ż"],
 ["s(ch)ody","в этом слове звук [x] после s записывается ch"],["s(ch)ab","в этом слове звук [x] после s записывается ch"],["s(ch)owek","в этом слове звук [x] после s записывается ch"],
 ["w miasta(ch)","окончание Miejscownik множественного -ach"],["o stoła(ch)","окончание Miejscownik множественного -ach"],["na ulica(ch)","окончание Miejscownik множественного -ach"],
 ["da(ch)","в конце этого давнего заимствования пишется ch"],["grze(ch)","в конце исконных слов обычно ch"],["mu(ch)a","mucha → muszka: ch чередуется с sz"],
 ["su(ch)y","suchy → susza: ch чередуется с sz"],["pocie(ch)a","pociecha → pocieszyć: ch чередуется с sz"],["u(ch)o","ucho → uszy: ch чередуется с sz"],
 ["(ch)emia","заимствование: написание словарное"],["(ch)arakter","заимствование: написание словарное"],["me(ch)anik","заимствование: написание словарное"],
 ["(ch)leb","без правила: написание запоминается"],["(ch)cieć","без правила: написание запоминается"],
 ["wa(h)a się","waga → waha się: h чередуется с g"],["dru(h)","druh → drużyna: h чередуется с ż; исключение из ch на конце слова"],
 ["(h)igiena","заимствование: написание словарное"],["(h)otel","заимствование: написание словарное"],["(h)arfa","заимствование: написание словарное"],
 ["(h)istoria","заимствование: написание словарное"],["(h)erbata","заимствование: написание словарное"],["(h)umor","заимствование: написание словарное"],["(h)ymn","заимствование: написание словарное"]
];

const VTABS = [["conj","Спряжения"],["czasy","Времена"],["tryby","Наклонения"],["formy","Причастия и пассив"],["rekcja","Управление"]];

const VOCAB_NOUNS = [
 ["czas","время","m · czasu · czasy","Nie mam dziś dużo czasu."],["dzień","день","m · dnia · dni","To był dobry dzień."],
 ["rok","год","m · roku · lata","W tym roku uczę się polskiego."],["chwila","минута, момент","ż · chwili · chwile","Poczekaj chwilę."],
 ["ranek","утро","m · ranka · ranki","To był spokojny ranek."],["wieczór","вечер","m · wieczoru · wieczory","Wieczorem jestem w domu."],
 ["noc","ночь","ż · nocy · noce","W nocy źle spałem."],["tydzień","неделя","m · tygodnia · tygodnie","Do zobaczenia za tydzień."],
 ["weekend","выходные","m · weekendu · weekendy","Co robisz w weekend?"],["godzina","час","ż · godziny · godziny","Mam godzinę czasu."],
 ["dom","дом","m · domu · domy","Wracam do domu."],["mieszkanie","квартира","n · mieszkania · mieszkania","Mieszkam w małym mieszkaniu."],
 ["pokój","комната","m · pokoju · pokoje","Mój pokój jest jasny."],["miasto","город","n · miasta · miasta","To piękne miasto."],
 ["ulica","улица","ż · ulicy · ulice","Mieszkam na tej ulicy."],["miejsce","место","n · miejsca · miejsca","To dobre miejsce na spotkanie."],
 ["sklep","магазин","m · sklepu · sklepy","Sklep jest blisko domu."],["restauracja","ресторан","ż · restauracji · restauracje","Znam dobrą restaurację."],
 ["kawiarnia","кафе","ż · kawiarni · kawiarnie","Spotkajmy się w kawiarni."],["praca","работа","ż · pracy · prace","Dzisiaj mam dużo pracy."],
 ["szkoła","школа","ż · szkoły · szkoły","Szkoła jest niedaleko."],
 ["uczelnia","вуз, высшее учебное заведение","ż · uczelni · uczelnie","Studiuję na uczelni."],["język","язык","m · języka · języki","Polski jest trudnym językiem."],
 ["słowo","слово","n · słowa · słowa","Nie znam tego słowa."],["pytanie","вопрос","n · pytania · pytania","Mam jedno pytanie."],
 ["odpowiedź","ответ","ż · odpowiedzi · odpowiedzi","Nie znam odpowiedzi."],["problem","проблема","m · problemu · problemy","To nie jest duży problem."],
 ["sprawa","дело, вопрос","ż · sprawy · sprawy","Muszę załatwić tę sprawę."],["pomysł","идея","m · pomysłu · pomysły","To świetny pomysł."],
 ["wiadomość","сообщение, известие","ż · wiadomości · wiadomości","Mam dla ciebie wiadomość."],["rozmowa","разговор","ż · rozmowy · rozmowy","To była miła rozmowa."],
 ["telefon","телефон","m · telefonu · telefony","Gdzie jest mój telefon?"],["internet","интернет","m · internetu · -","Nie mam teraz internetu."],
 ["pieniądze","деньги","pl · pieniędzy · pieniądze","Nie mam przy sobie pieniędzy."],["cena","цена","ż · ceny · ceny","Jaka jest cena?"],
 ["bilet","билет","m · biletu · bilety","Poproszę jeden bilet."],["samochód","машина","m · samochodu · samochody","Nie mam samochodu."],
 ["autobus","автобус","m · autobusu · autobusy","Czekam na autobus."],["pociąg","поезд","m · pociągu · pociągi","Pociąg już jedzie."],
 ["droga","дорога, путь","ż · drogi · drogi","To długa droga."],["podróż","поездка, путешествие","ż · podróży · podróże","Podróż była spokojna."],
 ["kawa","кофе","ż · kawy · kawy","Poproszę kawę."],["herbata","чай","ż · herbaty · herbaty","Wolisz kawę czy herbatę?"],
 ["woda","вода","ż · wody · wody","Czy mogę prosić o wodę?"],["jedzenie","еда","n · jedzenia · -","Jedzenie jest gotowe."],
 ["śniadanie","завтрак","n · śniadania · śniadania","Jem śniadanie o ósmej."],["obiad","обед","m · obiadu · obiady","Robimy dziś obiad w domu."],
 ["kolacja","ужин","ż · kolacji · kolacje","Kolacja była bardzo dobra."],["chleb","хлеб","m · chleba · chleby","Kup proszę chleb."],
 ["książka","книга","ż · książki · książki","Czytam ciekawą książkę."],
 ["film","фильм","m · filmu · filmy","Oglądaliśmy dobry film."],["muzyka","музыка","ż · muzyki · -","Lubię tę muzykę."],
 ["zdjęcie","фотография","n · zdjęcia · zdjęcia","Pokaż mi to zdjęcie."],["gra","игра","ż · gry · gry","To moja ulubiona gra."],
 ["firma","компания","ż · firmy · firmy","Pracuję w małej firmie."],["pogoda","погода","ż · pogody · -","Dzisiaj jest piękna pogoda."],
 ["słońce","солнце","n · słońca · -","Dzisiaj świeci słońce."],["deszcz","дождь","m · deszczu · deszcze","Pada deszcz."],
 ["zdrowie","здоровье","n · zdrowia · -","Jak twoje zdrowie?"],["lekarz","врач","m · lekarza · lekarze","Muszę iść do lekarza."],
 ["apteka","аптека","ż · apteki · apteki","Apteka jest obok banku."],["rodzina","семья","ż · rodziny · rodziny","Moja rodzina mieszka daleko."],
 ["mama","мама","ż · mamy · mamy","Dzwonię do mamy."],["tata","папа","m · taty · tatowie","Mój tata pracuje w domu."],
 ["dziecko","ребёнок","n · dziecka · dzieci","Dziecko już śpi."],["syn","сын","m · syna · synowie","Mam jednego syna."],
 ["córka","дочь","ż · córki · córki","Jej córka jest mała."],["brat","брат","m · brata · bracia","Mój brat lubi podróże."],
 ["siostra","сестра","ż · siostry · siostry","Moja siostra mieszka w Warszawie."],["przyjaciel","друг","m · przyjaciela · przyjaciele","Spotykam się z przyjacielem."],
 ["kolega","коллега, приятель","m · kolegi · koledzy","To mój kolega z pracy."],["osoba","человек, персона","ż · osoby · osoby","To bardzo miła osoba."],
 ["pan","господин; вы","m · pana · panowie","Czy pan ma chwilę?"],["pani","госпожа; вы","ż · pani · panie","Czy pani ma chwilę?"],
 ["imię","имя","n · imienia · imiona","Jak masz na imię?"],["numer","номер","m · numeru · numery","Jaki jest twój numer telefonu?"],
 ["Polska","Польша","ż · Polski · -","Mieszkam teraz w Polsce."],
 ["ręka","рука","ż · ręki · ręce","Boli mnie ręka."],
 ["drzwi","дверь, двери","pl · drzwi · drzwi","Drzwi są otwarte."],
 ["koniec","конец","m · końca · końce","To jeszcze nie koniec."],["początek","начало","m · początku · początki","To dopiero początek."],
 ["zmiana","изменение","ż · zmiany · zmiany","Potrzebuję małej zmiany."],["plan","план","m · planu · plany","Jaki masz plan na dziś?"],
 ["decyzja","решение","ż · decyzji · decyzje","Muszę podjąć decyzję."],["pomoc","помощь","ż · pomocy · -","Dziękuję za pomoc."],
 ["głowa","голова","ż · głowy · głowy","Boli mnie głowa."],["stres","стресс","m · stresu · -","Przed rozmową czuję stres."],
 ["sen","сон","m · snu · sny","Potrzebuję więcej snu."],
 ["błąd","ошибка","m · błędu · błędy","To tylko mały błąd."],["przykład","пример","m · przykładu · przykłady","Podaj mi przykład."],
 ["prawda","правда","ż · prawdy · -","To prawda."],["opinia","мнение","ż · opinii · opinie","Jaka jest twoja opinia?"],
 ["powód","причина","m · powodu · powody","Nie znam powodu."],["sposób","способ","m · sposobu · sposoby","To dobry sposób na naukę."],
 ["minuta","минута","ż · minuty · minuty","Poczekaj minutę."],["adres","адрес","m · adresu · adresy","Jaki jest twój adres?"],
 ["klucz","ключ","m · klucza · klucze","Gdzie są moje klucze?"],
 ["nauka","учёба, обучение","ż · nauki · nauki","Nauka języka wymaga czasu."],["spotkanie","встреча","n · spotkania · spotkania","Mam jutro spotkanie."],
 ["wakacje","каникулы, отпуск","pl · wakacji · wakacje","Czekam na wakacje."]
];

const VOCAB_ADJECTIVES = [
 ["dobry","хороший","dobra · dobre · lepszy","To dobry pomysł."],["zły","плохой","zła · złe · gorszy","To nie jest zły dzień."],
 ["duży","большой","duża · duże · większy","To duże miasto."],["mały","маленький","mała · małe · mniejszy","Mam mały problem."],
 ["nowy","новый","nowa · nowe · nowszy","To nowa książka."],["stary","старый","stara · stare · starszy","To stary dom."],
 ["ważny","важный","ważna · ważne · ważniejszy","To ważna sprawa."],["potrzebny","нужный","potrzebna · potrzebne · -","Czy to jest potrzebne?"],
 ["możliwy","возможный","możliwa · możliwe · -","Czy to jest możliwe?"],["łatwy","лёгкий","łatwa · łatwe · łatwiejszy","Polski nie jest łatwy."],
 ["trudny","трудный","trudna · trudne · trudniejszy","To trudne pytanie."],["prosty","простой","prosta · proste · prostszy","To prosty przykład."],
 ["ciekawy","интересный","ciekawa · ciekawe · ciekawszy","To bardzo ciekawy film."],["nudny","скучный","nudna · nudne · nudniejszy","Ten film jest nudny."],
 ["ładny","красивый, милый","ładna · ładne · ładniejszy","To ładne zdjęcie."],["piękny","красивый","piękna · piękne · piękniejszy","Dzisiaj jest piękny dzień."],
 ["miły","приятный, добрый","miła · miłe · milszy","To bardzo miła osoba."],["sympatyczny","приятный, располагающий","sympatyczna · sympatyczne · -","Mam sympatycznych sąsiadów."],
 ["szczęśliwy","счастливый","szczęśliwa · szczęśliwe · -","Jestem dziś szczęśliwy."],["smutny","грустный","smutna · smutne · smutniejszy","Dlaczego jesteś smutny?"],
 ["zmęczony","уставший","zmęczona · zmęczone · -","Jestem trochę zmęczony."],["zajęty","занятый","zajęta · zajęte · -","Jestem teraz zajęty."],
 ["wolny","свободный; медленный","wolna · wolne · wolniejszy","Mam wolny wieczór. · To wolne tempo."],["gotowy","готовый","gotowa · gotowe · -","Jestem gotowy."],
 ["pewny","уверенный","pewna · pewne · pewniejszy","Nie jestem tego pewny."],["spokojny","спокойный","spokojna · spokojne · spokojniejszy","To spokojne miejsce."],
 ["nerwowy","нервный","nerwowa · nerwowe · -","Przed egzaminem jestem nerwowy."],["zdrowy","здоровый","zdrowa · zdrowe · zdrowszy","Chcę być zdrowy."],
 ["chory","больной","chora · chore · bardziej chory","Dzisiaj jestem chory."],["głodny","голодный","głodna · głodne · -","Jestem już głodny."],
 ["spragniony","испытывающий жажду","spragniona · spragnione · -","Jestem bardzo spragniony."],["ciepły","тёплый","ciepła · ciepłe · cieplejszy","Herbata jest jeszcze ciepła."],
 ["zimny","холодный","zimna · zimne · zimniejszy","Woda jest zimna."],["gorący","горячий","gorąca · gorące · gorętszy","Kawa jest gorąca."],
 ["szybki","быстрый","szybka · szybkie · szybszy","To szybki pociąg."],["cichy","тихий","cicha · ciche · cichszy","To ciche miejsce."],
 ["bliski","близкий","bliska · bliskie · bliższy","To jest bliski przyjaciel."],["daleki","далёкий","daleka · dalekie · dalszy","To daleka droga."],
 ["drogi","дорогой","droga · drogie · droższy","Ten hotel jest za drogi."],["tani","дешёвый","tania · tanie · tańszy","Szukam taniego biletu."],
 ["bogaty","богатый","bogata · bogate · bogatszy","To bogaty program."],["biedny","бедный","biedna · biedne · biedniejszy","To biedny kraj."],
 ["czysty","чистый","czysta · czyste · czystszy","Pokój jest czysty."],["brudny","грязный","brudna · brudne · brudniejszy","Buty są brudne."],
 ["pełny","полный","pełna · pełne · pełniejszy","Autobus jest pełny."],["pusty","пустой","pusta · puste · pustszy","Kubek jest pusty."],
 ["otwarty","открытый","otwarta · otwarte · -","Sklep jest jeszcze otwarty."],["zamknięty","закрытый","zamknięta · zamknięte · -","Bank jest już zamknięty."],
 ["bezpieczny","безопасный","bezpieczna · bezpieczne · -","To bezpieczne miejsce."],["niebezpieczny","опасный","niebezpieczna · niebezpieczne · -","To może być niebezpieczne."],
 ["prawdziwy","настоящий","prawdziwa · prawdziwe · -","To prawdziwa historia."],["fałszywy","ложный","fałszywa · fałszywe · -","To fałszywa informacja."],
 ["różny","разный","różna · różne · -","Mamy różne opinie."],["taki","такой","taka · takie · -","Nie znam takiego miejsca."],
 ["inny","другой","inna · inne · -","Mam inny plan."],["słodki","сладкий","słodka · słodkie · słodszy","Ta herbata jest za słodka."],
 ["kwaśny","кислый","kwaśna · kwaśne · kwaśniejszy","Ta cytryna jest kwaśna."],["suchy","сухой","sucha · suche · suchszy","Ręcznik jest już suchy."],
 ["ostatni","последний","ostatnia · ostatnie · -","To moje ostatnie pytanie."],["następny","следующий","następna · następne · -","Do zobaczenia w następnym tygodniu."],
 ["cały","целый, весь","cała · całe · -","Pracowałem cały dzień."],["własny","собственный","własna · własne · -","Mam własne zdanie."],
 ["ulubiony","любимый","ulubiona · ulubione · -","To moja ulubiona kawa."],["zwykły","обычный","zwykła · zwykłe · -","To zwykły dzień."],
 ["specjalny","особенный, специальный","specjalna · specjalne · -","To specjalna okazja."],["lokalny","местный","lokalna · lokalne · -","Lubię lokalne jedzenie."],
 ["polski","польский","polska · polskie · -","To polskie słowo."],["rosyjski","русский","rosyjska · rosyjskie · -","Znam język rosyjski."],
 ["młody","молодой","młoda · młode · młodszy","Jest jeszcze młody."],
 ["wysoki","высокий","wysoka · wysokie · wyższy","To wysoki budynek."],["niski","низкий","niska · niskie · niższy","Stół jest niski."],
 ["silny","сильный","silna · silne · silniejszy","To silny wiatr."],["słaby","слабый","słaba · słabe · słabszy","Mój polski jest jeszcze słaby."],
 ["jasny","светлый, ясный","jasna · jasne · jaśniejszy","To jasny pokój."],["ciemny","тёмный","ciemna · ciemne · ciemniejszy","To ciemny pokój."],
 ["czerwony","красный","czerwona · czerwone · -","Mam czerwony plecak."],["zielony","зелёный","zielona · zielone · -","Lubię zieloną herbatę."],
 ["biały","белый","biała · białe · -","Ściany są białe."],["czarny","чёрный","czarna · czarne · -","Mam czarną kawę."],
 ["niebieski","синий","niebieska · niebieskie · -","Niebo jest niebieskie."],["konieczny","необходимый","konieczna · konieczne · -","To jest konieczne."],
 ["poważny","серьёзный","poważna · poważne · -","To poważny problem."],["śmieszny","смешной","śmieszna · śmieszne · -","To śmieszna historia."],
 ["dziwny","странный","dziwna · dziwne · -","To trochę dziwne."],["normalny","нормальный","normalna · normalne · -","To całkiem normalne."],
 ["wspaniały","прекрасный","wspaniała · wspaniałe · -","To wspaniała wiadomość."],["świetny","отличный","świetna · świetne · -","To świetny plan."],
 ["idealny","идеальный","idealna · idealne · -","To idealny moment."],["praktyczny","практичный","praktyczna · praktyczne · -","To praktyczne rozwiązanie."],
 ["wygodny","удобный","wygodna · wygodne · -","To wygodne krzesło."],["tradycyjny","традиционный","tradycyjna · tradycyjne · -","To tradycyjne danie."],
 ["popularny","популярный","popularna · popularne · -","To popularne miejsce."],["nowoczesny","современный","nowoczesna · nowoczesne · -","To nowoczesne miasto."],
 ["znany","известный","znana · znane · -","To znany problem."],["nieznany","незнакомый","nieznana · nieznane · -","To dla mnie nieznane słowo."],
 ["dostępny","доступный","dostępna · dostępne · -","Czy ten termin jest dostępny?"],["zadowolony","довольный","zadowolona · zadowolone · -","Jestem zadowolony z wyniku."],
 ["zaskoczony","удивлённый","zaskoczona · zaskoczone · -","Jestem trochę zaskoczony."],
 ["ostrożny","осторожный","ostrożna · ostrożne · -","Bądź ostrożny."],["uprzejmy","вежливый","uprzejma · uprzejme · -","Pan był bardzo uprzejmy."]
];

const VOCAB_ADVERBS = [
 ["bardzo","очень","-","Bardzo lubię Polskę."],["trochę","немного","-","Mówię trochę po polsku."],
 ["dużo","много","więcej · najwięcej","Mam dziś dużo pracy."],["mało","мало","mniej · najmniej","Mam mało czasu."],
 ["dobrze","хорошо","lepiej · najlepiej","Dzisiaj czuję się dobrze."],["źle","плохо","gorzej · najgorzej","Źle się czuję."],
 ["szybko","быстро","szybciej · najszybciej","Mówisz za szybko."],["wolno","медленно","wolniej · najwolniej","Proszę mówić wolniej."],
 ["łatwo","легко","łatwiej · najłatwiej","Nie jest łatwo."],["trudno","трудно","trudniej · najtrudniej","Trudno mi to powiedzieć."],
 ["ładnie","красиво","ładniej · najładniej","Mówisz bardzo ładnie."],["ciekawie","интересно","ciekawiej · najciekawiej","To brzmi ciekawie."],
 ["dokładnie","точно","dokładniej · najdokładniej","Dokładnie tak."],["normalnie","нормально","normalniej · najnormalniej","Dzisiaj pracuję normalnie."],
 ["naprawdę","действительно","-","Naprawdę tak myślę."],["chyba","наверное","-","Chyba masz rację."],
 ["może","может быть","-","Może pójdziemy na kawę?"],["oczywiście","конечно","-","Oczywiście, nie ma problemu."],
 ["pewnie","наверное; конечно","-","Pewnie, pomogę ci."],["właśnie","как раз","-","Właśnie o tym myślałem."],
 ["teraz","сейчас","-","Nie mogę teraz rozmawiać."],["dzisiaj","сегодня","-","Dzisiaj jestem w domu."],
 ["jutro","завтра","-","Zadzwonię jutro."],["wczoraj","вчера","-","Wczoraj było zimno."],
 ["rano","утром","-","Rano uczę się polskiego."],["wieczorem","вечером","-","Wieczorem odpoczywam."],
 ["potem","потом","-","Najpierw praca, potem odpoczynek."],["później","позже","-","Porozmawiamy później."],
 ["wcześniej","раньше","-","Przyszedłem trochę wcześniej."],["zawsze","всегда","-","Zawsze piję kawę rano."],
 ["często","часто","częściej · najczęściej","Często tu przychodzę."],["czasem","иногда","-","Czasem robię błędy."],
 ["nigdy","никогда","-","Nigdy nie jest za późno."],["już","уже","-","Już rozumiem."],
 ["jeszcze","ещё","-","Jeszcze nie wiem."],["znowu","снова","-","Znowu pada deszcz."],
 ["zaraz","сейчас, скоро","-","Zaraz wracam."],["od razu","сразу","-","Nie rozumiem od razu."],
 ["tutaj","здесь","-","Mieszkam tutaj."],["tam","там","-","Tam jest przystanek."],
 ["gdzieś","где-то, куда-то","-","Muszę gdzieś pójść."],["wszędzie","везде","-","Wszędzie są ludzie."],
 ["blisko","близко","bliżej · najbliżej","Mieszkam blisko centrum."],["daleko","далеко","dalej · najdalej","Czy to jest daleko?"],
 ["na pewno","точно, наверняка","-","Na pewno przyjdę."],
 ["razem","вместе","-","Zrobimy to razem."],["bez problemu","без проблем","-","Mogę to zrobić bez problemu."],
 ["szczególnie","особенно","-","Szczególnie lubię lato."],["głównie","главным образом","-","Uczę się głównie wieczorem."],
 ["na przykład","например","-","Na przykład możemy pójść do kina."],["w końcu","наконец","-","W końcu mam wolny dzień."],
 ["niestety","к сожалению","-","Niestety, nie mogę dziś przyjść."],["na szczęście","к счастью","-","Na szczęście wszystko jest w porządku."],
 ["dlatego","поэтому","-","Jestem zmęczony, dlatego zostaję w domu."],["jednak","однако","-","Chcę iść, jednak nie mam czasu."],
 ["także","также","-","Ja także tak myślę."],["tylko","только","-","Mam tylko jedno pytanie."],
 ["prawie","почти","-","Prawie wszystko rozumiem."],["zwłaszcza","особенно","-","Zwłaszcza rano jest spokojnie."],
 ["zupełnie","совершенно","-","Zupełnie tego nie rozumiem."],
 ["całkiem","вполне","-","Całkiem dobrze mówię po polsku."],["raczej","скорее","-","Raczej nie mam czasu."],
 ["przynajmniej","по крайней мере","-","Przynajmniej próbuję mówić."],["nawet","даже","-","Nawet nie wiedziałem."],
 ["wcale","совсем, вовсе","-","Wcale się nie martw."],
 ["szczerze","честно","szczerzej · najszczerzej","Szczerze mówiąc, nie wiem."],["moim zdaniem","по-моему","-","Moim zdaniem to dobry pomysł."],
 ["bezpośrednio","напрямую","-","Powiedz mi to bezpośrednio."],
 ["spokojnie","спокойно","spokojniej · najspokojniej","Spokojnie, mamy czas."],["ostrożnie","осторожно","ostrożniej · najostrożniej","Jedź ostrożnie."],
 ["głośno","громко","głośniej · najgłośniej","Mów trochę głośniej."],["cicho","тихо","ciszej · najciszej","Proszę mówić ciszej."],
 ["wcześnie","рано","wcześniej · najwcześniej","Wstaję wcześnie."],["późno","поздно","później · najpóźniej","Jest już późno."],
 ["niedawno","недавно","-","Niedawno przyjechałem do Polski."],["dawno","давно","dawniej · najdawniej","Dawno się nie widzieliśmy."],
 ["codziennie","каждый день","-","Codziennie uczę się piętnaście minut."],["regularnie","регулярно","regularniej · najregularniej","Ćwiczę regularnie."],
 ["natychmiast","немедленно","-","Nie musisz odpowiadać natychmiast."],["krótko","кратко","krócej · najkrócej","Powiem krótko."],
 ["jasno","ясно","jaśniej · najjaśniej","Powiedz to jaśniej."],["prosto","просто","prościej · najprościej","Mów prosto."],
 ["inaczej","иначе","-","Można powiedzieć to inaczej."],["podobnie","похоже, аналогично","-","Myślę podobnie."],
 ["nigdzie","нигде, никуда","-","Dzisiaj nigdzie nie idę."],
 ["w domu","дома","-","Dzisiaj pracuję w domu."],["na zewnątrz","снаружи","-","Na zewnątrz jest zimno."],
 ["po polsku","по-польски","-","Spróbuję powiedzieć to po polsku."],["po prostu","просто","-","Po prostu nie wiem."],
 ["coraz","всё более","-","Mówię coraz lepiej."],["najpierw","сначала","-","Najpierw chcę posłuchać."],
 ["wtedy","тогда","-","Wtedy wszystko zrozumiałem."],
 ["ostatnio","в последнее время","-","Ostatnio dużo pracuję."],["zazwyczaj","обычно","-","Zazwyczaj jem w domu."],
 ["prawdopodobnie","вероятно","-","Prawdopodobnie przyjdę później."],
 ["również","тоже","-","Ja również chcę iść."],["nadal","всё ещё","-","Nadal uczę się polskiego."],
 ["wystarczająco","достаточно","-","Mówię wystarczająco dobrze."],
 ["najbardziej","больше всего","-","Najbardziej lubię rozmowy."],["mniej więcej","примерно","-","Rozumiem mniej więcej."]
];

const MOS = [
 ["t → ci","student → studenci"],["d → dzi","sąsiad → sąsiedzi"],["ch → si","Czech → Czesi"],
 ["st → ści","artysta → artyści"],["k → cy","Polak → Polacy"],
 ["g → dzy","kolega → koledzy"],["r → rzy","aktor → aktorzy"],["ec → cy","chłopiec → chłopcy"],
 ["ca → cy","kierowca → kierowcy"],["anin → anie","Amerykanin → Amerykanie"],["-owie","pan → panowie, syn → synowie"]
];
const IRR = [
 ["człowiek","ludzie","ludzi"],["rok","lata","lat"],["brat","bracia","braci"],["ksiądz","księża","księży"],
 ["dziecko","dzieci","dzieci"],["oko","oczy","oczu"],["ucho","uszy","uszu"],["ręka","ręce","rąk"],
 ["przyjaciel","przyjaciele","przyjaciół"],["tydzień","tygodnie","tygodni"],["pieniądz","pieniądze","pieniędzy"]
];

const PLX = {
 mian:`
   <div class="tip"><b>Тест на род.</b> Подставь указательное: <span class="pl">ci</span> - мужско-личный, <span class="pl">te</span> - всё остальное. <span class="pl">Ci studenci</span>, но <span class="pl">te psy</span>, <span class="pl">te dzieci</span>, <span class="pl">te kobiety</span>. Если в перечислении есть мужско-личное название, согласование мужско-личное (<span class="pl">matka i syn wrócili</span>). В <span class="pl">matka i dziecko wróciły</span> немужско-личная форма допустима, даже если ребёнок - мальчик. При одном названии группы род задаёт существительное: te osoby.</div>
   <h3>Мужско-личный: чередования</h3>
   <p class="lead">Самое сложное место всей системы. Окончание -i / -y / -e / -owie часто сопровождается чередованием, хотя основа может сохраняться: pan → panowie.</p>
   <div class="scroll"><table><tr><th>чередование</th><th>пример</th></tr>
     ${MOS.filter(m => m[1] !== "-").map(m => `<tr><td class="c">${m[0]}</td><td class="w">${m[1]}</td></tr>`).join("")}</table></div>
   <p class="lead" style="margin-top:10px"><span class="pl">-owie</span> встречается у части названий родства, титулов и национальностей: <span class="pl">panowie, synowie, ojcowie, mężowie, królowie, profesorowie</span>.</p>
   <h3>Всё остальное</h3><p>В таблице частые модели. Есть особые формы: ręce, myszy, cuda, dzieci.</p>
   <div class="scroll"><table>
     <tr><th>основа на</th><th>окончание</th><th>примеры</th></tr>
     <tr><td>твёрдую</td><td class="c">-y</td><td class="w">koty, psy, kawy, płyty</td></tr>
     <tr><td>k, g</td><td class="c">-i</td><td class="w">ogórki, ptaki, książki, nogi</td></tr>
     <tr><td>многие мягкие основы, c, l, j, ш-звуки; у женских на -ść бывает -i (wiadomości)</td><td class="c">-e</td><td class="w">pokoje, ulice, restauracje, owoce</td></tr>
     <tr><td>средний род</td><td class="c">-a</td><td class="w">okna, piwa, mieszkania, kina</td></tr>
   </table></div>
   <h3>Нерегулярные</h3>
   <div class="scroll"><table><tr><th>ед. ч.</th><th>мн. ч.</th><th>родительный мн.</th></tr>
     ${IRR.map(r => `<tr><td class="w">${r[0]}</td><td class="g">${r[1]}</td><td class="g">${r[2]}</td></tr>`).join("")}</table></div>
   <h3>Особые случаи множественного</h3>
   <ol class="pit">
     <li><b>Пары и парные части тела ведут себя отдельно.</b> <span class="pl">oko → oczy</span> (глаза), но <span class="pl">oka</span> - ячейки сети или пятна жира на бульоне. <span class="pl">Ucho → uszy</span> (уши), но <span class="pl">ucha</span> - ручки у кастрюли.</li>
     <li><b>Есть слова только во множественном:</b> <span class="pl">drzwi, spodnie, okulary, nożyczki, urodziny, pieniądze, wakacje</span>. Здесь <span class='pl'>pieniądze</span> означает «деньги» и употребляется только во множественном. Отдельное слово <span class='pl'>pieniądz</span> встречается, например, в сочетаниях <span class='pl'>polski pieniądz</span> («польская валюта») и <span class='pl'>pieniądz publiczny</span> («бюджетные средства»). Глагол при них - множественный: <span class="pl">drzwi są otwarte</span>.</li>
     <li><b>Прошедшее время тоже делится на ONI / ONE:</b> <span class="pl">byli</span> (мужско-личное, например Anna i Jan) ↔ <span class="pl">były</span> (немужско-личное). Ошибка здесь слышна сразу.</li>
     <li><b>Следи за rz, sz, cz.</b> У ряда мужских слов на эти твёрдые согласные встречается -e: <span class="pl">talerz → talerze</span> (не talerzy), <span class="pl">klucz → klucze</span>. Рука тянется поставить -y «по-твёрдому» - это ловушка.</li>
   </ol>`,
 dop:`
   <h3>Родительный множественного: разбор</h3><p>Это частые модели. Одной последней буквы недостаточно: встречаются также braci, chłopców, meczów, uczniów, nocy, narzędzi, szyj, dyń.</p>
   <div class="scroll"><table>
     <tr><th>род</th><th>окончание</th><th>примеры</th></tr>
     <tr><td>мужской, твёрдая</td><td class="c">-ów</td><td class="w">biletów, domów, sklepów</td></tr>
     <tr><td>мужской, ż rz sz cz c dz</td><td class="c">-y</td><td class="w">lekarzy, talerzy, pieniędzy</td></tr>
     <tr><td>мужской, мягкая</td><td class="c">-i</td><td class="w">nauczycieli, koni, gości, dni</td></tr>
     <tr><td>женский и средний</td><td class="c">-∅</td><td class="w">kobiet, książek, okien, piw</td></tr>
     <tr><td>часть женских на -ja, -ia, -ść; ср. также szyja → szyj, dynia → dyń</td><td class="c">-i</td><td class="w">restauracji (restauracj- + -i), lekcji (lekcj- + -i), miłości</td></tr>
     <tr><td>средний на -um</td><td class="c">-ów</td><td class="w">muzeów, centrów</td></tr>
   </table></div>
   <div class="tip"><b>Беглая гласная.</b> Там, где окончания нет, в основу часто влезает <span class="pl">e</span>: <span class="pl">książka → książek</span>, <span class="pl">okno → okien</span>, <span class="pl">matka → matek</span>, <span class="pl">ciastko → ciastek</span>. Без неё слово заканчивалось бы двумя согласными подряд.</div>`,
 bier:`<div class="tip"><b>Во множественном отдельной формы нет.</b> Мужско-личные берут Dopełniacz: <span class="pl">widzę studentów, znam tych panów</span>. Все остальные - Mianownik: <span class="pl">widzę koty, książki, okna</span>. Тот же принцип, что в единственном числе, только граница проходит не по одушевлённости, а по мужско-личности.</div>`,
 cel:`<div class="tip"><b>-om для всех родов в обычном именном склонении:</b> <span class="pl">studentom, kobietom, dzieciom, kotom</span>. Несклоняемые слова сохраняют форму, например menu.</div>`,
 narz:`<div class="tip"><b>-ami для всех родов:</b> <span class="pl">studentami, kobietami, oknami</span>. Короткое <span class="pl">-mi</span> встречается у нескольких групп слов, например: <span class="pl">ludźmi, dziećmi, pieniędzmi, braćmi, gośćmi, końmi, przyjaciółmi</span>.</div>`,
 miej:`<div class="tip"><b>Во множественном обычно -ach:</b> <span class="pl">o studentach, w książkach, w oknach, o dzieciach</span>. Важные традиционные исключения: <span class="pl">w Niemczech, we Włoszech, na Węgrzech</span>.</div>`,
 "woł":`<div class="tip"><b>Во множественном Wołacz = Mianownik.</b> Отдельной формы нет: <span class="pl">Panowie! · Drodzy państwo! · Kochani!</span></div>`
};

const ADJ_PRACTICE = [
{
  id:"agree", title:"Согласование всей группы",
  lead:"Род, число и падеж выбираются по существительному. В мужско-личном множественном следи ещё и за чередованием основы.",
  tasks:[
    {id:"adjagr-1", prompt:"Widzę ___ kobietę. (miły)", answers:["miłą"], explanation:"Женский винительный: miłą kobietę."},
    {id:"adjagr-2", prompt:"Rozmawiam z ___ lekarzem. (dobry)", answers:["dobrym"], explanation:"Z + творительный: z dobrym lekarzem."},
    {id:"adjagr-3", prompt:"Nie ma ___ samochodu. (nowy)", answers:["nowego"], explanation:"Родительный мужского и среднего рода: nowego samochodu."},
    {id:"adjagr-4", prompt:"Pomagam ___ sąsiadce. (starszy)", answers:["starszej"], explanation:"Дательный женского рода имеет окончание -ej: starszej sąsiadce."},
    {id:"adjagr-5", prompt:"To są ___ studenci. (wysoki)", options:["wysokie","wysocy","wysokich"], answers:["wysocy"], explanation:"Мужско-личный именительный: wysocy studenci, k → c."},
    {id:"adjagr-6", prompt:"___ dzieci bawią się w parku. (mały)", options:["Mali","Małe","Małych"], answers:["Małe"], explanation:"Dzieci относятся к немужско-личному множественному: małe dzieci."},
    {id:"adjagr-7", prompt:"Spotykam się z ___ przyjaciółmi. (polski)", answers:["polskimi"], explanation:"Творительный множественного для всех родов: polskimi przyjaciółmi."},
    {id:"adjagr-text", prompt:"Новое жильё", passage:[
      "W ",{key:"a",answers:["nowym"],hint:"nowy · mieszkanie",label:"форма nowy при mieszkanie"}," mieszkaniu są ",
      {key:"b",options:["biały","białe","białych"],answers:["białe"],label:"форма biały при ściany"}," ściany i duży salon z ",
      {key:"c",answers:["małym"],hint:"mały · balkon",label:"форма mały при balkon"}," balkonem."
    ], explanation:"W nowym mieszkaniu, białe ściany, z małym balkonem - три разных согласования."}
  ]
},
{
  id:"compare", title:"Степени сравнения без кальки",
  lead:"Регулярные суффиксы, чередования, исключения и аналитические формы bardziej / najbardziej.",
  tasks:[
    {id:"adjcmp-1", prompt:"nowy → ___ → najnowszy", answers:["nowszy"], explanation:"Одна согласная в конце основы: nowy → nowszy."},
    {id:"adjcmp-2", prompt:"ładny → ___ → najładniejszy", answers:["ładniejszy"], explanation:"Скопление согласных: суффикс -ejszy, ładniejszy."},
    {id:"adjcmp-3", prompt:"wysoki → ___ → najwyższy", answers:["wyższy"], explanation:"В сравнительной степени -ok- выпадает: wyższy."},
    {id:"adjcmp-4", prompt:"dobry → ___ → najlepszy", options:["dobrzejszy","lepszy","bardziej dobry"], answers:["lepszy"], explanation:"Dobry имеет нерегулярную форму lepszy."},
    {id:"adjcmp-5", prompt:"zły → gorszy → ___", answers:["najgorszy"], explanation:"Превосходная степень - naj- + gorszy: najgorszy."},
    {id:"adjcmp-6", prompt:"Этот доклад интереснее: Ten referat jest ___. (interesujący)", options:["interesująciejszy","bardziej interesujący","więcej interesujący"], answers:["bardziej interesujący"], explanation:"Причастное прилагательное на -ący здесь сравнивается аналитически: bardziej interesujący."},
    {id:"adjcmp-7", prompt:"Какое прилагательное обычно не образует степеней сравнения?", options:["ciepły","drewniany","trudny"], answers:["drewniany"], explanation:"Материал - относительный признак; drewniany обычно не сравнивается."},
    {id:"adjcmp-text", prompt:"Выбор гостиницы", passage:[
      "Ten hotel jest ",{key:"a",answers:["tańszy"],hint:"tani",label:"сравнительная степень tani"}," od tamtego, ale tamten jest ",
      {key:"b",options:["komfortowszy","bardziej komfortowy","więcej komfortowy"],answers:["bardziej komfortowy"],label:"сравнительная степень komfortowy"},". Najbliżej centrum leży jednak ",
      {key:"c",answers:["najdroższy"],hint:"drogi",label:"превосходная степень drogi"}," hotel."
    ], explanation:"Tańszy и najdroższy синтетические; в современном нейтральном польском обычно выбирают bardziej komfortowy, а не komfortowszy."}
  ]
},
{
  id:"compare-od", title:"Кто кого: od + Dopełniacz",
  lead:"Формат экзамена: в скобках прилагательное и тот, с кем сравнивают. В заданиях со словами в скобках впишите сравнительную степень и вторую часть сравнения: od с родительным либо niż. Если сравнительная форма уже дана, выберите только связующее слово.",
  tasks:[
    {id:"adjod-ola", prompt:"Kasia ma 170 cm, a Ola 165 cm. Kasia jest ___. (wysoka, Ola)", answers:["wyższa od Oli","wyższa niż Ola"], explanation:"Wysoka → wyższa, род от Kasia; Ola → od Oli, как Basia → od Basi."},
    {id:"adjod-ja", prompt:"Mam 25 lat, a mój brat 20. Brat jest ___. (młody, ja)", answers:["młodszy ode mnie","młodszy niż ja"], explanation:"Перед mnie предлог od получает e: ode mnie. С niż местоимение остаётся в именительном: niż ja."},
    {id:"adjod-ksiazka", prompt:"Ten film jest ___. (nudny, książka; сравнительная форма одним словом)", answers:["nudniejszy od książki","nudniejszy niż książka"], explanation:"Nudny → nudniejszy: основа на стечение согласных, суффикс -iejszy. Książka → od książki."},
    {id:"adjod-chlopcy", prompt:"Nasze córki są ___. (grzeczny, chłopcy; сравнительная форма одним словом)", answers:["grzeczniejsze od chłopców","grzeczniejsze niż chłopcy"], explanation:"Córki - немужско-личное мн. ч., поэтому -e: grzeczniejsze. Chłopcy → od chłopców."},
    {id:"adjod-koledzy", prompt:"Nowi studenci są ___. (pracowity, koledzy; сравнительная форма одним словом)", answers:["pracowitsi od kolegów","pracowitsi niż koledzy"], explanation:"Studenci - мужско-личное мн. ч.: pracowitszy → pracowitsi, как szczęśliwszy → szczęśliwsi. Koledzy → od kolegów."},
    {id:"adjod-wyklad", prompt:"Ten wykład był ___. (interesujący, poprzedni)", answers:["bardziej interesujący od poprzedniego","bardziej interesujący niż poprzedni","bardziej interesujący od poprzedniego wykładu","bardziej interesujący niż poprzedni wykład"], explanation:"Interesujący образован от глагола и формы на -szy не имеет: bardziej interesujący. Poprzedni → od poprzedniego."},
    {id:"adjod-herbata", prompt:"Kawa w tej kawiarni jest ___. (dobry, herbata)", answers:["lepsza od herbaty","lepsza niż herbata"], explanation:"Dobry → lepszy, нерегулярная форма; род от kawa: lepsza. Herbata → od herbaty."},
    {id:"adjod-siostry", prompt:"Moje siostry są ___. (stary, ja)", answers:["starsze ode mnie","starsze niż ja"], explanation:"Siostry - немужско-личное мн. ч.: starsze. Ja → ode mnie."},
    {id:"adjod-mieszkanie", prompt:"Mieszkanie w centrum jest ___. (drogi, dom na wsi)", answers:["droższe od domu na wsi","droższe niż dom na wsi"], explanation:"Drogi → droższy с чередованием g → ż; род от mieszkanie: droższe. Dom → od domu, na wsi не меняется."},
    {id:"adjod-wczoraj", prompt:"Dzisiaj jest cieplej ___ wczoraj.", options:["od","niż","ode"], answers:["niż"], explanation:"При сравнении od вводит именную группу в родительном, включая числительное: większa od dwóch. Перед наречием и придаточным - только niż: niż wczoraj, niż myślałem."}
  ]
},
{
  id:"usage", title:"Форма меняет смысл конструкции",
  lead:"После być, в сравнительных оборотах и в порядке слов прилагательное ведёт себя не так, как подсказывает русский.",
  tasks:[
    {id:"adjuse-1", prompt:"Я устал - Jestem ___. (говорит мужчина)", options:["zmęczony","zmęczonym","zmęczonego"], answers:["zmęczony"], explanation:"Прилагательное zmęczony согласуется с подлежащим ja и стоит в именительном."},
    {id:"adjuse-2", prompt:"Я хороший врач - Jestem ___. (dobry lekarz)", answers:["dobrym lekarzem"], explanation:"С существительным вся группа ставится в творительный: dobrym lekarzem."},
    {id:"adjuse-3", prompt:"Чёрный кофе (сначала прилагательное): ___", answers:["czarna kawa"], explanation:"Обычный порядок при описании качества: czarna kawa."},
    {id:"adjuse-4", prompt:"Растворимый кофе (название разновидности, сначала существительное): ___", answers:["kawa rozpuszczalna"], explanation:"В названии разновидности естествен порядок kawa rozpuszczalna. В речи встречается и rozpuszczalna kawa."},
    {id:"adjuse-5", prompt:"Piotr jest wyższy ___ mnie.", options:["niż","ode","jak"], answers:["ode"], explanation:"Нейтральное устойчивое сочетание - ode mnie. С niż нужна другая конструкция: Piotr jest wyższy niż ja."},
    {id:"adjuse-6", prompt:"У нас одинаковые модели телефонов: Mamy ___ telefony. (форма taki sam)", options:["te same","takie same","tych samych"], answers:["takie same"], explanation:"Нужна форма taki sam для telefony: takie same. Te same тоже может относиться к одинаковым моделям, но это форма ten sam."},
    {id:"adjuse-7", prompt:"Исправьте ошибку: Ten telefon jest bardziej lepszy. → Ten telefon jest ___.", answers:["lepszy"], explanation:"Смешивать аналитическую и синтетическую степень нельзя: только lepszy."},
    {id:"adjuse-8", prompt:"Вместе вы сильны (обращение к маме и папе): Razem jesteście ___.", options:["silni","silnymi","silne"], answers:["silni"], explanation:"Silni согласуется с подразумеваемым wy и стоит в именительном. В смешанной группе нужна мужско-личная форма."},
    {id:"adjuse-9", prompt:"Dziecko płacze, bo jest ___.", options:["głodne","głodnym","głodny"], answers:["głodne"], explanation:"В Dziecko jest głodne прилагательное согласуется с подлежащим dziecko: средний род, единственное число, именительный падеж."},
    {id:"adjuse-10", prompt:"Dziewczyny wróciły z gór i były bardzo ___. (zmęczony)", answers:["zmęczone"], explanation:"Немужско-личное множественное в именительном: zmęczone, не zmęczonymi."},
    {id:"adjuse-11", prompt:"Ewa jest ___. (zdolna studentka)", answers:["zdolną studentką"], explanation:"Появилось существительное - вся группа уходит в творительный: zdolną studentką. Без него было бы Ewa jest zdolna."},
    {id:"adjuse-text", prompt:"Разговор в магазине (во втором пропуске употребите taki sam)", passage:[
      "Ta kurtka jest za ",{key:"a",answers:["droga"],hint:"drogi · kurtka",label:"форма drogi при kurtka"},". Czy ma pani ",
      {key:"b",options:["taki sam","taką samą","tę samą"],answers:["taką samą"],label:"форма taki sam при kurtka"},", ale w ",
      {key:"c",answers:["większym"],hint:"duży · сравнительная, rozmiar",label:"форма сравнительной степени duży"}," rozmiarze?"
    ], explanation:"Za droga согласуется с kurtka; taką samą - винительный; większym - предложный от większy."}
  ]
}
];

const ADJ_TEST = {
  title:"Итоговый тест: прилагательные",
  lead:"Восемнадцать заданий на согласование, степени сравнения, порядок слов и сравнительные конструкции.",
  tasks:[
    {id:"adjtest-1", prompt:"Kupuję ___ książkę. (ciekawy)", answers:["ciekawą"], explanation:"Женский винительный: ciekawą książkę."},
    {id:"adjtest-2", prompt:"Rozmawiamy o ___ problemie. (ważny)", answers:["ważnym"], explanation:"O + предложный мужского рода: ważnym problemie."},
    {id:"adjtest-3", prompt:"Nie znam ___ człowieka. (ten)", answers:["tego"], explanation:"Родительный мужского рода: tego człowieka."},
    {id:"adjtest-4", prompt:"To są ___ lekarze. (dobry)", options:["dobre","dobrzy","dobrych"], answers:["dobrzy"], explanation:"Мужско-личный именительный: dobrzy lekarze."},
    {id:"adjtest-5", prompt:"___ psy biegają po parku. (duży)", options:["Duzi","Duże","Dużych"], answers:["Duże"], explanation:"Животные во множественном относятся к немужско-личной группе: duże psy."},
    {id:"adjtest-6", prompt:"Idę z ___ koleżankami. (nowy)", answers:["nowymi"], explanation:"Творительный множественного: nowymi koleżankami."},
    {id:"adjtest-7", prompt:"młody → ___ → najmłodszy", answers:["młodszy"], explanation:"Регулярная сравнительная степень: młodszy."},
    {id:"adjtest-8", prompt:"niski → ___ → najniższy", answers:["niższy"], explanation:"-isk- сокращается и меняется: niski → niższy."},
    {id:"adjtest-9", prompt:"mały → mniejszy → ___", answers:["najmniejszy"], explanation:"Превосходная: najmniejszy."},
    {id:"adjtest-10", prompt:"Это объяснение понятнее: To wyjaśnienie jest ___. (zrozumiały)", options:["zrozumialsze","bardziej zrozumiałe","więcej zrozumiałe"], answers:["zrozumialsze","bardziej zrozumiałe"], explanation:"Оба варианта корректны: zrozumialsze - синтетическая сравнительная форма, bardziej zrozumiałe - аналитическая."},
    {id:"adjtest-11", prompt:"Jestem ___. (gotowy, говорит женщина)", answers:["gotowa"], explanation:"После jestem прилагательное gotowa согласуется с подлежащим ja и стоит в именительном."},
    {id:"adjtest-12", prompt:"Anna jest ___. (dobra nauczycielka)", answers:["dobrą nauczycielką"], explanation:"В Anna jest dobrą nauczycielką именная группа в творительном называет профессию Анны."},
    {id:"adjtest-13", prompt:"Польский язык (język + прилагательное): ___", answers:["język polski"], explanation:"Названия языков обычно строятся как język + прилагательное: język polski."},
    {id:"adjtest-14", prompt:"Тёплый вечер: ___", answers:["ciepły wieczór"], explanation:"Обычное качество ставится перед существительным."},
    {id:"adjtest-15", prompt:"Maria jest młodsza ___ Anna.", options:["od","niż","jak"], answers:["niż"], explanation:"Niż вводит полную параллельную конструкцию: młodsza niż Anna."},
    {id:"adjtest-16", prompt:"Im wcześniej, tym ___.", options:["dobrze","lepiej","najlepiej"], answers:["lepiej"], explanation:"Im…, tym… требует сравнительной степени в обеих частях."},
    {id:"adjtest-17", prompt:"Robi się coraz ___. (zimno)", answers:["zimniej"], explanation:"Здесь coraz усиливает сравнительную степень zimniej: становится всё холоднее."},
    {id:"adjtest-18", prompt:"Исправьте: To jest bardziej tańsze. → To jest ___.", answers:["tańsze"], explanation:"Нельзя соединять bardziej с синтетической формой tańsze."}
  ]
};

const ADJ = [
 ["Mianownik","dobry","dobra","dobre","dobrzy","dobre"],
 ["Dopełniacz","dobrego","dobrej","dobrego","dobrych","dobrych"],
 ["Celownik","dobremu","dobrej","dobremu","dobrym","dobrym"],
 ["Biernik","dobry / dobrego","dobrą","dobre","dobrych","dobre"],
 ["Narzędnik","dobrym","dobrą","dobrym","dobrymi","dobrymi"],
 ["Miejscownik","dobrym","dobrej","dobrym","dobrych","dobrych"],
 ["Wołacz","dobry","dobra","dobre","dobrzy","dobre"]
];

const STOPN = [
 ["-szy","на конце основы одна согласная","nowy → nowszy · stary → starszy · młody → młodszy · gruby → grubszy · głupi → głupszy · ciekawy → ciekawszy"],
 ["-ejszy","на конце основы скопление согласных","ładny → ładniejszy · trudny → trudniejszy · zimny → zimniejszy · łatwy → łatwiejszy · piękny → piękniejszy · mądry → mądrzejszy"],
 ["выпадает -k- · -ek- · -ok-","у части прилагательных на -ki, -eki, -oki","wysoki → wyższy · niski → niższy · bliski → bliższy · daleki → dalszy · szeroki → szerszy · krótki → krótszy · ciężki → cięższy · głęboki → głębszy"]
];
const STOPN_ALT = [
 ["n → ń","tani → tańszy"],
 ["ł → l","miły → milszy · biały → bielszy · wesoły → weselszy · ciepły → cieplejszy"],
 ["g → ż","drogi → droższy · długi → dłuższy · ubogi → uboższy"],
 ["ą → ę","wąski → węższy"],
 ["r → rz","mądry → mądrzejszy · ostry → ostrzejszy"]
];
const STOPN_IRR = [
 ["dobry","lepszy","najlepszy"],
 ["zły","gorszy","najgorszy"],
 ["duży / wielki","większy","największy"],
 ["mały","mniejszy","najmniejszy"],
 ["lekki","lżejszy","najlżejszy"],
 ["gorący","gorętszy","najgorętszy"]
];
const POROWN_STEPS = [
 ["1","прилагательное в сравнительную степень","wysoki → wyższy · młody → młodszy · męczący → bardziej męczący"],
 ["2","род и число - по подлежащему, а не по второму слову","Ania → wyższa · Bartek → młodszy · dziewczynki → męczące · Feliks i Felicja → szczęśliwsi"],
 ["3","второе слово - od + Dopełniacz","Basia → od Basi · siostry → od sióstr · koledzy → od kolegów · ja → ode mnie"]
];
const POROWN_OD = [
 ["Ania","Basia","wyższa od Basi","wyższa niż Basia"],
 ["Bartek","siostry","młodszy od sióstr","młodszy niż siostry"],
 ["dziewczynki","brat","bardziej męczące od brata","bardziej męczące niż brat"],
 ["Bartek","koledzy","spokojniejszy od kolegów","spokojniejszy niż koledzy"],
 ["dzieci","rówieśnicy","zdrowsze od rówieśników","zdrowsze niż rówieśnicy"],
 ["Piotr","ja","wyższy ode mnie","wyższy niż ja"]
];
const POROWN = [
 ["niż + падеж по роли","чем - падеж от того, чем было бы слово в полной фразе","Jest wyższy niż ja [jestem]. · Lubię Annę bardziej niż Marię [lubię]."],
 ["od + Dopełniacz","чем - то же значение","Jest wyższy ode mnie."],
 ["tak … jak","такой же … как","Jest tak wysoki jak ja."],
 ["nie tak … jak","не такой … как","Nie jest tak drogi jak tamten."],
 ["taki sam jak","такой же, как","Mam taki sam telefon jak ty."],
 ["ten sam","тот же самый","Mieszkamy w tym samym domu."],
 ["o wiele · dużo · znacznie","намного","o wiele lepszy · dużo taniej"],
 ["trochę · nieco","немного","trochę większy · nieco później"],
 ["coraz + сравнительная","всё … и …","Jest coraz zimniej. · Coraz więcej ludzi."],
 ["im …, tym …","чем …, тем …","Im szybciej, tym lepiej."],
 ["jak + превосходная степень","как можно …","jak najszybciej · jak najlepiej"],
 ["za · zbyt","слишком","Za drogo. · Zbyt trudne."],
 ["dość · wystarczająco","достаточно","dość ciepło · wystarczająco duży"],
 ["ze wszystkich · w …","самый из / в","najlepszy ze wszystkich · najstarszy w rodzinie"]
];

const ADV_O = ["szybki→szybko","wolny→wolno","ciepły→ciepło","zimny→zimno","łatwy→łatwo","trudny→trudno","głośny→głośno","cichy→cicho","prosty→prosto","tani→tanio","brzydki→brzydko"];
const ADV_E = ["ładny→ładnie","dokładny→dokładnie","szczęśliwy→szczęśliwie","ciekawy→ciekawie","miły→miło / mile","piękny→pięknie","straszny→strasznie","wygodny→wygodnie","spokojny→spokojnie","grzeczny→grzecznie"];
const ADV_IRR = [
 ["dobrze","lepiej","najlepiej"],
 ["źle","gorzej","najgorzej"],
 ["dużo","więcej","najwięcej"],
 ["mało","mniej","najmniej"]
];
const ADV_REG = [
 ["szybko","szybciej","najszybciej","-ko → -ciej"],
 ["ładnie","ładniej","najładniej",""],
 ["ciepło","cieplej","najcieplej","-ło → -lej"],
 ["tanio","taniej","najtaniej",""],
 ["często","częściej","najczęściej","-sto → -ściej"],
 ["drogo","drożej","najdrożej","g → ż"],
 ["blisko","bliżej","najbliżej","особая основа"],
 ["daleko","dalej","najdalej","особая основа"],
 ["wysoko","wyżej","najwyżej","особая основа"],
 ["nisko","niżej","najniżej","особая основа"]
];
const ADV_LIST = [
 ["место","gdzie?","tu, tutaj, tam, wszędzie, gdzieś, nigdzie, blisko, daleko, wysoko, nisko"],
 ["время","kiedy?","teraz, wtedy, wcześnie, późno, jutro, wczoraj, potem"],
 ["частотность","jak często?","zawsze, nigdy, czasem, często, rzadko, codziennie"],
 ["образ действия","jak?","dobrze, źle, szybko, wolno, głośno, cicho, ładnie, mocno, słabo, razem"],
 ["степень и мера","jak bardzo? ile?","bardzo, trochę, dużo, mało, zupełnie, całkiem, prawie, wyjątkowo"]
];

const PRON = [
 ["ja","mnie","mi / mnie","mnie","mną","mnie"],
 ["ty","ciebie / cię","ci / tobie","ciebie / cię","tobą","tobie"],
 ["on","jego / go / niego","mu / jemu / niemu","jego / go / niego","nim","nim"],
 ["ono","jego / go / niego","mu / jemu / niemu","je / nie","nim","nim"],
 ["ona","jej / niej","jej / niej","ją / nią","nią","niej"],
 ["my","nas","nam","nas","nami","nas"],
 ["wy","was","wam","was","wami","was"],
 ["oni","ich / nich","im / nim","ich / nich","nimi","nich"],
 ["one","ich / nich","im / nim","je / nie","nimi","nich"]
];
const PRON_PAIRS = [
 ["ja · Celownik","mi","mnie","mnie"],
 ["ty · Celownik","ci","tobie","tobie"],
 ["ty · Dopełniacz, Biernik","cię","ciebie","ciebie"],
 ["on, ono · Celownik","mu","jemu","niemu"],
 ["on, ono · Dopełniacz","go","jego","niego"],
 ["on · Biernik","go","jego","niego"]
];

const SIEBIE = [
 ["Mianownik","-","формы нет: возвратное не бывает подлежащим"],
 ["Dopełniacz","siebie / się","Nie widzę się w tej roli. · Boję się siebie."],
 ["Celownik","sobie","Kup sobie kawę."],
 ["Biernik","siebie / się","Widzę siebie w lustrze. · Myję się."],
 ["Narzędnik","sobą","Weź parasol ze sobą."],
 ["Miejscownik","(o) sobie","Opowiedz o sobie."]
];
const SIEBIE_PHR = [
 ["u siebie","у себя, дома","Jestem u siebie."],
 ["do siebie","к себе","Wracam do siebie."],
 ["po sobie","за собой","Posprzątaj po sobie."],
 ["przy sobie","при себе","Nie mam przy sobie dokumentów."],
 ["ze sobą","с собой","Weź to ze sobą."],
 ["dla siebie","для себя","Kupiłem to dla siebie."],
 ["między sobą","между собой","Rozmawiają między sobą."],
 ["sam ze sobą","сам с собой","Mówi sam ze sobą."],
 ["być sobą","быть собой","Po prostu bądź sobą."],
 ["siebie nawzajem / sobie nawzajem","друг друга / друг другу","Szanują siebie nawzajem. · Pomagają sobie nawzajem."]
];
const SOBIE_V = [
 ["radzić sobie","справляться","Jak sobie radzisz? · Radzę sobie."],
 ["wyobrazić sobie","представить","Wyobraź sobie!"],
 ["przypomnieć sobie","вспомнить","Nie mogę sobie przypomnieć."],
 ["zdawać sobie sprawę","отдавать себе отчёт","Zdaję sobie sprawę, że to trudne."],
 ["życzyć sobie","желать","Czego pan sobie życzy?"],
 ["pozwolić sobie","позволить себе","Nie mogę sobie na to pozwolić."],
 ["robić sobie","делать себе","Robię sobie kawę."],
 ["iść sobie","идти себе; в приказе - уйти","Idź sobie!"]
];
const MOJ = [
 ["Mianownik","mój","moja","moje","moi","moje"],
 ["Dopełniacz","mojego","mojej","mojego","moich","moich"],
 ["Celownik","mojemu","mojej","mojemu","moim","moim"],
 ["Biernik","mój / mojego","moją","moje","moich","moje"],
 ["Narzędnik","moim","moją","moim","moimi","moimi"],
 ["Miejscownik","moim","mojej","moim","moich","moich"]
];

const NASZ = [
 ["Mianownik","nasz","nasza","nasze","nasi","nasze"],
 ["Dopełniacz","naszego","naszej","naszego","naszych","naszych"],
 ["Celownik","naszemu","naszej","naszemu","naszym","naszym"],
 ["Biernik","nasz / naszego","naszą","nasze","naszych","nasze"],
 ["Narzędnik","naszym","naszą","naszym","naszymi","naszymi"],
 ["Miejscownik","naszym","naszej","naszym","naszych","naszych"]
];

const SWOJ_NO = [
 ["в самом подлежащем","Nasza drużyna wygrała. · Ich wyniki były lepsze.","Когда речь о том, кому принадлежит само подлежащее, нужен обычный притяжательный: <span class='bad'>Swoja drużyna wygrała</span>."],
 ["обладатель - не подлежащее","Odwiedziłem Marka i zostawiłem parasol w jego samochodzie.","Машина Марка, а подлежащее - я. Swój значило бы «в своём, моём»."],
 ["обладатель - подлежащее другого предложения","Marek mówi, że Anna wzięła jego książkę.","Swoją здесь было бы «свою, Анны»: swój смотрит на подлежащее своего предложения."]
];

const SWOJ_YES = [
 ["każdy, nikt, ktoś","Każdy ma swoje zdanie. · Nikt nie lubi swoich błędów."],
 ["инфинитив и безличные обороты","Trzeba dbać o swoje zdrowie. · Warto znać swoje prawa."],
 ["повелительное наклонение","Weź swoje rzeczy!"],
 ["все лица, не только третье","Wziąłem swój telefon. · Macie swoje klucze?"]
];

const SAM = [
 ["Mianownik","sam","sama","samo","sami","same"],
 ["Dopełniacz","samego","samej","samego","samych","samych"],
 ["Celownik","samemu","samej","samemu","samym","samym"],
 ["Biernik","sam / samego","samą","samo","samych","same"],
 ["Narzędnik","samym","samą","samym","samymi","samymi"],
 ["Miejscownik","samym","samej","samym","samych","samych"]
];

const SIE_FUNC = [
 ["возвратность","myję się · ubieram się · czeszę się","действие на самого себя; можно подставить siebie: myję siebie"],
 ["взаимность","spotykamy się · znamy się · kochają się","друг друга; можно добавить nawzajem: znamy się nawzajem"],
 ["часть словарной модели глагола","boję się · śmieję się · starać się · podoba mi się","się входит в запоминаемую конструкцию и не обозначает отдельное дополнение «себя»"],
 ["безличность","mówi się · tu się nie pali · jak to się robi","подлежащего нет вообще - вкладка «Безличные»"],
 ["изменение состояния / средняя конструкция","drzwi się otworzyły · książka dobrze się czyta","предмет меняет состояние или конструкция описывает, как протекает действие"]
];
const TAMTEN = [
 ["муж.","ten","tamten","taki"],
 ["жен.","ta","tamta","taka"],
 ["ср.","to","tamto","takie"],
 ["мн. мужско-личное","ci","tamci","tacy"],
 ["мн. немужско-личное","te","tamte","takie"]
];
const WSZ = [
 ["Mianownik","wszyscy","wszystkie","wszystko"],
 ["Dopełniacz","wszystkich","wszystkich","wszystkiego"],
 ["Celownik","wszystkim","wszystkim","wszystkiemu"],
 ["Biernik","wszystkich","wszystkie","wszystko"],
 ["Narzędnik","wszystkimi","wszystkimi","wszystkim"],
 ["Miejscownik","wszystkich","wszystkich","wszystkim"]
];
const WSZ_PHR = [
 ["Wszystkiego najlepszego!","Всего наилучшего!","Dopełniacz - стандартное поздравление"],
 ["Przede wszystkim","прежде всего","przed + Narzędnik, с беглым e"],
 ["Po wszystkim.","Всё кончено.","Miejscownik"],
 ["Ze wszystkich stron","со всех сторон","Dopełniacz мн. ч."],
 ["Dziękuję wszystkim.","Спасибо всем.","Celownik"],
 ["Wszyscy przyszli.","Все пришли.","мужско-личное - о людях"],
 ["Wszystkie bilety są sprzedane.","Все билеты проданы.","не-мужско-личное - о вещах"],
 ["To wszystko.","Это всё.","в магазине - «больше ничего»"]
];
const OKRESL = [
 ["każdy / każda / każde","каждый","обычно употребляется в единственном числе: Każdy z nas. · Każdego dnia. Ограниченные формы множественного встречаются, например, в każde drzwi. Для всей группы: wszyscy / wszystkie."],
 ["inny / inna / inne","другой","Daj mi inny. · innym razem - в другой раз"],
 ["żaden / żadna / żadne","никакой","с отрицательным сказуемым сохраняется nie: Żaden nie przyszedł. · Nie mam żadnego problemu. · Pod żadnym pozorem nie otwieraj. В bez żadnego problemu отрицание уже выражено через bez."],
 ["obaj · oba · obie","оба, обе","obaj / obydwaj panowie · oba domy · obie książki. Косвенные: obu; Narzędnik oboma, для женского также obiema."],
 ["oboje","оба, обе в смешанной паре и с особыми существительными","oboje rodzice · oboje dzieci · oboje drzwi. Косвенные: obojga, obojgu, obojgiem."]
];

const PHON = [
 ["-оро-, -оло-, -ере-","-ro-, -ło-, -rze-","корова → krowa, золото → złoto, берег → brzeg, голова → głowa"],
 ["у, я (из носовых)","ą, ę","рука → ręka, зуб → ząb, пять → pięć, мука → mąka"],
 ["-ть","-ć","быть → być, читать → czytać"],
 ["х","ch","хлеб → chleb, ухо → ucho"],
 ["ц, ч","c, cz","цена → cena, час → czas"]
];
const FALSE = [

 ["sklep","магазин","склеп - grobowiec / krypta","Быт, вещи и еда"],
 ["magazyn","склад; журнал, телепередача","магазин - sklep","Быт, вещи и еда",{speedNote:"magazyn z towarem"}],
 ["dywan","ковёр","диван - kanapa","Быт, вещи и еда",{speedNote:"dywan na podłodze"}],
 ["lustro","зеркало","люстра - żyrandol","Быт, вещи и еда"],
 ["puszka","банка, жестянка","пушка - armata / działo","Быт, вещи и еда"],
 ["stół","стол","стул - krzesło","Быт, вещи и еда"],
 ["krzesło","стул","кресло - fotel","Быт, вещи и еда"],
 ["kubek","кружка","кубок - puchar","Быт, вещи и еда",{cue:"Спортивный приз"}],
 ["szklanka","стакан","склянка, бутылка - butelka","Быт, вещи и еда",{answers:["butelka","szklana butelka"],cue:"Речь о стеклянной бутылке. Нужно нейтральное название",explanation:"Szklanka означает «стакан». Бутылка по-польски butelka, в разговорной речи также flaszka."}],
 ["teczka","папка, портфель","течка - ruja / cieczka","Быт, вещи и еда"],
 ["portfel","кошелёк; также финансовый портфель","портфель - teczka / aktówka","Быт, вещи и еда",{answers:["teczka","aktówka","neseser"],cue:"Одно слово: папка или небольшой портфель для бумаг",speedNote:"portfel na pieniądze",explanation:"Portfel означает «кошелёк» или финансовый портфель. Портфель для бумаг можно назвать teczka, aktówka или neseser. Torba na dokumenty буквально означает «сумка для документов»."}],
 ["garnitur","костюм; также набор, комплект","в бытовой речи очень часто означает костюм","Быт, вещи и еда"],
 ["podłoga","пол","подлог - fałszerstwo","Быт, вещи и еда",{answers:["fałszerstwo","sfałszowanie","fałszowanie","podrobienie","podrabianie"],cue:"Подделка документа или подписи. Введите одно существительное",explanation:"Podłoga означает «пол». Подделку документа или подписи можно назвать fałszerstwo, sfałszowanie или podrobienie. Для самого процесса подходят fałszowanie и podrabianie."}],
 ["płot","забор","плот - tratwa","Быт, вещи и еда"],
 ["pierogi","вареники, пельмени; бывают и печёные пироги с начинкой","печёные пироги с начинкой - pieczone pierogi","Быт, вещи и еда",{cue:"Нужны два слова. Используйте pierogi или pierożki и форму от piec. Начинку в ответе не упоминайте",answers:["pieczone pierogi","pierogi pieczone","pieczone pierożki","pierożki pieczone"],explanation:"Pierogi часто означает вареники. У слова pieróg есть и значение печёного пирога с начинкой, например pieróg drożdżowy.",speedNote:"gotowane pierogi z serem"}],
 ["dynia","тыква","дыня - melon","Быт, вещи и еда"],
 ["owoce","фрукты","овощи - warzywa / jarzyny","Быт, вещи и еда"],
 ["żaba","лягушка","жаба - ropucha","Быт, вещи и еда"],
 ["recepta","рецепт врача","кулинарный рецепт - przepis","Быт, вещи и еда"],
 ["przepis","правило; рецепт блюда","рецепт врача - recepta","Быт, вещи и еда"],

 ["rano","утром","рано - wcześnie","Время и пространство"],
 ["jutro","завтра","утро - rano / poranek / ranek","Время и пространство"],
 ["czas","время","час - godzina","Время и пространство",{cue:"Единица времени: 60 минут",speedNote:"Nie mam czasu."}],
 ["niedziela","воскресенье","неделя - tydzień","Время и пространство"],
 ["czasem","иногда","часами - godzinami","Время и пространство",{answers:["godzinami","po kilka godzin","całymi godzinami","przez wiele godzin","wiele godzin","przez kilka godzin","kilka godzin"],cue:"О длительности ожидания или работы. Введите только слово или сочетание со значением «в течение нескольких часов»",explanation:"Czasem означает «иногда». Долгое ожидание: czekać godzinami, czekać całymi godzinami или czekać przez wiele godzin."}],
 ["nigdy","никогда","нигде - nigdzie","Время и пространство"],
 ["wcześnie","рано","вечно - wiecznie","Время и пространство",{cue:"С досадой о повторяющемся действии: «Он вечно опаздывает». Введите только слово или оборот со значением повторения",answers:["wiecznie","ciągle","wciąż","stale","bez przerwy","nieustannie","non stop","w kółko"],explanation:"Wcześnie означает «рано». Досаду из-за постоянных опозданий можно передать так: On wiecznie się spóźnia или On bez przerwy się spóźnia."}],
 ["północ","север; полночь","только полночь","Время и пространство"],
 ["południe","юг; полдень","только полдень","Время и пространство"],
 ["rok","год","рок, судьба - los","Время и пространство",{answers:["los","fatum","przeznaczenie","dola"],cue:"Речь о судьбе или участи человека",explanation:"Rok означает «год». Los обозначает судьбу, а книжное dola - чью-либо участь. Przeznaczenie и fatum подчёркивают предопределённость, а fatum нередко связано с бедой."}],
 ["kraj","страна; также край предмета или территория","край - skraj / region","Время и пространство",{explanation:"Kraj может обозначать страну, территорию или край предмета. Край стола: brzeg или krawędź stołu. О местности можно сказать region или okolica: w naszej okolicy.",answers:["skraj","region","brzeg","kraj","krawędź","okolica"],speedNote:"в значении «государство»",cue:"Край предмета, например стола, или местность, как в выражении «в наших краях». Введите существительное"}],
 ["miasto","город","место - miejsce","Время и пространство",{cue:"Место в пространстве, например место у окна"}],
 ["dworzec","вокзал","дворец - pałac","Время и пространство"],
 ["pokój","комната; мир; в книжных оборотах также душевный покой","душевный покой - spokój","Время и пространство",{answers:["spokój","spokój ducha","spokój wewnętrzny","spokój psychiczny","pokój ducha","pokój wewnętrzny"],speedNote:"pokój w mieszkaniu",cue:"Внутреннее спокойствие, например после того, как тревога прошла",explanation:"Нейтральные варианты: spokój, spokój ducha, spokój wewnętrzny. Книжный оборот pokój ducha тоже обозначает душевный покой. В религиозных текстах встречается pokój wewnętrzny. В обычном разговоре pokój чаще означает «комната» или «мир»."}],
 ["ogród","сад","огород - ogród warzywny / warzywnik","Время и пространство",{answers:["ogród warzywny","warzywnik","ogródek warzywny","ogródek jarzynowy","ogród jarzynowy","działka warzywna"],speedNote:"ogród pełen kwiatów",cue:"Сад или участок, отведённый под овощи",explanation:"Ogród означает «сад». Огород можно назвать warzywnik или ogród warzywny. Сочетание działka warzywna подчёркивает, что под овощи отведён участок."}],

 ["uroda","красота, внешность","урод - brzydal / potwór","Люди и качества",{answers:["brzydal","potwór","paskuda","szkarada","pokraka","maszkara","straszydło","monstrum"],cue:"Введите одно оскорбительное существительное о внешности мужчины",explanation:"Uroda означает внешность или красоту. Оскорбления brzydal, maszkara, straszydło и monstrum могут быть направлены на внешность. Pokraka может также указывать на неуклюжесть."}],
 ["grzeczny","вежливый, послушный","грешный - grzeszny","Люди и качества"],
 ["gruby","толстый, большой по толщине; в отдельных сочетаниях грубый, непристойный","о грубом человеке обычно niegrzeczny / chamski","Люди и качества"],
 ["wygodny","удобный","выгодный - opłacalny","Люди и качества",{cue:"О предложении, обещающем материальную выгоду, или о покупке на выгодных условиях. Введите прилагательное",speedNote:"wygodny fotel",answers:["opłacalny","korzystny","intratny"],explanation:"Wygodny означает «удобный». Korzystny и opłacalny передают выгоду. Книжное intratny относится к тому, что приносит прибыль или иную материальную выгоду: intratna oferta."}],
 ["ordynarny","хамский, вульгарный","ординарный, обычный - zwyczajny","Люди и качества",{explanation:"Для описания обычного подойдут zwyczajny и zwykły. Pospolity и przeciętny могут подчёркивать заурядность. Польское ordynarny в сочетании ordynarne zachowanie означает «грубый, вульгарный».",answers:["zwyczajny","zwykły","normalny","pospolity","przeciętny"],cue:"О том, что выглядит обычно и ничем не выделяется. Введите прилагательное"}],
 ["nagły","внезапный","наглый - bezczelny","Люди и качества",{answers:["bezczelny","zuchwały","impertynencki","arogancki","chamski"],cue:"О дерзком или нахальном тоне и поведении. Введите прилагательное",explanation:"Nagły означает «внезапный». Bezczelny ton и impertynenckie zachowanie передают нахальность. Chamski ton подчёркивает грубость."}],
 ["dziwny","странный","дивный, прекрасный - cudowny","Люди и качества",{answers:["cudowny","wspaniały","zachwycający","piękny","przepiękny"],cue:"О виде, который вызывает восхищение. Введите прилагательное",explanation:"Dziwny означает «странный». «Дивный вид»: cudowny widok, wspaniały widok или przepiękny widok."}],
 ["smutny","грустный","смутный, неясный - niejasny","Люди и качества",{cue:"О непонятном намёке или нечётком воспоминании. Введите прилагательное",answers:["niejasny","mglisty","niewyraźny","mętny","nieczytelny"],explanation:"Smutny означает «грустный». О намёке можно сказать niejasna или nieczytelna aluzja, о воспоминании - mgliste или niewyraźne wspomnienie."}],
 ["bezpieczny","безопасный","беспечный - beztroski","Люди и качества",{answers:["beztroski","niefrasobliwy","lekkomyślny"],cue:"О человеке, который не тревожится или не задумывается о последствиях. Введите прилагательное",explanation:"Bezpieczny означает «безопасный». Beztroski указывает на отсутствие забот, niefrasobliwy на беспечное отношение к ним, а lekkomyślny подчёркивает необдуманность поведения."}],
 ["przykry","неприятный, печальный","прикрытый - przykryty","Люди и качества",{cue:"О человеке под одеялом или предмете, накрытом тканью. Введите только причастие",answers:["przykryty","nakryty","okryty"],explanation:"Przykry означает «неприятный». От глагола przykryć получается przykryty. О человеке под одеялом можно сказать okryty kocem."}],
 ["pilny","старательный; срочный","пыльный - zakurzony","Люди и качества",{answers:["zakurzony","zapylony","przykurzony","pokryty kurzem","pokryty pyłem"],cue:"О вещи с осевшей пылью на поверхности",explanation:"Pilny означает «старательный» или «срочный». О вещи с осевшей пылью можно сказать zakurzony или pokryty kurzem. При лёгком налёте подходит przykurzony."}],
 ["przystojny","красивый, статный","пристойный - przyzwoity","Люди и качества",{cue:"О поведении, которое отвечает нормам приличия. Введите прилагательное",answers:["przyzwoity","stosowny","obyczajny"],speedNote:"przystojny mężczyzna",explanation:"Przystojny обычно означает «красивый, статный». О пристойном поведении говорят przyzwoite или stosowne zachowanie. Obyczajny в этом значении помечается в WSJP как устаревшее."}],
 ["chytry","хитрый; жадный","просто сообразительный - sprytny","Люди и качества",{speedNote:"chytry jak lis (о склонности к обману)",answers:["sprytny","bystry","rozgarnięty","kumaty","łebski"],explanation:"Chytry означает «хитрый» или «жадный». Нейтральные варианты: bystry, sprytny, rozgarnięty. Kumaty и łebski относятся к разговорной речи.",cue:"О сообразительном человеке. Введите прилагательное"}],
 ["przyjaciel","близкий друг","просто приятель, знакомый - kolega / znajomy","Люди и качества"],
 ["sławny","знаменитый","славный, милый - miły","Люди и качества",{cue:"О приятном человеке, который вызывает симпатию. Введите слово нейтрального регистра",answers:["miły","sympatyczny","uroczy"],explanation:"Sławny означает «знаменитый». В нейтральной речи подходят miły и sympatyczny. Разговорное fajny тоже выражает симпатию."}],
 ["prezydent","президент; в некоторых польских городах - глава города","только глава государства","Люди и качества"],
 ["obywatel","гражданин","обыватель (неодобр.) - filister / kołtun","Люди и качества",{cue:"Неодобрительно о человеке с узким кругом интересов",speedNote:"obywatel państwa",answers:["filister","kołtun","małomieszczanin","drobnomieszczanin"],explanation:"Filister и kołtun передают неодобрительное «обыватель». Laik означает неспециалиста."}],
 ["poseł","депутат; посланник","посол - ambasador","Люди и качества",{cue:"Современное название главы дипломатического представительства в ранге посла",speedNote:"poseł na Sejm"}],
 ["rodzina","семья","родина - ojczyzna","Люди и качества",{answers:["ojczyzna","kraj ojczysty","ojczysty kraj","rodzinny kraj","kraj rodzinny"],cue:"Родная страна человека",explanation:"Rodzina означает «семья». О родной стране можно сказать ojczyzna, kraj ojczysty или rodzinny kraj."}],
 ["chłop","крестьянин; разг. мужик","холоп, раб - niewolnik","Люди и качества",{explanation:"Niewolnik означает «раб». Chołop обозначает зависимого человека в истории Руси.",answers:["niewolnik","chołop"]}],

 ["zapominać / zapomnieć","забывать / забыть","запоминать - zapamiętywać","Действия"],
 ["pytać","спрашивать","пытать - torturować","Действия",{answers:["torturować","poddawać torturom","zadawać tortury"],cue:"Подвергать человека пыткам. Введите глагол или оборот без указания на человека",explanation:"Pytać означает «спрашивать». «Пытать» можно передать через torturować или poddawać torturom. В обороте zadawać tortury подчёркивается причинение страдания."}],
 ["pukać","стучать","пукать - puszczać bąki","Действия",{answers:["puszczać bąki","puszczać gazy","puszczać bąka","puszczać wiatry"],cue:"О физиологическом процессе. Введите невульгарное выражение из двух слов с puszczać",explanation:"Pukać означает «стучать». Puszczać bąki подходит для непринуждённого разговора, puszczać gazy описывает процесс нейтральнее."}],
 ["uważać","считать, полагать; беречься","уважать - szanować","Действия",{answers:["szanować","poważać","respektować"],cue:"Об уважении к человеку или к его мнению. Введите глагол",explanation:"Uważać означает «считать, полагать» или «беречься». О человеке можно сказать szanować или poważać, о его мнении - szanować czyjeś zdanie или respektować czyjeś zdanie."}],
 ["liczyć","считать; рассчитывать","лечить - leczyć","Действия",{answers:["leczyć","kurować"],cue:"Лечить больного, проводить лечение"}],
 ["leczyć","лечить","считать - liczyć","Действия",{answers:["liczyć","zliczać","przeliczać","podliczać"],cue:"Современный глагол несовершенного вида: подсчитывать деньги или предметы",explanation:"Leczyć означает «лечить». Подсчитывать деньги или предметы: liczyć или zliczać. Przeliczać pieniądze - подсчитывать или пересчитывать деньги. Rachować в значении подсчёта устарело."}],
 ["sprzątać","убирать, наводить порядок","спрятать - schować","Действия",{answers:["schować","ukryć","skryć"],cue:"Спрятать предмет, например письмо, чтобы его не нашли. Введите глагол совершенного вида",explanation:"Sprzątać означает «убирать, наводить порядок». «Спрятать» можно передать через schować, ukryć или skryć."}],
 ["ubrać (się)","одеть(ся)","убрать, удалить - posprzątać / usunąć","Действия",{answers:["posprzątać","usunąć","zabrać","uprzątnąć","sprzątnąć"],cue:"Глагол совершенного вида: навести порядок в комнате или убрать предмет с места",explanation:"Ubrać (się) означает «одеть(ся)». Навести порядок: posprzątać или sprzątnąć pokój. Для удаления предмета с места подходят usunąć и zabrać."}],
 ["naprawić","починить, исправить","направить, послать - skierować","Действия",{answers:["skierować","wysłać","posłać","przesłać","przysłać"],cue:"Направить человека к врачу или отправить адресату документ. Введите глагол совершенного вида",explanation:"Naprawić означает «починить, исправить». Можно сказать skierować do lekarza или wysłać dokument. Когда документ просят прислать к себе, подходит Proszę przysłać mi dokument."}],
 ["gadać","разговаривать, болтать","гадать - zgadywać / wróżyć","Действия",{
   cue:"Нужен один нейтральный инфинитив в значении «пытаться угадать ответ на загадку»",
   answers:["zgadywać", "odgadywać"],
   explanation:"Ответ на загадку можно угадывать: zgadywać или odgadywać. О предсказании будущего говорят wróżyć. Если речь о предположениях, подходят snuć domysły и snuć przypuszczenia."
 }],
 ["mylić (się)","путать(ся), ошибаться","мылить - mydlić","Действия",{answers:["mydlić","namydlać","mydlić ręce","namydlać ręce","namydlać dłonie","mydlić dłonie"],cue:"Намыливать руки. Введите глагол несовершенного вида отдельно или вместе с названием рук либо ладоней",explanation:"Mylić (się) означает «путать(ся), ошибаться». Намыливать руки: mydlić ręce или namydlać dłonie."}],
 ["kurzyć","пылить; разговорно курить","нейтральное «курить» обычно palić","Действия"],
 ["zabić","убить","забить гвоздь / гол - wbić / strzelić","Действия",{answers:["wbić","strzelić","zdobyć","wbić gwóźdź","strzelić gola","zdobyć gola","strzelić bramkę","zdobyć bramkę","wbić gola","wbić bramkę"],cue:"Переведите один из двух примеров: гвоздь или гол. Можно ввести только глагол",explanation:"Zabić означает «убить». Забить гвоздь: wbić gwóźdź. Забить гол: strzelić gola или zdobyć bramkę. В спортивных текстах встречается также wbić gola или wbić bramkę."}],
 ["pożyczyć","одолжить или взять взаймы","пожить - pomieszkać","Действия",{answers:["pomieszkać","pożyć"],cue:"Некоторое время жить где-либо"}],
 ["zapraszać","приглашать","спрашивать - pytać","Действия",{answers:["pytać","zadawać pytania","zapytywać","pytać się","zwracać się do kogoś z pytaniem","zwracać się z pytaniem","zadawać pytanie"],cue:"Обращаться с вопросом. Введите глагол несовершенного вида или оборот без конкретного адресата",explanation:"Zapraszać означает «приглашать». О вопросе можно сказать pytać, zadawać pytanie или zwracać się do kogoś z pytaniem. В разговорной речи встречается pytać się."}],
 ["skazać","приговорить, осудить","сказать - powiedzieć","Действия",{answers:["powiedzieć","rzec"],cue:"Произнести реплику, например «Не знаю». Введите глагол совершенного вида",explanation:"Skazać означает «приговорить, осудить». Нейтральное «сказать» - powiedzieć. В книжной речи употребляется rzec."}],
 ["oszukać","обмануть","обыскать - przeszukać","Действия",{answers:["przeszukać","zrewidować","przetrząsnąć"],cue:"Обыскать человека или помещение. Введите глагол совершенного вида",explanation:"Oszukać означает «обмануть». Przeszukać подходит для человека или помещения, zrewidować также употребляется при досмотре. Przetrząsnąć может подчеркнуть тщательный поиск в помещении."}],
 ["ruszać","двигать(ся), трогаться","рушить, разрушать - burzyć","Действия",{answers:["burzyć","niszczyć","rozburzać","wyburzać"],cue:"Нейтральный глагол несовершенного вида: разрушать здание или стену",explanation:"Ruszać означает «двигать(ся), трогаться». Разрушать здание: burzyć, niszczyć или rozburzać. Wyburzać обычно указывает на намеренный снос."}],
 ["podróżować","путешествовать","подружиться - zaprzyjaźnić się","Действия",{answers:["zaprzyjaźnić się","zakumplować się","zakolegować się"],cue:"Начать дружить, например после совместной работы или учёбы",explanation:"Podróżować означает «путешествовать». Подружиться: zaprzyjaźnić się, разговорное zakumplować się. Zakolegować się подходит, когда люди сблизились за общим делом или вместе проводили время."}],
 ["zawracać","разворачивать(ся); zawracać komuś głowę - докучать кому-либо","заворачивать, оборачивать во что-либо - owijać","Действия",{answers:["owijać","zawijać","obwijać","pakować","opakowywać"],cue:"Заворачивать предмет во что-либо, например подарок в бумагу. Введите глагол несовершенного вида",explanation:"Zawracać означает «разворачивать(ся)». Для подарка подходят zawijać prezent w papier и pakować prezent w papier."}],

 ["urząd","учреждение, ведомство","урод - brzydal / potwór","Учёба, работа и другие ловушки",{answers:["brzydal","potwór","szkarada","paskuda","maszkara","pokraka","straszydło","monstrum"],cue:"Введите одно оскорбительное существительное о внешности мужчины",explanation:"Urząd означает «учреждение, ведомство». Brzydal, maszkara, straszydło и monstrum могут оскорбить из-за внешности. Pokraka может также указывать на неуклюжесть."}],
 ["zawód","профессия; разочарование","завод - fabryka","Учёба, работа и другие ловушки",{answers:["fabryka","zakład","zakład przemysłowy","zakład produkcyjny","wytwórnia"],cue:"Предприятие, выпускающее промышленную продукцию, например бетонные изделия",explanation:"Zawód означает «профессия» или «разочарование». Завод можно назвать fabryka или zakład przemysłowy. Wytwórnia обычно указывает, что именно выпускают: wytwórnia wyrobów betonowych."}],
 ["pensja","зарплата","пенсия - emerytura","Учёба, работа и другие ловушки",{cue:"Пенсия по возрасту"}],
 ["awans","повышение по службе","аванс - zaliczka","Учёба, работа и другие ловушки",{answers:["zaliczka","przedpłata"],cue:"Частичная предоплата в счёт полной суммы"}],
 ["zakaz","запрет","заказ - zamówienie","Учёба, работа и другие ловушки",{cue:"Например, заказ еды или товара"}],
 ["uwaga","внимание; замечание","уважение - szacunek","Учёба, работа и другие ловушки",{explanation:"Uwaga означает «внимание» или «замечание». Szacunek и poważanie обозначают уважение к человеку. Estyma книжное, а respekt может передавать оттенок робости перед человеком. «Уважение к закону»: poszanowanie prawa.",answers:["szacunek","poważanie","respekt","estyma","poszanowanie","uszanowanie"],cue:"Уважение к человеку или к правилам и закону. Введите существительное"}],
 ["sprawa","дело, вопрос","справа - po prawej stronie / z prawej strony","Учёба, работа и другие ловушки",{answers:["po prawej stronie","z prawej strony","po prawej","na prawo","z prawej"],cue:"О расположении предмета, например шкафа у правой стены"}],
 ["rzecz","вещь; дело","речь - mowa","Учёба, работа и другие ловушки",{cue:"Официальная речь перед публикой. Введите существительное",answers:["mowa","przemówienie","wystąpienie","przemowa"]}],
 ["zdanie","предложение; мнение","здание - budynek","Учёба, работа и другие ловушки"],
 ["przykład","пример","приклад ружья - kolba","Учёба, работа и другие ловушки"],
 ["przypadek","случай; падеж","припадок - napad","Учёба, работа и другие ловушки"],
 ["mandat","штраф; мандат","только мандат","Учёба, работа и другие ловушки"],
 ["delegacja","командировка; делегация","только делегация","Учёба, работа и другие ловушки"],
 ["dieta","диета; суточные","только диета","Учёба, работа и другие ловушки"],
 ["nałóg","зависимость, порок","налог - podatek","Учёба, работа и другие ловушки"],
 ["brak","отсутствие, нехватка; также бракованное изделие, часто braki","брак как супружество - małżeństwo; изъян - wada","Учёба, работа и другие ловушки"],
 ["list","письмо","лист - liść / kartka","Учёба, работа и другие ловушки",{answers:["liść","kartka","arkusz","karta"],cue:"Лист дерева или лист бумаги. Введите одно существительное",explanation:"List означает «письмо». Лист дерева - liść. Для листа бумаги подходят kartka и arkusz. Karta употребляется, например, о листе рукописи."}],
 ["rozprawa","судебное заседание; научный труд; расправа над противником","расправа без суда - samosąd","Учёба, работа и другие ловушки",{cue:"Речь о самосуде",explanation:"Samosąd означает самосуд. В сочетании rozprawa z przeciwnikami слово rozprawa тоже может означать расправу.",speedNote:"rozprawa przed sądem"}],
 ["żałoba","траур","жалоба - skarga","Учёба, работа и другие ловушки",{cue:"Обычная жалоба, например на обслуживание"}],
 ["czaszka","череп","чашка - filiżanka","Учёба, работа и другие ловушки",{cue:"Небольшая фарфоровая чашка с блюдцем для эспрессо"}],
 ["akademik","обычно студенческое общежитие; также член академии","в бытовом Mieszkam w akademiku речь идёт об общежитии","Учёба, работа и другие ловушки"],
 ["bielizna","нижнее или постельное бельё","белизна - biel","Учёба, работа и другие ловушки",{answers:["biel","białość"]}],
 ["cera","кожа, цвет лица","сера - siarka","Учёба, работа и другие ловушки"],
 ["strych","чердак","стричь - strzyc","Учёба, работа и другие ловушки",{cue:"Стричь волосы, например у парикмахера",answers:["strzyc","obcinać włosy","ścinać włosy"],explanation:"Strych означает «чердак». Стричь волосы: strzyc, obcinać włosy или ścinać włosy. Strzyc можно сказать и о стрижке животных: strzyc owce."}],
 ["działka","участок, дача","сделка - transakcja","Учёба, работа и другие ловушки",{answers:["transakcja","transakcja handlowa"],cue:"Нейтральное название коммерческой операции, например покупки или продажи",explanation:"Działka означает «участок, дача». Нейтральное название коммерческой сделки: transakcja. В неофициальной речи встречается заимствование deal."}]
];
BRIDGE_PRACTICE.tasks = topicTasks("bridge",[
  ["Idę do ___ po chleb. (в магазин)","sklepu","Sklep означает магазин, а не склеп.",["sklepu","grobowca","magazynu"]],
  ["Jabłka i gruszki to ___.","owoce","Owoce - фрукты; овощи - warzywa.",["warzywa","owoce","owce"]],
  ["Na spotkanie założył elegancki ___. (деловой костюм)","garnitur","В этом бытовом контексте garnitur означает костюм.",["garnitur","zestaw mebli","mundurek"]],
  ["W książce kucharskiej znalazłem dobry ___.","przepis","Кулинарный рецепт обычно называют przepis. Recepta - рецепт врача, а recepta na sukces - переносное «рецепт успеха».",["receptę","przepis","regulamin"]],
  ["___ piję kawę, ale nie zawsze wcześnie wstaję. (утром)","Rano","Rano значит утром, а рано - wcześnie.",["Wcześnie","Rano","Jutro"]],
  ["Spotkamy się ___, czyli następnego dnia.","jutro","Jutro значит завтра, не утро.",["rano","jutro","wieczorem"]],
  ["Dzień po sobocie to ___.","niedziela","Niedziela - воскресенье; неделя - tydzień.",["tydzień","niedziela","poniedziałek"]],
  ["Pociąg odjeżdża z głównego ___.","dworca","Dworzec - вокзал; дворец - pałac.",["pałacu","dworca","dziedzińca"]],
  ["Ten mur jest bardzo ___.","gruby","Gruby обычно описывает толщину; грубый человек - niegrzeczny или chamski.",["gruby","chamski","wygodny"]],
  ["To krzesło jest bardzo ___. (на нём удобно сидеть)","wygodne","Wygodny значит удобный; выгодный - opłacalny.",["opłacalne","wygodne","wygrane"]],
  ["Piotr to mój bliski ___. (близкий друг)","przyjaciel","Przyjaciel - близкий друг; знакомый - znajomy.",["znajomy","przyjaciel","kolega z widzenia"]],
  ["___ Warszawy kieruje władzami miasta.","Prezydent","В крупных польских городах prezydent может означать мэра.",["Prezydent","Ambasador","Poseł"]],
  ["Nie chcę ___ o spotkaniu. (Не хочу забыть о встрече.)","zapomnieć","Zapomnieć - забыть; запомнить - zapamiętać.",["zapamiętać","zapomnieć","wspominać"]],
  ["___, że to dobry pomysł.","Uważam","Uważać может означать считать или полагать; уважать - szanować.",["Szanuję","Uważam","Uwagam"]],
  ["Umiem ___ do stu po polsku.","liczyć","Liczyć - считать; лечить - leczyć.",["leczyć","liczyć","czytać"]],
  ["W pokoju nie wolno ___. (нейтрально: курить)","palić","Kurzyć в значении курить разговорно; нейтрально употребляется palić.",["kurzyć","palić","pylić"]],
  ["Co miesiąc dostaję ___. (Каждый месяц я получаю зарплату.)","pensję","Pensja - зарплата; пенсия - emerytura.",["emeryturę","pensję","zaliczkę"]],
  ["Dostała ___ na stanowisko kierowniczki.","awans","Awans - повышение; аванс - zaliczka.",["zaliczkę","awans","mandat"]],
  ["W magazynie znaleziono produkcyjne ___.","braki","Во множественном braki может означать бракованные изделия.",["małżeństwa","braki","wady charakteru"]],
  ["Student mieszka w ___. (в общежитии)","akademiku","В бытовом контексте akademik - студенческое общежитие.",["akademiku","akademii","instytucie"]]
]);

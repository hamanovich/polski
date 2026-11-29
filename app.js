function renderConj(){
  $("#s-conj").innerHTML = `<div class="panel">
    <h2>Союзы</h2>
    <p class="term">по-польски: <span class="pl">spójniki</span></p>
    <p class="lead">Не склоняются, но помогают увидеть границы частей предложения. Запятая в польском часто похожа на русскую, но её ставят по синтаксической границе, а не автоматически перед отдельным словом.</p>
    <div class="tip"><b>Главное правило запятой.</b> Придаточное обычно отделяется запятой: <span class="pl">Wiem, że on przyjdzie</span>; <span class="pl">Zostanę, jeśli będzie czas</span>. Но перед вторым <span class="pl">że</span> запятой нет, если однородные придаточные соединены одиночным <span class="pl">i</span> или <span class="pl">albo</span>: <span class="pl">Powiedział, że zadzwoni i że przyjdzie.</span> Перед простым соединительным <span class="pl">i</span> запятая обычно не нужна: <span class="pl">Poszedłem do sklepu i kupiłem chleb.</span></div>

    <h3>Сочинительные - соединяют равноправное</h3>
    <p class="term">по-польски: <span class="pl">spójniki współrzędne</span></p>
    <p class="note">Здесь собраны союзы и другие средства связи: <span class="pl">jednak</span>, <span class="pl">dlatego</span> и <span class="pl">więc</span> помогают показать связь между мыслями. В словарях их грамматическая классификация может различаться.</p>
    <div class="scroll"><table class="vt">
      <tr><th>союз</th><th>значение</th><th>пример</th><th></th></tr>
      ${CONJ_COORD.map(c => `<tr><td class="w">${c[0]}</td><td class="dim">${c[1]}</td><td class="g">${c[2]}</td><td class="note">${c[3]}</td></tr>`).join("")}
    </table></div>

    <div class="tip"><b>Запятая при сочинении - короткая карта.</b> Обычно без запятой одиночные <span class="pl">i, oraz, lub, albo, ani</span>: <span class="pl">chleb i mleko</span>. Обычно с запятой <span class="pl">a, ale, lecz, natomiast, więc, zatem, dlatego, czyli</span>: <span class="pl">On czyta, a ja piszę</span>. При повторе союза в одном ряду, в той же синтаксической функции, запятая идёт перед вторым и каждым следующим: <span class="pl">ani czasu, ani pieniędzy</span> · <span class="pl">albo dziś, albo jutro</span> · <span class="pl">i chleb, i mleko</span>. Отдельно <span class="pl">a</span> без запятой в <span class="pl">między Anną a Piotrem</span> и в сопоставительных заголовках.</div>

    <h3>Подчинительные - вводят придаточное</h3>
    <p class="term">по-польски: <span class="pl">spójniki podrzędne · zdanie podrzędne</span></p>
    <div class="scroll"><table class="vt">
      <tr><th>союз</th><th>значение</th><th>пример</th><th></th></tr>
      ${CONJ_SUB.map(c => `<tr><td class="w">${c[0]}</td><td class="dim">${c[1]}</td><td class="g">${c[2]}</td><td class="note">${c[3]}</td></tr>`).join("")}
    </table></div>

    <h3>że или żeby</h3>
    <table>
      <tr><td style="width:46%" class="w">Wiem, że on przyjdzie.</td><td>факт: «знаю, что придёт» - просто изъяснение</td></tr>
      <tr><td class="w">Chcę, żeby on przyszedł.</td><td>желание, исполнитель другой - нужен <span class="pl">żeby / aby</span>, а не <span class="pl">że</span></td></tr>
      <tr><td class="w">Chcę przyjść.</td><td>после <span class="pl">chcieć</span> при одном исполнителе обычно употребляется инфинитив</td></tr>
      <tr><td class="w">Uczę się, żeby zdać egzamin.</td><td>придаточное цели: <span class="pl">żeby</span> + инфинитив нормально и при одном исполнителе</td></tr>
    </table>
    <div class="tip"><b>bo vs ponieważ vs dlatego że.</b> <span class="pl">bo</span> - нейтральное, в том числе в разговоре, <span class="pl">ponieważ</span> - нейтральное, особенно в письменной речи, <span class="pl">gdyż</span> - книжное. <span class="pl">dlatego że</span> отличается не регистром, а строением: это составной союз, и запятая идёт перед всей конструкцией - <span class="pl">Zostałem, dlatego że padało</span>. Но если <span class="pl">dlatego</span> относится к главной части и на нём смысловой акцент, граница проходит перед <span class="pl">że</span>: <span class="pl">Zrobiłem to dlatego, że mnie prosiłeś</span>.</div>

    <h3>Из придаточного - в короткую конструкцию</h3>
    <p class="lead">Ту же мысль часто можно выразить без придаточного - через существительное или отглагольное существительное. Это особенно обычно в письменной и официальной речи.</p>
    <div class="scroll"><table class="vt">
      <tr><th>придаточное</th><th>короткая конструкция</th></tr>
      <tr><td class="w flow">Kiedy wróciłem do domu, zadzwoniłem do Anny.</td><td class="g flow">Po powrocie do domu zadzwoniłem do Anny.</td></tr>
      <tr><td class="w flow">Po tym, jak podpisałem umowę, dostałem klucze.</td><td class="g flow">Po podpisaniu umowy dostałem klucze.</td></tr>
      <tr><td class="w flow">Zanim wyjdę, zamknę okna.</td><td class="g flow">Przed wyjściem zamknę okna.</td></tr>
      <tr><td class="w flow">Ponieważ padał deszcz, zostaliśmy w domu.</td><td class="g flow">Z powodu deszczu zostaliśmy w domu.</td></tr>
      <tr><td class="w flow">Mimo że był zmęczony, pracował dalej.</td><td class="g flow">Mimo zmęczenia pracował dalej.</td></tr>
      <tr><td class="w flow">Uczę się, żeby zdać egzamin.</td><td class="g flow">Uczę się w celu zdania egzaminu. <span class="note">официально</span></td></tr>
    </table></div>
    <div class="tip"><b>Падеж задаёт новая конструкция.</b> <span class="pl">po + Miejscownik</span>: <span class="pl">po powrocie, po podpisaniu</span>; <span class="pl">przed + Narzędnik</span>: <span class="pl">przed wyjściem</span>; <span class="pl">z powodu, mimo, w celu + Dopełniacz</span>: <span class="pl">z powodu deszczu, mimo zmęczenia, w celu zdania</span>.</div>
    <div class="tip"><b>Проверь, кто выполняет действие.</b> При одном субъекте сокращение прямое: <span class="pl">Kiedy wróciłem, zadzwoniłem → Po powrocie zadzwoniłem</span>. Если после сокращения станет неясно, кто действовал, назови исполнителя: <span class="pl">Kiedy wróciłem, Anna zadzwoniła → Po moim powrocie Anna zadzwoniła</span>. Без <span class="pl">moim</span> смысл станет двусмысленным.</div>

    <h3>Косвенная речь</h3>
    <p class="term">по-польски: <span class="pl">mowa zależna</span></p>
    <p class="lead">Главное здесь - в польском нет обязательного сдвига времён. Форма времени не меняется механически, а выбирается по смыслу и моменту пересказа, как в русском.</p>
    <div class="scroll"><table class="vt">
      <tr><th>прямая речь</th><th>косвенная</th><th>что произошло</th></tr>
      ${MOWA_ZAL.map(m => `<tr><td class="w">${m[0]}</td><td class="g flow">${m[1]}</td><td class="dim sm flow">${m[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Могут измениться лицо и точка отсчёта.</b> Местоимения и окончания глагола переходят на новое лицо. Слова «здесь и сейчас» сдвигаются только если сдвинулась точка отсчёта: при позднем пересказе <span class="pl">jutro → następnego dnia</span>, <span class="pl">wczoraj → dzień wcześniej</span>, <span class="pl">tutaj → tam</span>, <span class="pl">teraz → wtedy</span>. Если пересказываешь в тот же день и в том же месте, <span class="pl">jutro</span> и <span class="pl">tutaj</span> можно сохранить. Обязательного сдвига времени нет: <span class="pl">Powiedział, że jest chory</span> передаёт состояние на момент исходной реплики; болен ли человек по-прежнему, понятно лишь из контекста. Форма <span class="pl">Powiedział, że był chory</span> относит его к прошлому.</div>
    <div class="tip"><b>В косвенном вопросе - обычный порядок слов.</b> Сохраняется вопросительное слово или <span class="pl">czy</span>, а дальше фраза строится как утверждение: <span class="pl">Zapytał, gdzie mieszkam</span>. Никакой перестановки, как в английском, в польском нет и в прямом вопросе. Для вопросов «да/нет» вводится <span class="pl">czy</span>: <span class="pl">Nie wiem, czy przyjdzie</span>. Запятая отделяет придаточное от главного, но она отмечает границу, а не ставится автоматически перед самим словом <span class="pl">że</span> или <span class="pl">czy</span> - см. врезку ниже.</div>
    <div class="tip"><b>Где запятая на самом деле.</b> Три модели, которые надо различать. Запятая отделяет придаточное: <span class="pl">Wiem, że przyjdzie · Jeśli wróci, porozmawiamy</span>. Когда придаточное идёт после главного и начинается составным союзом, запятая ставится перед всей конструкцией: <span class="pl">Zostałem w domu, mimo że padało</span>, не <span class="bad">mimo, że</span>; так же <span class="pl">chyba że, zwłaszcza że, podczas gdy</span>. Между двумя соседними союзами обычно нет запятой: <span class="pl">Miał nadzieję, że jeśli wróci, porozmawiają</span>, не <span class="bad">że, jeśli</span>. Если здесь вставлена отдельная ремарка, её выделяют с двух сторон. И при повторе показателя после <span class="pl">i</span> или <span class="pl">albo</span> запятая не нужна: <span class="pl">Powiedział, że zadzwoni i że przyjdzie</span>.</div>
  </div>${topicPracticeHTML(CONJ_PRACTICE, "conjunction")}`;
}

function renderLudzie(){
  $("#s-ludzie").innerHTML = `<div class="panel">
    <h2>Люди: обращение, имена, национальности</h2>
    <p class="lead">В обращении к одному взрослому употребляют <span class="pl">pan / pani</span> с глаголом в 3-м лице. С <span class="pl">państwo</span> нейтрально-вежливо 3-е лицо множественного: <span class="pl">Jak państwo wiedzą</span>. В менее официальной беседе встречается и <span class="pl">Jak państwo wiecie</span>.</p>

    <h3>pan · pani · państwo</h3>
    <div class="scroll"><table class="vt">
      <tr><th>падеж</th><th>pan</th><th>pani</th><th>państwo</th><th>panowie</th><th>panie</th></tr>
      ${PAN_DEKL.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">pani</span> почти не склоняется.</b> Одна форма на родительный, дательный и предложный: <span class="pl">dla pani, dziękuję pani, mówię o pani</span>. Отдельная форма есть только у винительного и творительного - <span class="pl">panią</span>. Парадигма редкая, и ошибку в ней слышно сразу.</div>

    <h3>Как это работает в речи</h3>
    <div class="scroll"><table class="vt">
      <tr><th>фраза</th><th>к кому</th><th>форма глагола</th></tr>
      ${PAN_USE.map(r => `<tr><td class="w">${r[0]}</td><td class="dim">${r[1]}</td><td class="sm flow">${r[2]}</td></tr>`).join("")}
    </table></div>
    <ol class="pit gap">
      <li><b>Глагол в третьем лице, а не во втором множественном.</b> <span class="pl">Czy pan ma czas?</span> - буквально «имеет ли пан время». Вежливое обращение к одному взрослому обычно передаётся через <span class="pl">pan / pani</span>. Польское <span class="pl">wy</span> - неофициальное обращение к двум или нескольким людям.</li>
      <li><b>Три употребления <span class="pl">państwo</span>.</b> При обращении к группе (<span class="pl">Czy państwo są gotowi?</span>) и о супругах (<span class="pl">Państwo Kowalscy są gotowi</span>) глагол во множественном числе. О государстве слово среднего рода: <span class="pl">państwo polskie, w tym państwie</span>.</li>
      <li><b>Дистанция задаётся тем, что стоит после pan.</b> <span class="pl">Proszę pana</span> - вежливо привлекаешь внимание мужчины; вы можете быть знакомы. <span class="pl">Panie Adamie</span> - обращение на «вы» по имени, с меньшей дистанцией. <span class="pl">Pan Kowalski</span> - официально и обычно о третьем лице, а не в лицо.</li>
      <li><b>На «ты» переходят по взаимному согласию.</b> <span class="pl">Może przejdziemy na ty?</span> В традиционном этикете предложение чаще исходит от старшего или вышестоящего, но в современной неформальной и рабочей среде правила гибче. Без приглашения безопаснее оставаться на <span class="pl">pan / pani</span>.</li>
    </ol>

    <h3>Регистр и уважительное обращение</h3>
    <div class="tip"><b>Сначала выбирай безопасный вариант.</b> К незнакомому человеку - <span class="pl">pan / pani</span> и глагол в третьем лице: <span class="pl">Czy pani ma chwilę?</span> В публичном тексте предпочтительны <span class="pl">w Ukrainie / do Ukrainy</span>, хотя традиционные варианты с <span class="pl">na</span> тоже нормативны. В названиях профессий и уменьшительных нет одного обязательного выбора: учитывай регистр и известное предпочтение человека; в сомнении выбирай нейтральную, неуменьшительную форму.</div>

    <h3>Имена и фамилии: склонение</h3>
    <p class="lead">Мужские польские фамилии и большинство мужских иностранных фамилий склоняются. Не оставляй <span class="pl">Kowalski, Nowak, Smith</span> неизменными только потому, что это фамилия. Небольшая группа иностранных фамилий не склоняется из-за окончания или произношения, поэтому редкую форму лучше проверить словарно.</p>
    <div class="scroll"><table class="vt">
      <tr><th>падеж</th><th>Adam Kowalski</th><th>Anna Kowalska</th><th>Kowalscy</th></tr>
      ${NAZW_DEKL.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="g">${r[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Типы фамилий</h3>
    <div class="scroll"><table class="vt">
      <tr><th>окончание</th><th>пример</th><th>мужчина</th><th>женщина</th><th>семья, супруги</th></tr>
      ${NAZW_TYP.map(r => `<tr><td class="c">${r[0]}</td><td class="w">${r[1]}</td><td class="g flow">${r[2]}</td><td class="dim sm flow">${r[3]}</td><td class="w">${r[4]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Женская фамилия на согласную не склоняется никогда.</b> <span class="pl">pani Nowak · nie ma pani Nowak · dla pani Nowak · z panią Nowak</span> - форма одна на все падежи, падеж показывает только слово <span class="pl">pani</span>. У мужчины та же фамилия склоняется полностью: <span class="pl">pana Nowaka, panu Nowakowi</span>. У польских мужских фамилий на <span class="pl">-o</span> после мягкой согласной тоже мужской образец: <span class="pl">Puzio → Puzia, Puziowi, Puziem</span>.</div>
    <div class="tip"><b>Фамилии на -ski ведут себя как прилагательные.</b> Значит, и род у них настоящий: <span class="pl">Kowalski / Kowalska</span>, а во множественном - мужско-личное <span class="pl">Kowalscy</span> (вся семья или супруги) против <span class="pl">Kowalskie</span> (только женщины). Отсюда и <span class="pl">państwo Kowalscy byli</span>, а не «były».</div>

    <h3>Страны, национальности, языки</h3>
    <div class="scroll"><table class="vt">
      <tr><th>страна</th><th>где</th><th>куда</th><th>он</th><th>она</th><th>язык</th></tr>
      ${KRAJE.map(k => `<tr><td class="w">${k[0]}</td><td class="g">${k[1]}</td><td class="g">${k[2]}</td><td class="w">${k[3]}</td><td class="w">${k[4]}</td><td class="w">${k[5]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">w</span> или <span class="pl">na</span> - не всегда предсказуемо.</b> Традиционно говорят <span class="pl">na Litwie, na Białorusi, na Ukrainie, na Węgrzech, na Słowacji, na Łotwie</span> и <span class="pl">na Cyprze, na Malcie, na Islandii, na Kubie</span>. Для части названий существуют и варианты с <span class="pl">w / do</span>; их лучше учить вместе с названием страны. В остальных привычных случаях: <span class="pl">w Niemczech, w Czechach, we Włoszech</span>.</div>
    <div class="tip"><b>Украина и Беларусь - живая норма.</b> Обе пары правильны: <span class="pl">w Ukrainie / do Ukrainy</span> и <span class="pl">na Ukrainie / na Ukrainę</span>. Rada Języka Polskiego рекомендует особенно в публичной речи первую пару; вторая остаётся традиционной и нормативной. Аналогичная эволюция возможна с <span class="pl">Białoruś, Litwa, Łotwa, Słowacja</span> и <span class="pl">Węgry</span>.</div>

    <h3>Язык: четыре разные конструкции</h3>
    <div class="scroll"><table class="vt">
      <tr><th>фраза</th><th>форма</th><th>что значит</th></tr>
      ${JEZYK.map(j => `<tr><td class="w">${j[0]}</td><td class="c">${j[1]}</td><td class="dim flow">${j[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Название языка меняет форму вместе с конструкцией.</b> <span class="pl">po polsku</span> - наречие и не склоняется вообще, <span class="pl">polskiego</span> - родительный после <span class="pl">uczyć się</span>, <span class="pl">polski</span> - винительный после <span class="pl">znać</span>. Для «я учу польский» - <span class="pl">Uczę się polskiego.</span> <span class="pl">Uczę się po polsku</span> грамматично, но значит «я учусь на польском языке».</div>

    <h3>Женские формы профессий</h3>
    <p class="lead">Многие образуются от мужской формы суффиксом. Есть и пары с разными родовыми окончаниями: <span class="pl">woźny / woźna</span>. Список открытый: новые формы появляются на глазах и не всегда успевают закрепиться.</p>
    <div class="scroll"><table class="vt">
      <tr><th>суффикс</th><th>когда</th><th>примеры</th></tr>
      ${FEMIN.map(f => `<tr><td class="c">${f[0]}</td><td class="dim flow">${f[1]}</td><td class="g flow">${f[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Выбор зависит от контекста и предпочтения человека.</b> <span class="pl">Pani doktor, pani prezes, pani minister</span> широко употребляются, особенно в официальном обращении. Формы <span class="pl">doktorka, profesorka, ministra, gościni</span> нормативны и употребляются, но различаются по регистру и степени закреплённости. Поэтому <span class="pl">u pani doktorki</span> не ошибка; если предпочтение человека известно, лучше следовать ему, а без такой информации в официальном контакте безопасна модель <span class="pl">pani + название должности</span>.</div>
    <div class="tip"><b>Название профессии в конструкции <span class="pl">Jestem lekarką</span> стоит в творительном.</b> <span class="pl">Jestem lekarką. · Ona jest nauczycielką. · Chcę zostać tłumaczką.</span> Женская форма попадает в ту же ловушку, что и мужская, - вкладка «Существительные», Narzędnik.</div>

    <h3>Письмо и сообщение</h3>
    <p class="lead">Регистр письма задают две строки: обращение сверху и формула прощания снизу. Их берут парой, иначе официальное начало и дружеский конец противоречат друг другу.</p>
    <div class="scroll"><table class="vt">
      <tr><th>регистр</th><th>начало … конец</th></tr>
      ${LIST_FORM.map(l => `<tr><td>${l[0]}</td><td class="w">${l[1]} … ${l[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Знаки препинания здесь не такие, как в русском.</b> После обращения ставится запятая, а сам текст начинают с новой строки <b>со строчной буквы</b>: <span class="pl">Szanowny Panie,</span> → <span class="pl">piszę w sprawie…</span> После формулы прощания запятая <b>не ставится</b>: <span class="pl">Pozdrawiam</span>, <span class="pl">Z poważaniem</span> - и сразу подпись. Восклицательный знак после обращения тоже возможен, и тогда следующее слово идёт с прописной.</div>
    <div class="tip"><b>В письме местоимения адресата пишут с большой буквы.</b> <span class="pl">Dziękuję Pani za wiadomość · Czy mogę Cię prosić o…</span> Это касается <span class="pl">Pan, Pani, Państwo, Ty, Ciebie, Twój</span> и их форм. Сама форма обращения разобрана выше и в Wołacz.</div>
  </div>${topicPracticeHTML(PEOPLE_PRACTICE, "people")}`;
}

function renderDim(){
  $("#s-dim").innerHTML = `<div class="panel">
    <h2>Уменьшительные формы</h2>
    <p class="term">по-польски: <span class="pl">zdrobnienia</span></p>
    <p class="lead">В польском уменьшительные очень частотны. Они могут обозначать малый размер, добавлять эмоциональную оценку, смягчать просьбу, показывать близость или создавать фамильярный и иронический оттенок. Точный эффект зависит от слова и ситуации.</p>
    <div class="tip"><b>Это не всегда про размер.</b> <span class="pl">Poproszę kawusię</span> в кафе не значит «маленькую чашечку» - это дружелюбный, смягчённый тон. Продавщица может предложить <span class="pl">bułeczkę</span> взрослому покупателю. Но в неподходящем контексте уменьшительное способно прозвучать иронично или слишком фамильярно.</div>

    <h3>Существительные: мужской род</h3>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>уменьшительное</th><th>вторая степень</th><th>перевод</th></tr>
      ${DIM_M.map(d => `<tr><td class="w">${d[0]}</td><td class="g">${d[1]}</td><td class="g">${d[2]}</td><td class="dim">${d[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Существительные: женский род</h3>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>уменьшительное</th><th></th><th>перевод</th></tr>
      ${DIM_F.map(d => `<tr><td class="w">${d[0]}</td><td class="g">${d[1]}</td><td class="note">${d[2]}</td><td class="dim">${d[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Существительные: средний род</h3>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>уменьшительное</th><th></th><th>перевод</th></tr>
      ${DIM_N.map(d => `<tr><td class="w">${d[0]}</td><td class="g">${d[1]}</td><td class="note">${d[2]}</td><td class="dim">${d[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Вторая степень усиливает малость и/или экспрессию.</b> <span class="pl">kot → kotek → koteczek</span> образует всё более уменьшительно-экспрессивную цепочку, но не обязательно сообщает возраст животного: отдельное слово для котёнка - <span class="pl">kocię</span>. Точный оттенок зависит от контекста.</div>
    <div class="tip"><b>Форма может стать обычным названием.</b> Некоторые образования получают отдельное предметное значение и не всегда ощущаются как ласковые. Среднее <span class="pl">okienko</span> может быть окошком обслуживания, а женское <span class="pl">torebka</span> - небольшой сумкой или упаковкой.</div>

    <h3>Экспрессивные формы прилагательных</h3>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>экспрессивная форма</th><th>усиленная форма</th><th>примерный оттенок</th></tr>
      ${DIM_ADJ.map(d => `<tr><td class="w">${d[0]}</td><td class="g">${d[1]}</td><td class="g">${d[2]}</td><td class="dim">${d[3]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Суффиксы <span class="pl">-utki, -uteńki</span> не обязаны уменьшать признак. Они могут усиливать его и одновременно добавлять оценку: <span class="pl">malutki</span> - очень маленький, <span class="pl">cichutki</span> - очень тихий или тихонький, <span class="pl">ładniutki</span> - хорошенький, <span class="pl">słodziutki</span> - очень сладкий или миленький в зависимости от значения.</p>

    <h3>Имена и обращения</h3>
    <div class="scroll"><table class="vt">
      <tr><th>полное имя</th><th>обычная неофициальная форма</th><th>другие оттенки</th><th>по-русски похоже на</th></tr>
      ${DIM_NAME.map(d => `<tr><td class="w">${d[0]}</td><td class="g">${d[1]}</td><td class="g">${d[2]}</td><td class="dim">${d[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Практический совет.</b> Услышал уменьшительное от продавца, официанта или коллеги - чаще всего это дружелюбный сервисный стиль, а не панибратство. Но не копируй его автоматически: с незнакомым человеком и в официальном тексте безопаснее нейтральная форма.</div>
  </div>${topicPracticeHTML(DIM_PRACTICE, "diminutive")}`;
}

const $ = s => document.querySelector(s);

function form(str){
  const p = str.split("|");
  if(p.length === 2) return `<span class="stem">${p[0]}</span><span class="fin">${p[1]}</span>`;
  return `<span class="stem">${p[0]}</span><span class="swap">${p[1]}</span><span class="fin">${p[2]}</span>`;
}
function board(rows){
  return `<div class="board">` + rows.map(r =>
    `<div class="brow"${r.rowRef ? ` data-h="${r.rowRef}"` : ""}><div class="blabel">${r.l}</div><div>
      <div class="forms">${r.f.map(x =>
        `<div class="form"><span class="from">${x.a||""}</span><span class="arr">${x.a?"→":""}</span><span class="to">${form(x.b)}</span></div>`
      ).join("")}</div>
      ${r.n?`<div class="bnote">${r.n}</div>`:""}
    </div></div>`).join("") + `</div>
    <div class="legend"><span><i class="l1">окончание</i></span><span><i class="l2">чередование в основе</i></span><span>основа - чёрным</span></div>`;
}

function renderRod(){
  $("#s-rodz").innerHTML = `<div class="panel">
    <h2>Род существительного</h2>
    <p class="term">по-польски: <span class="pl">rodzaj rzeczownika</span></p>
    <p class="lead">Всё остальное в справочнике начинается отсюда: пока не знаешь, к какому роду отнести слово, таблицы падежей некуда приложить. У родственных слов основной род часто совпадает с русским и белорусским, но угадывать по переводу нельзя: частотные расхождения собраны ниже. Главное новое - три типа польского мужского рода.</p>
    <div class="tip"><b>Быстрая проверка согласования.</b> Сначала определи род по таблице ниже, затем поставь слово рядом с указательным: <span class="pl">ten stół</span> (мужской), <span class="pl">ta książka</span> (женский), <span class="pl">to okno</span> (средний). Во множественном числе проверь, мужско-личная ли это форма: <span class="pl">ci studenci</span>, но <span class="pl">te książki, te kobiety, te psy</span>. Форма <span class="pl">ci</span> означает только мужско-личное множественное; <span class="pl">te</span> - всё остальное.</div>

    <h3>Как определить род</h3>
    <div class="scroll"><table class="vt">
      <tr><th>род</th><th>признак</th><th>примеры</th><th>исключения</th></tr>
      ${ROD_ZNAK.map(r => `<tr><td class="w">${r[0]}</td><td class="c">${r[1]}</td><td class="w flow">${r[2]}</td><td class="dim sm flow">${r[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Три мужских рода</h3>
    <p class="term">по-польски: <span class="pl">rodzaj męskoosobowy · męskożywotny · męskorzeczowy</span></p>
    <p class="lead">m1, m2 и m3 - постоянные классы существительных: слово не меняет род между единственным и множественным числом. От класса зависит Biernik, а во множественном также форма существительного, указательного слова и прошедшего времени.</p>
    <div class="tip"><b>Мост из русского и белорусского.</b> В единственном польское <span class="pl">widzę studenta · psa / kota · telefon</span> устроено почти как русское «вижу студента · пса / кота · телефон» и белорусское «бачу студэнта · сабаку / ката · тэлефон». Главное расхождение появляется во множественном: по-русски «вижу котов», по-белорусски «бачу катоў», но по-польски <span class="pl">widzę koty</span>; только m1 сохраняет модель <span class="pl">widzę studentów</span>.</div>
    <div class="scroll"><table class="vt">
      <tr><th>подрод</th><th>кто это</th><th>Biernik ед.</th><th>Biernik мн.</th><th>Mianownik мн.</th><th>указат.</th><th>прош.</th></tr>
      ${ROD_M.map(r => `<tr><td class="c">${r[0]}</td><td class="dim sm">${r[1]}</td><td class="g">${r[2]}</td><td class="g">${r[3]}</td><td class="g flow">${r[4]}</td><td class="w">${r[5]}</td><td class="w">${r[6]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>m2 - класс грамматический, а не только биологический.</b> Мужские названия животных обычно относятся к m2. К этой же модели лексически присоединяются некоторые неживые слова и смысловые серии: <span class="pl">palę papierosa · jem hamburgera · tańczę poloneza · kupiłem opla · zjadłem banana</span>. Тенденции есть, но полностью надёжного списка нет. Если мужское существительное не относится к m1, Biernik единственного помогает отличить m2 от m3: совпадение с Dopełniacz указывает на m2, с Mianownik - на m3. У части слов норма колеблется: <span class="pl">mam laptop</span> и разговорное <span class="pl">mam laptopa</span> оба встречаются.</div>

    <h3>Три опорных слова для главных различий</h3>
    <p class="lead">По тройке <span class="pl">student · pies · telefon</span> легко проверить Biernik и согласование. Остальные падежные окончания и формы Mianownik множественного нужно сверять по таблицам склонения.</p>
    <div class="scroll"><table class="vt">
      <tr><th>m1 · student</th><th>m2 · pies</th><th>m3 · telefon</th><th>что показывает</th></tr>
      ${ROD_TEST.map(r => `<tr><td class="w">${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="dim sm flow">${r[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Род расходится с русским</h3>
    <p class="lead">Короткий список, но бьёт больно: род тянет за собой прилагательное, указательное и всю парадигму.</p>
    <div class="scroll"><table>
      <tr><th>слово</th><th>род</th><th>по-русски</th></tr>
      ${ROD_DIFF.map(r => `<tr><td class="w">${r[0]}</td><td class="c">${r[1]}</td><td class="dim">${r[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Проверка.</b> <span class="pl">ten problem</span>, не «ta problema». <span class="pl">ta metoda</span>, не «ten metod». Ошибка в роде здесь не одиночная - за ней сразу идут <span class="pl">tego problemu, tą metodą</span> и так далее по всей парадигме.</div>

    <h3>Подводные камни</h3>
    <ol class="pit">
      <li><b>Часть мужских названий лиц оканчивается на -a.</b> <span class="pl">mężczyzna, kolega, kierowca, turysta, poeta, artysta</span> в единственном склоняются по модели на <span class="pl">-a</span>, но согласуются как мужские: <span class="pl">ten dobry kolega</span>. Во множественном это m1: <span class="pl">ci dobrzy koledzy</span>.</li>
      <li><b>Одушевлённость и m1 - разные вещи.</b> <span class="pl">Pies</span> всегда относится к m2. В Biernik единственного его форма совпадает с m1 (<span class="pl">widzę psa</span>), а в Biernik множественного и согласовании - с немужско-личной моделью (<span class="pl">widzę psy · te psy były</span>). Совпадение форм меняется, сам род не меняется.</li>
      <li><b>Достаточно одного мужчины.</b> <span class="pl">Anna, Ewa i Piotr przyszli</span> - вся группа становится мужско-личной, даже если мужчина один из десяти. Без него - <span class="pl">przyszły</span>.</li>
      <li><b>dzieci - не m1, хотя это люди.</b> <span class="pl">te dzieci, dzieci były, widzę dzieci</span>. То же с <span class="pl">niemowlęta</span> и вообще со всем средним родом.</li>
      <li><b>У pluralia tantum нет формы единственного числа.</b> Для речи важен тип согласования во множественном. <span class="pl">Drzwi, spodnie, okulary, nożyczki, urodziny, wakacje, pieniądze</span> согласуются как немужско-личные: <span class="pl">te drzwi były otwarte</span>. <span class="pl">Rodzice</span> и <span class="pl">ludzie</span> не относятся к pluralia tantum: у них есть <span class="pl">rodzic</span> и <span class="pl">człowiek</span>. У <span class="pl">państwo</span> согласование зависит от значения: <span class="pl">państwo było</span> о государстве, но <span class="pl">państwo Kowalscy przyszli</span> о семье.</li>
      <li><b>Не любое слово на -um среднего рода.</b> Средние заимствования типа <span class="pl">muzeum, centrum, forum, akwarium</span> в единственном не склоняются: <span class="pl">w muzeum, do muzeum</span>. Во множественном они склоняются: <span class="pl">muzea, muzeów, w muzeach</span>. Но <span class="pl">ten album, kostium, rum</span> - мужские и склоняемые: <span class="pl">z albumu, w kostiumie, bez rumu</span>.</li>
    </ol>
  </div>${topicPracticeHTML(ROD_PRACTICE, "gender")}`;
}

function renderAlt(){
  $("#s-alt").innerHTML = `<div class="panel">
    <h2>Чередования: сводная карта</h2>
    <p class="term">по-польски: <span class="pl">oboczności</span></p>
    <p class="lead">В формах слова грамматическое значение обычно передаёт окончание, а основа иногда получает другой вариант. Чередование - это смена звука или появление и исчезновение звука внутри вариантов основы: <span class="pl">róg → rogu</span> содержит <span class="pl">ó ↔ o</span>, а <span class="pl">król → królu</span> сохраняет основу <span class="pl">król-</span>.</p>
    <div class="tip"><b>Не применяй чередование автоматически.</b> Карта показывает частые модели, но не превращает их в правило для каждого слова. Сначала выбери падеж, число или лицо, затем вспомни форму конкретного слова: <span class="pl">Polak → Polacy</span>, но <span class="pl">Polaka</span>; <span class="pl">stół → stołu</span>, но <span class="pl">król → króla</span>.</div>

    <h3>Гласные</h3>
    <div class="scroll"><table class="vt">
      <tr><th>чередование</th><th>где встречается</th><th>примеры</th></tr>
      <tr><td class="c">ó ↔ o</td><td class="flow">при склонении существительных; в форме <span class="pl">on</span> прошедшего времени у части глаголов</td><td class="w flow">róg → rogu · stół → stołu · móc → mógł, но mogła · nieść → niósł, но niosła</td></tr>
      <tr><td class="c">ą ↔ ę</td><td class="flow">при склонении существительных и в отдельных глагольных формах</td><td class="w flow">mąż → męża · ząb → zęby · zacząć → zaczęła</td></tr>
      <tr><td class="c">e ↔ a</td><td class="flow">в прошедшем времени у части глаголов на <span class="pl">-eć</span>: <span class="pl">a</span> в единственном и немужско-личном множественном, <span class="pl">e</span> в мужско-личном множественном</td><td class="w flow">musieć → musiał · musiała · musiały, но musieli</td></tr>
      <tr><td class="c">e ↔ ∅</td><td class="flow">беглая гласная: в одних формах <span class="pl">e</span> есть, в других отсутствует</td><td class="w flow">pies → psa · sen → snu · Marek → Marka</td></tr>
    </table></div>

    <h3>Согласные в Miejscownik на -e</h3>
    <p class="lead">В записи <span class="pl">wodzi-e, sklepi-e, nosi-e</span> буква <span class="pl">i</span> показывает мягкость согласной и относится к варианту основы; падежное окончание здесь <span class="pl">-e</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>чередование основы</th><th>примеры</th></tr>
      <tr><td class="c">t → ci · d → dzi · st → ści</td><td class="w flow">brat → bracie · woda → wodzie · miasto → mieście</td></tr>
      <tr><td class="c">sł → śl · ł → l · r → rz</td><td class="w flow">krzesło → krześle · szkoła → szkole · teatr → teatrze</td></tr>
      <tr><td class="c">k → c · g → dz · ch → sz</td><td class="w flow">apteka → aptece · droga → drodze · mucha → musze</td></tr>
      <tr><td class="c">n → ni · b/p/w/m/f → bi/pi/wi/mi/fi · s/z → si/zi</td><td class="w flow">okno → oknie · sklep → sklepie · nos → nosie</td></tr>
    </table></div>

    <h3>Согласные в других формах</h3>
    <div class="scroll"><table class="vt">
      <tr><th>где</th><th>чередование основы</th><th>примеры</th></tr>
      <tr><td class="flow">Mianownik мужско-личного множественного</td><td class="c">k → c · t → ci</td><td class="w flow">Polak → Polacy · student → studenci</td></tr>
      <tr><td class="flow">настоящее или простое будущее: формы <span class="pl">ja / ty</span></td><td class="c">s → sz · g → ż · r → rz · d → dzi</td><td class="w flow">pisać → piszę / piszesz · mogę / możesz · biorę / bierzesz · jadę / jedziesz</td></tr>
      <tr><td class="flow">II спряжение: формы <span class="pl">ja / ty</span></td><td class="c">si → sz · zi → ż · ci → c · dzi → dz</td><td class="w flow">proszę / prosisz · wożę / wozisz · płacę / płacisz · chodzę / chodzisz</td></tr>
    </table></div>
    <div class="tip"><b>Глагольную форму не строй по одной букве.</b> Распределение вариантов основы зависит от модели глагола. Учи вместе формы <span class="pl">ja, ty, oni</span>: <span class="pl">piszę, piszesz, piszą</span>; <span class="pl">jadę, jedziesz, jadą</span>.</div>

    <h3>Где смотреть подробности</h3>
    <ul class="related-links">
      <li><a href="#s-cases/miej/sg/~чередования-перед-e">Miejscownik: согласные перед -e</a> - полная таблица и развилка <span class="pl">-e / -u</span>.</li>
      <li><a href="#s-cases/mian/pl">Mianownik множественного</a> - мужско-личные формы <span class="pl">Polak → Polacy, student → studenci</span>.</li>
      <li><a href="#s-verbs/conj/~чередования-в-основе">Спряжения: изменения основы</a> - <span class="pl">pisać → piszę, móc → możesz</span> и другие модели.</li>
      <li><a href="#s-verbs/czasy/~чередования-в-прошедшем">Прошедшее время</a> - <span class="pl">musiał, zaczęła, mógł</span>.</li>
    </ul>
  </div>${topicPracticeHTML(ALT_PRACTICE, "alternation")}`;
}

function renderAlpha(){
  $("#s-alpha").innerHTML = `<div class="panel">
    <h2>Алфавит и произношение</h2>
    <p class="term">по-польски: <span class="pl">alfabet i wymowa</span></p>
    <p class="lead">В польском алфавите 32 буквы, среди них девять с диакритическими знаками. Кроме отдельных букв, письмо использует семь диграфов и триграф <span class="pl">dzi</span>.</p>
    <div class="tip"><b>Q, V и X не входят в основной польский алфавит, но встречаются в тексте.</b> В освоенных заимствованиях им часто соответствуют <span class="pl">kw, w, ks</span>: <span class="pl">kwadrat · akwarium · likwidacja</span> · <span class="pl">wideo · willa · wiza</span> · <span class="pl">tekst · maksimum · ekspres</span>. В иностранных именах и названиях исходные буквы сохраняются: <span class="pl">Volvo, Quentin Tarantino, Xavier</span>. Варианты <span class="pl">quiz</span> и <span class="pl">kwiz</span> нормативны, первый употребляется чаще.</div>

    <h3>Обычные буквы - на что обратить внимание</h3>
    <p class="lead">Русские подсказки ниже приблизительны. Для звуков без точного русского соответствия в таблицах букв и сочетаний дана запись IPA.</p>
    ${ngrid(ABASE.map(a => [a[0], a[1]]))}
    <div class="tip"><b>Не переноси русскую редукцию гласных.</b> Безударные <span class="pl">a, e, o</span> остаются отчётливыми: в польских <span class="pl">kobieta, telefon</span> безударное <span class="pl">o</span> не превращается в русское «а».</div>

    <h3>Девять особых букв</h3>
    <div class="scroll"><table class="vt">
      <tr><th>буква</th><th>IPA</th><th>ориентир</th><th>как произносится</th><th>примеры</th></tr>
      ${ADIAC.map(a => `<tr><td class="g" style="font-size:var(--fs-h2)">${a[0]}</td><td class="c">${a[1]}</td><td class="dim">${a[2]}</td><td>${a[3]}</td><td class="w">${a[4]}</td></tr>`).join("")}
    </table></div>

    <h3>Диграфы и частые сочетания</h3>
    <p class="lead">Диграф состоит из двух букв и обозначает один звук. <span class="pl">dzi</span> состоит из трёх букв, а <span class="pl">szcz</span> распадается на два диграфа и два звука.</p>
    <div class="scroll"><table class="vt">
      <tr><th>диграф</th><th>IPA</th><th>ориентир</th><th>примеры</th></tr>
      ${DIGR.map(d => `<tr><td class="g" style="font-size:var(--fs-lead)">${d[0]}</td><td class="c">${d[1]}</td><td class="dim">${d[2]}</td><td class="w">${d[3]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll"><table class="vt gap">
      <tr><th>запись</th><th>тип</th><th>IPA</th><th>как читать</th><th>примеры</th></tr>
      ${LETTER_GROUPS.map(d => `<tr><td class="g" style="font-size:var(--fs-lead)">${d[0]}</td><td>${d[1]}</td><td class="c">${d[2]}</td><td class="dim">${d[3]}</td><td class="w">${d[4]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Буква <span class="pl">ż</span> и диграф <span class="pl">rz</span> обозначают один звук.</b> В отдельных словах, например <span class="pl">marznąć</span>, <span class="pl">r</span> и <span class="pl">z</span> произносятся раздельно.</div>
    <div class="tip"><b><span class="pl">szcz</span> и <span class="pl">ść</span> обозначают по два звука.</b> В <span class="pl">szcz</span> оба твёрдые: <span class="pl">[ʂt͡ʂ]</span>. В <span class="pl">ść</span> оба мягкие: <span class="pl">[ɕt͡ɕ]</span>. Русское щ похоже только на первый мягкий звук <span class="pl">ś [ɕ]</span>, но обычно дольше него. В слове <span class="pl">szczęście</span> начало твёрдое, а буквы <span class="pl">ści</span> перед <span class="pl">e</span> ближе к концу передают два мягких звука.</div>

    <h3>Две записи мягкой согласной</h3>
    <p class="lead">Перед согласной и на конце слова мягкость обозначается диакритикой: <span class="pl">ś, ć, ź, ń, dź</span>. Перед другой гласной пишется <span class="pl">i</span>: в <span class="pl">siostra</span> оно только обозначает мягкость и отдельного слога не образует. Если следующим звуком служит само <span class="pl">i</span>, оно одновременно является гласной и смягчает согласную: <span class="pl">siwy</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>запись</th><th>перед согласной / в конце</th><th>i перед другой гласной</th><th>i как гласная</th></tr>
      ${PALAT.map(p => `<tr><td class="c">${p[0]}</td><td class="w">${p[1]}</td><td class="w">${p[2]}</td><td class="w">${p[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Носовые ą / ę: как реально звучат</h3>
    <p class="lead">У букв <span class="pl">ą</span> и <span class="pl">ę</span> нет одного неизменного чтения. Обычно слышны два последовательных элемента, а точная реализация зависит от следующего звука и позиции в слове.</p>
    <div class="scroll"><table class="vt">
      <tr><th>позиция</th><th>звучит как</th><th>примеры</th></tr>
      ${NASAL.map(n => `<tr><td>${n[0]}</td><td class="c">${n[1]}</td><td class="w">${n[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Не дописывай <span class="pl">n</span> или <span class="pl">ń</span> по слуху.</b> Носовая согласная в произношении уже входит в позиционную реализацию одной буквы <span class="pl">ą</span> или <span class="pl">ę</span>. Пиши <span class="pl">dziękuję, ręka, zęby</span>, а не <span class="pl">*dzienkuję, *renka, *zemby</span>.</div>
    <div class="tip"><b>Мост для русскоязычных.</b> В некоторых родственных словах польским <span class="pl">ą / ę</span> соответствуют русские «у» (<span class="pl">ręka</span> - рука, <span class="pl">mąka</span> - мука, <span class="pl">ząb</span> - зуб) или «я» (<span class="pl">pięć</span> - пять, <span class="pl">mięso</span> - мясо). Запоминай эти пары целиком.</div>

    <h3>Частые ловушки русской орфографии</h3>
    <p class="lead">Похожие слова и окончания помогают узнать смысл, но русское написание нельзя переносить буква за буквой.</p>
    <div class="scroll"><table class="vt">
      <tr><th>ловушка</th><th>по-польски</th><th>неверный перенос</th><th>как запомнить</th></tr>
      <tr><td>интернациональные слова на <span class="pl">-ция / -сия / -зия</span></td><td class="w"><span class="pl">informacja, dyskusja, wizja, telewizja</span></td><td class="w"><span class="pl">*informacia, *diskussia, *televisia</span></td><td>В частых польских соответствиях пишутся модели <span class="pl">-cja, -sja, -zja</span>.</td></tr>
      <tr><td>русское окончание прилагательного</td><td class="w"><span class="pl">dobry, nowy, stary</span></td><td class="w"><span class="pl">*dobryj, *nowyj, *staryj</span></td><td>В обычной полной форме именительного мужского рода прилагательное заканчивается на <span class="pl">-y</span> или <span class="pl">-i</span>; отдельная <span class="pl">j</span> не добавляется.</td></tr>
      <tr><td>мягкость русского <span class="pl">л</span></td><td class="w"><span class="pl">lekarz, lampa, lato</span></td><td class="w"><span class="pl">*liekarz, *liampa, *liato</span></td><td>Польская буква <span class="pl">l</span> уже обозначает свой согласный; не вставляй после неё <span class="pl">i</span> по русской модели.</td></tr>
    </table></div>
    <div class="tip"><b>Это частотные соответствия, а не способ переделать любое русское слово.</b> Если польское слово тебе незнакомо, проверь его по словарю: таблица защищает от переноса написания в уже известных родственных словах.</div>

    <h3>Звонкие и глухие</h3>
    <p class="lead">Механизм оглушения и озвончения знаком по русскому, но набор польских звуков шире. Написание сохраняет исходную согласную, а произношение меняется в зависимости от соседних звуков.</p>
    <div class="scroll"><table class="vt">
      <tr><th>звонкий</th><th>глухой</th><th>пример</th></tr>
      ${DZW_PARY.map(d => `<tr><td class="c">${d[0]}</td><td class="c">${d[1]}</td><td class="w">${d[2]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll"><table class="vt gap">
      <tr><th>где</th><th>что происходит</th><th>примеры</th></tr>
      ${DZW_RULES.map(d => `<tr><td class="w">${d[0]}</td><td class="dim">${d[1]}</td><td class="g flow">${d[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>prz-, trz-, krz- звучат как [пш-], [тш-], [кш-].</b> После глухой согласной <span class="pl">rz</span> оглушается в <span class="pl">sz</span>: <span class="pl">przepraszam</span> [пшепрашам] · <span class="pl">przez</span> [пшес] · <span class="pl">trzy</span> [тшы] · <span class="pl">krzesło</span> [кшэсўо] · <span class="pl">chrzan</span> [хшан]. Эти сочетания встречаются во многих частотных словах.</div>
    <div class="tip"><b>Русский даёт полезную опору.</b> «Хлеб» → [хлеп], «лодка» → [лотка], «сделать» → [зделать] показывают оглушение в конце слова и уподобление соседних согласных по звонкости. В польском важно дополнительно выучить пары <span class="pl">ż / sz, ź / ś, dż / cz, dź / ć</span> и не переносить изменение произношения на письмо: пишем <span class="pl">chleb, nóż, weź</span>, даже когда слышим глухой звук.</div>

    <h3>Ударение</h3>
    <p class="term">по-польски: <span class="pl">akcent</span></p>
    <p><b>Основное правило.</b> Ударение обычно падает на предпоследний слог: <span class="pl">${akcent("Polska",["Pol","ska"],2)}, ${akcent("Warszawa",["War","sza","wa"],2)}, ${akcent("kobieta",["ko","bie","ta"],2)}, ${akcent("dobrze",["do","brze"],2)}</span>. Большинство базовых слов следует этой модели; частотные исключения собраны ниже.</p>
    <div class="scroll"><table class="vt">
      <tr><th>случай</th><th>ударение</th><th>примеры</th></tr>
      ${STRESS_EXC.map(s => `<tr><td>${s[0]}</td><td class="c">${s[1]}</td><td class="w">${s[2]}</td></tr>`).join("")}
    </table></div>

    <h3>Правописание: ch или h</h3>
    <div class="scroll"><table class="vt">
      <tr><th>буква</th><th>когда</th><th>примеры</th></tr>
      ${ORTHO_CH.map(o => `<tr><td class="c">${o[0]}</td><td>${o[1]}</td><td class="w">${o[2]}</td></tr>`).join("")}
    </table></div>

    <h3>Правописание: rz или ż</h3>
    <div class="scroll"><table class="vt">
      <tr><th>буква</th><th>когда</th><th>примеры</th></tr>
      ${ORTHO_RZ.map(o => `<tr><td class="c">${o[0]}</td><td>${o[1]}</td><td class="w">${o[2]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Пары <span class="pl">rzeka - река</span> и <span class="pl">morze - море</span> помогают запомнить написание этих слов. Для проверки <span class="pl">rz</span> используй польские чередования и позиции из таблицы.</p>

    <h3>Правописание: u или ó</h3>
    <div class="scroll"><table class="vt">
      <tr><th>буква</th><th>когда</th><th>примеры</th></tr>
      ${ORTHO_U.map(o => `<tr><td class="c">${o[0]}</td><td>${o[1]}</td><td class="w">${o[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Проверка родственным словом.</b> В установившихся чередованиях <span class="pl">ó</span> соответствует <span class="pl">o, e</span> или <span class="pl">a</span>: <span class="pl">mróz → mrozu, siódmy → siedem, wrócić → wracać</span>. Если написание или чередование вызывает сомнения, проверь слово по словарю.</div>
    <div class="tip"><b>Одинаково звучит, по-разному пишется.</b> Значение различает слова и формы с <span class="pl">u / ó</span>: <span class="pl">Bóg</span> «Бог», <span class="pl">Bug</span> «Буг», <span class="pl">buk</span> «бук»; <span class="pl">lód</span> «лёд», <span class="pl">lud</span> «народ», <span class="pl">lut</span> «припой»; <span class="pl">bród</span> «брод», <span class="pl">brud</span> «грязь».</div>

    <h3>Прописная буква</h3>
    <p class="lead">С 1 января 2026 года часть правил изменилась - ниже действующая норма. Для русскоязычного ученика особенно важны названия жителей, объектов городского пространства и вежливые обращения.</p>
    <div class="scroll"><table class="vt">
      <tr><th>с большой</th><th>примеры</th></tr>
      ${WIELKA_D.map(w => `<tr><td class="w flow">${w[0]}</td><td class="g flow">${w[1]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll"><table class="vt gap">
      <tr><th>с маленькой</th><th>примеры</th></tr>
      ${WIELKA_M.map(w => `<tr><td class="w flow">${w[0]}</td><td class="g flow">${w[1]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Главная ловушка: <span class="pl">Polak</span> с большой, <span class="pl">polski</span> и <span class="pl">po polsku</span> с маленькой.</b> В русском «поляк» с маленькой, «польский» тоже - то есть расходится только существительное. <span class="pl">Jestem Polakiem, mówię po polsku</span>: в одной фразе обе буквы разные.</div>
    <div class="tip"><b>Что изменилось с 1 января 2026.</b> Жители городов, районов и деревень теперь пишутся <b>с большой</b>: <span class="pl">Warszawianin, Mokotowianin, Zakopianin</span> - раньше было с маленькой. Родовое слово в названиях городских объектов тоже поднялось: <span class="pl">Plac Zbawiciela, Aleja Róż, Park Kościuszki</span>. Единственное исключение - <span class="pl">ulica</span>, она осталась строчной: <span class="pl">ulica Długa</span>. В книгах и вывесках, изданных раньше, встретится старое написание.</div>
    <div class="tip"><b><span class="pl">Pan / Pani / Państwo</span> пишутся с большой при прямом письменном обращении к адресату.</b> <span class="pl">Szanowna Pani, dziękuję Pani za wiadomość</span> выражает вежливость. В обычном повествовании нужна строчная: <span class="pl">ten pan czeka od godziny</span>. То же относится к <span class="pl">Ty, Ciebie, Tobie, Wasz</span> в вежливой переписке. В общей инструкции читателям допустима строчная буква.</div>
  </div>${topicPracticeHTML(ALPHA_PRACTICE, "alphabet")}`;
}

let curCase = "mian", curNum = "sg";
const NUMS = [["sg","единственное"],["pl","множественное"]];

function renderNumTog(){
  $("#numtog").innerHTML = NUMS.map(([n, label]) =>
    `<button type="button" data-n="${n}" aria-pressed="${n===curNum}">${label}</button>`).join("");
}
function renderChips(){
  $("#chips").innerHTML = `<button class="chip" data-c="sciaga" aria-pressed="true">
      <span class="cp">Ściąga</span><span class="cr">все падежи</span></button>` + CASES.map(c =>
    `<button class="chip" data-c="${c.id}" aria-pressed="false">
      <span class="cp">${c.name}</span><span class="cr">${c.ru}</span></button>`).join("");
}
function caseGridCell(cell){
  const [f, note] = Array.isArray(cell) ? cell : [cell, ""];
  return `<td class="w"><span class="to">${form(f)}</span>${note ? `<span class="sub">${note}</span>` : ""}</td>`;
}
function caseGridHTML(num){
  const g = CASE_GRID[num];
  return `
    <h2 class="pl">Ściąga</h2>
    <p class="term">по-польски: <span class="pl">przypadki · liczba ${num === "sg" ? "pojedyncza" : "mnoga"}</span></p>
    <p class="lead">Все падежи на одном экране: ${num === "sg" ? "единственное" : "множественное"} число. Строка - падеж, столбец - тип слова. Найди столбец своего слова и возьми окончание из нужной строки.</p>
    <div class="scroll"><table class="vt">
      <tr><th>падеж</th>${g.cols.map(c => `<th>${c[0]}<span class="sub">${c[1]}</span></th>`).join("")}</tr>
      ${g.rows.map(r => `<tr><td><span class="pl">${r[0]}</span><span class="sub">${r[1]}</span></td>${r.slice(2).map(caseGridCell).join("")}</tr>`).join("")}
    </table></div>
    <div class="legend"><span><i class="l1">окончание</i></span><span><i class="l2">чередование в основе</i></span><span>основа - чёрным</span></div>
    ${g.tips.map(t => `<div class="tip">${t}</div>`).join("")}`;
}
function casePanelHTML(c, num){
  const rows = num === "sg" ? c.sg : c.pl;
  const curNum = num;
  return `
    <h2 class="pl">${c.name}</h2>
    <p class="lead">${c.ru} · ${c.id === "woł" ? "обращение" : "вопросы"}: <span class="pl">${c.q}</span></p>
    <h3>Когда нужен</h3><ul>${c.use.map(u => `<li>${u}</li>`).join("")}</ul>
    <h3>Предлоги</h3><p class="pl">${c.preps}</p>
    <h3>Окончания существительных</h3>
    ${board(rows)}
    ${curNum === "pl" && PLX[c.id] ? PLX[c.id] : ""}
    ${c.agree?`<h3>Вся группа целиком</h3>
      <p class="lead">Прилагательное и указательное меняются вместе с существительным.</p>
      <table><tr><th>именительный</th><th>${c.ru.toLowerCase()}</th></tr>
      ${c.agree.map(a => `<tr><td class="w">${a[0]}</td><td class="g">${a[1]}</td></tr>`).join("")}</table>`:""}
    ${c.alt?`<h3>Чередования перед -e</h3><div class="scroll"><table><tr><th>было</th><th>стало</th><th>пример</th></tr>
      ${c.alt.map(a => `<tr><td class="c">${a[0]}</td><td class="c">${a[1]}</td><td class="w">${a[2]}</td></tr>`).join("")}</table></div>`:""}
    ${c.exc?`<h3>Исключения и особые формы</h3><table>
      ${c.exc.map(e => `<tr><td class="w" style="width:34%">${e[0]}</td><td class="g" style="width:33%">${e[1]}</td><td class="dim sm">${e[2]||""}</td></tr>`).join("")}</table>`:""}
    ${c.pit?`<h3>Подводные камни</h3><ol class="pit">${c.pit.map(x => `<li>${x}</li>`).join("")}</ol>`:""}
    ${c.sent?`<h3>Примеры в предложениях</h3><ul class="sent">${c.sent.map(x => `<li><span class="p">${x[0]}</span><span class="r">${x[1]}</span></li>`).join("")}</ul>`:""}
    <h3>Итог по падежу</h3>
    <div class="tip">${c.trap}</div>`;
}

function exerciseAnswersAttr(answers){
  return encodeURIComponent(JSON.stringify(answers));
}
function exerciseControlHTML(control, key){
  const answers = exerciseAnswersAttr(control.answers);
  const label = control.label || "Ответ";
  if(control.options){
    return `<span class="exercise-field"><select class="exercise-control" data-key="${key}" data-answers="${answers}" aria-label="${label}">
      <option value="">выбрать</option>${control.options.map(option => `<option value="${option}">${option}</option>`).join("")}
    </select></span>`;
  }
  const width = Math.max(5, Math.min(16, Math.max(...control.answers.map(answer => answer.length)) + 2));
  return `<span class="exercise-field"><input class="exercise-control" data-key="${key}" data-answers="${answers}"
    aria-label="${label}" autocomplete="off" autocapitalize="none" spellcheck="false" size="${width}">
    ${control.hint ? `<span class="exercise-lemma" aria-hidden="true">(${control.hint})</span>` : ""}</span>`;
}
function exerciseTaskHTML(task, number, testMode = false){
  let body;
  if(task.passage){
    body = `<p class="exercise-sentence exercise-passage">${task.passage.map(part => typeof part === "string"
      ? part : exerciseControlHTML(part, `${task.id}-${part.key}`)).join("")}</p>`;
  }else{
    const control = exerciseControlHTML(task, task.id);
    const question = task.prompt.includes("___")
      ? task.prompt.replace("___", control)
      : `${task.prompt} ${control}`;
    body = `<p class="exercise-sentence">${question}</p>`;
  }
  return `<fieldset class="exercise-item" data-exercise-id="${task.id}">
    <legend><span>${number}</span>${task.passage ? task.prompt : "Выберите или впишите форму"}</legend>
    ${body}
    <div class="exercise-feedback" role="status" aria-live="polite" hidden></div>
    ${testMode ? "" : `<div class="exercise-item-actions">
      <button type="button" class="exercise-button" data-action="check-item">Проверить</button>
      <button type="button" class="exercise-link" data-action="reveal-item">Показать ответ</button>
    </div>`}
    <p class="exercise-explanation" hidden>${task.explanation}</p>
  </fieldset>`;
}
function practiceAnswerCount(practice){
  return practice.tasks.reduce((total, task) => total + (task.passage
    ? task.passage.filter(part => typeof part !== "string").length : 1), 0);
}
function casePracticeHTML(practice, on = false){
  return `<section class="practice panel content-variant case-practice-variant${on ? " on" : ""}" data-case="${practice.id}">
    <div class="practice-heading">
      <div><p class="practice-kicker">Практика · ${practice.tasks.length} заданий · ${practiceAnswerCount(practice)} пропусков</p><h2>${practice.title}</h2></div>
      <div class="exercise-progress" aria-live="polite">0 из ${practice.tasks.length} заданий</div>
    </div>
    <p class="lead">${practice.lead}</p>
    <div class="exercise-list">${practice.tasks.map((task, index) => exerciseTaskHTML(task, index + 1)).join("")}</div>
    <div class="practice-actions"><button type="button" class="exercise-link" data-action="reset-practice">Начать заново</button></div>
  </section>`;
}
function topicPracticeHTML(practice, topic){
  return `<section class="practice panel ${topic}-practice" data-practice="${practice.id}">
    <div class="practice-heading">
      <div><p class="practice-kicker">Практика · ${practice.tasks.length} заданий · ${practiceAnswerCount(practice)} пропусков</p><h2>${practice.title}</h2></div>
      <div class="exercise-progress" aria-live="polite">0 из ${practice.tasks.length} заданий</div>
    </div>
    <p class="lead">${practice.lead}</p>
    <div class="exercise-list">${practice.tasks.map((task, index) => exerciseTaskHTML(task, index + 1)).join("")}</div>
    <div class="practice-actions"><button type="button" class="exercise-link" data-action="reset-practice">Начать заново</button></div>
  </section>`;
}
function exerciseTestHTML(test, id, extraClass = ""){
  return `<section class="practice panel exercise-test ${extraClass}" data-test="${id}">
    <div class="practice-heading">
      <div><p class="practice-kicker">Проверка без подсказок</p><h2>${test.title}</h2></div>
      <output class="test-score" aria-live="polite"></output>
    </div>
    <p class="lead">${test.lead}</p>
    <div class="exercise-list exercise-test-list">${test.tasks.map((task, index) => exerciseTaskHTML(task, index + 1, true)).join("")}</div>
    <div class="practice-actions">
      <button type="button" class="exercise-button" data-action="check-test">Проверить тест</button>
      <button type="button" class="exercise-link" data-action="reset-test">Начать заново</button>
    </div>
  </section>`;
}
function caseTestHTML(){ return exerciseTestHTML(CASE_TEST, "cases", "case-test"); }
function renderCasePractice(){
  const practice = CASE_PRACTICE.find(item => item.id === curCase) || CASE_PRACTICE[0];
  $("#casePractice").innerHTML = casePracticeHTML(practice, true);
  $("#caseTest").innerHTML = caseTestHTML();
}
function renderCase(){
  $("#casePanel").innerHTML = casePanelHTML(CASES.find(x => x.id === curCase), curNum);
  linkHeadings($("#casePanel"));
  renderCasePractice();
}

function akcent(word, syllables, fromEnd){
  if(syllables.join("") !== word)
    throw new Error(`akcent: "${syllables.join("-")}" не складывается в "${word}"`);
  const index = syllables.length - fromEnd;
  if(index < 0)
    throw new Error(`akcent: в слове "${word}" ${syllables.length} слога, ударение не может быть ${fromEnd}-м от конца`);
  return syllables.map((part, i) => i === index ? part.toLocaleUpperCase("pl") : part).join("-");
}

function vform(f, kon, i){
  const refl = / się$/.test(f);
  const w = refl ? f.slice(0, -4) : f;
  const list = (KEND[kon] || [])[i] || [];
  const end = list.find(e => w.length > e.length && w.endsWith(e));
  const body = end
    ? `<span class="stem">${w.slice(0, w.length - end.length)}</span><span class="fin">${end}</span>`
    : `<span class="stem">${w}</span>`;
  return body + (refl ? `<span class="from"> się</span>` : "");
}
function konTable(c){
  return `<div class="scroll"><table class="vt">
    <tr><th>глагол</th>${PERS.map(p => `<th>${p}</th>`).join("")}<th>основа</th></tr>
    ${c.verbs.map(v => `<tr>
      <td class="w">${v[0]}<span class="tr">${v[1]}</span></td>
      ${v[2].map((f,i) => `<td class="f">${vform(f, c.n, i)}</td>`).join("")}
      <td class="note">${v[3] || ""}</td>
    </tr>`).join("")}
  </table></div>`;
}
let curV = "conj";

function vConj(){
  return `<div class="panel">
    <h2>Четыре спряжения</h2>
    <p class="term">по-польски: <span class="pl">koniugacja · czas teraźniejszy</span></p>
    <p class="lead">Тип определяется парой форм «я» и «ты»: <span class="pl">-ę/-esz</span>, <span class="pl">-ę/-isz</span> или <span class="pl">-ę/-ysz</span>, <span class="pl">-am/-asz</span>, <span class="pl">-em/-esz</span>. Особые формы третьего лица множественного числа запоминай отдельно.</p>
    <div class="tip"><b>Одной формы «ты» не хватает.</b> I и IV спряжения дают одинаковое <span class="pl">-esz</span>: <span class="pl">piszesz</span> и <span class="pl">jesz</span>. Различает их «я»: <span class="pl">piszę</span> против <span class="pl">jem</span>. Поэтому смотреть надо на пару. «Я» кончается на <span class="pl">-ę</span> у I и II, на <span class="pl">-am</span> у III (это большая продуктивная группа, а не исключения) и на <span class="pl">-em</span> у IV - там пять базовых глаголов и их приставочные производные.</div>

    <h3>Сводка окончаний</h3>
    <div class="scroll"><table>
      <tr><th></th><th>I<span class="tr">-ę / -esz</span></th><th>II<span class="tr">-ę / -isz, -ysz</span></th><th>III<span class="tr">-am / -asz</span></th><th>IV<span class="tr">-em / -esz</span></th></tr>
      ${PERS.map((p,i) => `<tr><td class="dim" style="width:96px">${p}</td>${
        ["I","II","III","IV"].map(k => `<td class="c">-${KEND[k][i].join(" / -")}</td>`).join("")}</tr>`).join("")}
    </table></div>

    <h3>Как определить спряжение по инфинитиву</h3>
    ${KON.map(c => `<p><span class="kbadge">${c.n}</span> ${c.find}</p>`).join("")}
    <div class="tip"><b>Приём для -ać и -eć.</b> Переведи глагол на русский и поставь в форму «ты». Слышишь <b>-ае-</b> (чит<b>ае</b>шь) → III: <span class="pl">czytasz</span>. Слышишь <b>-и-</b> (сто<b>и</b>шь) → II: <span class="pl">stoisz</span>. Слышишь <b>-е-</b> (п<b>и</b>ш<b>е</b>шь) → I: <span class="pl">piszesz</span>. Используй это как подсказку для этих примеров. Даже у похожих слов возможны расхождения: «умеешь» - <span class="pl">umiesz</span>, а по паре <span class="pl">umiem, umiesz</span> видно IV спряжение.</div>

    <h3>Правило бабочки</h3>
    <p class="lead">У многих глаголов формы настоящего времени удобно объединить в две группы. Маленькое крыло - <b>ja</b> и <b>oni</b>, большое - <b>ty, on, my, wy</b>. У некоторых глаголов форму <span class="pl">oni</span> нужно запомнить отдельно: <span class="pl">jem, jesz, jedzą</span> и <span class="pl">wiem, wiesz, wiedzą</span>. Простое будущее у совершенных глаголов имеет те же личные окончания: <span class="pl">zaniosę, zaniesiesz, zaniosą</span>. Отдельно строятся прошедшее и составное будущее, а <span class="pl">być</span> вне схемы: <span class="pl">jestem</span> идёт с большим крылом, <span class="pl">są</span> остаётся в малом.</p>
    <div class="scroll"><table>
      <tr><th>глагол</th><th>малое крыло · ja, oni</th><th>большое крыло · ty, on, my, wy</th></tr>
      ${MOTYL.map(m => `<tr><td class="w">${m[0]}</td><td class="g">${m[1]}</td><td class="w">${m[2]}</td></tr>`).join("")}
    </table></div>

    ${KON.map(c => `
      <h3>Спряжение ${c.n} · ${c.mark}</h3>
      <p class="lead">${c.who}</p>
      ${konTable(c)}`).join("")}

    <h3>-ować и часть глаголов на -ywać / -iwać → -uj-</h3>
    <p>У большинства глаголов на <b>-ować</b> и у части глаголов на <b>-ywać / -iwać</b> отбрасываем окончание, ставим <b>-uj-</b>, дальше окончания I спряжения.</p>
    <div class="scroll"><table class="vt">
      <tr><th>pracować<span class="tr">работать</span></th>${PERS.map(p => `<th>${p}</th>`).join("")}</tr>
      <tr><td class="note"></td>${["pracuję","pracujesz","pracuje","pracujemy","pracujecie","pracują"].map((f,i) => `<td class="f">${vform(f,"I",i)}</td>`).join("")}</tr>
    </table></div>
    <p class="pl" style="margin-top:10px">kupować → kupuję · studiować → studiuję · gotować → gotuję · dziękować → dziękuję · fotografować → fotografuję · wychowywać → wychowuję · pokazywać → pokazuję · zapisywać → zapisuję</p>
    <div class="tip">Не все глаголы с похожим окончанием идут по этой модели: <span class="pl">bywać → bywam, zdobywać → zdobywam, przeżywać → przeżywam</span>. <span class="pl">chować → chowam, chowasz</span> тоже относится к III спряжению.</div>
    <div class="tip"><b>В <span class="pl">-owywać</span> отбрасывается только <span class="pl">-ywać</span>, <span class="pl">-ow-</span> остаётся.</b> <span class="pl">przygotow|ywać → przygotow|uj|emy</span>. В следующих трёх парах при потере слога получится форма совершенного глагола, то есть будущее время: <span class="pl">przygotować → przygotujemy</span> - «приготовим», а не «готовим». Так же <span class="pl">rozczarowywać → rozczarowuję</span>, но <span class="pl">rozczarować → rozczaruję</span>; <span class="pl">doładowywać → doładowuję</span>, но <span class="pl">doładować → doładuję</span>. В других парах проверяй обе основы: <span class="pl">zachowywać → zachowuję</span>, <span class="pl">zachować → zachowam</span>.</div>
    <div class="tip"><b><span class="pl">-uję</span> и <span class="pl">-uje</span> - разные лица.</b> <span class="pl">ja parkuję</span>, но <span class="pl">on parkuje</span>; <span class="pl">ja kupuję</span>, но <span class="pl">ona kupuje</span>. Без хвостика у <span class="pl">ę</span> форма читается как 3-е лицо.</div>

    <h3>Глаголы на -nąć</h3>
    <p>Настоящее (или простое будущее, если вид совершенный) - по I спряжению: <span class="pl">zamknę, zamkniesz, zamknie, zamkniemy, zamkniecie, zamkną</span>.</p>
    <div class="scroll"><table>
      <tr><th>тип</th><th>прошедшее</th><th>пример</th></tr>
      <tr><td>-ną- остаётся (ą → ę)</td><td class="c">zamknął / zamknęła</td><td class="w">zamknąć, ciągnąć, krzyknąć</td></tr>
      <tr><td>-ną- выпадает</td><td class="c">rósł / rosła / rośli</td><td class="w">rosnąć, marznąć</td></tr>
      <tr><td>две формы</td><td class="c">niknął = nikł</td><td class="w">niknąć, więdnąć; zniknąć → znikł / zniknął</td></tr>
    </table></div>
    <p class="lead">Вид не предсказывает форму: <span class="pl">ciągnąć</span> несовершенный, но <span class="pl">ciągnął</span>; <span class="pl">zniknąć</span> совершенный, но <span class="pl">zniknął</span>. Форму прошедшего времени у таких глаголов нужно запоминать вместе с инфинитивом.</p>

    <h3>Чередования в основе</h3>
    <div class="scroll"><table>
      <tr><th>было</th><th>стало</th><th>где</th></tr>
      ${KALT.map(a => `<tr><td class="c">${a[0]}</td><td class="w">${a[1]}</td><td class="g">${a[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Важно.</b> Таблица показывает частые модели, а не одно правило для всех спряжений. У многих глаголов II спряжения чередование видно в <b>ja</b> и <b>oni</b>: <span class="pl">proszę / proszą</span>, но <span class="pl">prosisz, prosi, prosimy, prosicie</span>. У глаголов I спряжения распределение другое: <span class="pl">piszę, piszesz, piszą</span>; <span class="pl">jadę, jedziesz, jadą</span>. Учи форму <b>ja</b>, форму <b>ty</b> и форму <b>oni</b> как модель конкретного глагола.</div>

    <h3>być - отдельная песня</h3>
    <div class="scroll"><table class="vt">
      <tr><th>być<span class="tr">быть</span></th>${PERS.map(p => `<th>${p}</th>`).join("")}</tr>
      <tr><td class="note">настоящее</td>${["jestem","jesteś","jest","jesteśmy","jesteście","są"].map(f => `<td class="f"><span class="stem">${f}</span></td>`).join("")}</tr>
      <tr><td class="note">будущее</td>${["będę","będziesz","będzie","będziemy","będziecie","będą"].map(f => `<td class="f"><span class="stem">${f}</span></td>`).join("")}</tr>
    </table></div>

    <h3>Модальные</h3>
    <p class="pl">muszę (должен) · mogę (могу) · chcę (хочу) · umiem (умею) · potrafię (в состоянии)</p>
    <p class="lead"><span class="pl">trzeba, można, wolno, warto, należy</span> - безличные, лица не имеют: <span class="pl">trzeba iść, można wejść, nie wolno palić</span>. Прошедшее - с <span class="pl">było</span>: <span class="pl">trzeba było iść</span>. У <span class="pl">należy</span> своя форма: <span class="pl">należało iść</span>.</p>
    <p class="lead" style="margin-top:6px"><span class="pl">powinienem / powinnam</span> - «следует, надо бы». Не спрягается ни по одному из четырёх типов: форма зависит от рода, как в прошедшем времени. Полная парадигма и разбор <span class="pl">musieć / powinien / trzeba</span> - во вкладке «Наклонения».</p>
    <div class="tip"><b>znać или wiedzieć.</b> Критерий не «объект или факт», а конструкция. <span class="pl">znać</span> + существительное или местоимение в Bierniku. Дополнение может обозначать человека, понятие или сведения: <span class="pl">Znam pana Kowalskiego · Znam polski · Znam adres · Znam odpowiedź.</span> Под отрицанием этот Biernik, как обычно, уходит в Dopełniacz: <span class="pl">Nie znam drogi, nie znam adresu.</span> <span class="pl">wiedzieć</span> - с придаточным (<span class="pl">że, gdzie, kiedy, czy</span>) или с <span class="pl">o + Miejscownik</span>: <span class="pl">Wiem, że przyjdzie · Nie wiem, gdzie on jest · Wiem o tym.</span> Об адресе говорят <span class="pl">Znam adres</span> или <span class="pl">Wiem, jaki jest adres</span>. У <span class="pl">wiedzieć</span> возможно и прямое дополнение с общим значением: <span class="pl">Wiem różne rzeczy</span>.</div>
    <div class="tip"><b>Стык: to, coś, nic, wszystko.</b> Эти местоимения формально стоят на месте прямого дополнения, и могут употребляться с <span class="pl">wiedzieć</span>: <span class="pl">Wiem to · Nic nie wiem · Wiem wszystko · Skąd to wiesz?</span> В этих примерах они передают содержание сообщения - «знаю то, что…». Проверка на границе: <span class="pl">Znam tę odpowiedź</span> (ответ назван) - <span class="pl">znać</span>; <span class="pl">Wiem to</span> относится к известному сообщению. О знакомой мелодии можно сказать <span class="pl">Znam to</span>.</div>
  </div>`;
}

function vCzasy(){
  return `<div class="panel">
    <h2>Времена и вид</h2>
    <p class="term">по-польски: <span class="pl">czasy i aspekt</span></p>
    <p class="lead">Времён три, но выбор формы начинается с вида глагола. Сначала вид - потом время.</p>
    <div class="tip"><b>Главное правило.</b> У совершенного вида <b>нет настоящего времени</b>. <span class="pl">zrobię</span> - это «сделаю», а не «делаю». Настоящее возможно только у несовершенного: <span class="pl">robię</span>.</div>

    <h3>Как образуется вид</h3>
    <p class="term">по-польски: <span class="pl">aspekt dokonany i niedokonany</span></p>
    <p class="lead">Список пар ниже проще запоминать, если видеть механизм. Но приставка или суффикс не гарантируют нужную пару: значение и вид всегда проверяй по словарю.</p>
    <div class="scroll"><table class="vt">
      <tr><th>способ</th><th>что делает</th><th>примеры</th></tr>
      ${ASPEKT_JAK.map(a => `<tr><td class="c">${a[0]}</td><td class="dim flow">${a[1]}</td><td class="g flow">${a[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Приставка меняет не только вид.</b> <span class="pl">pisać → napisać</span> - тот же смысл, только законченный. Но <span class="pl">pisać → podpisać</span> (подписать), <span class="pl">przepisać</span> (переписать), <span class="pl">zapisać</span> (записать), <span class="pl">wypisać</span> (выписать) - это уже другие глаголы. Если члены видовой пары различаются приставкой, учи её вместе со словом. Есть и пары без добавления приставки: <span class="pl">kupować → kupić</span>.</div>
    <div class="tip"><b>Цепочка работает в обе стороны.</b> <span class="pl">pisać</span> (несов.) → <span class="pl">podpisać</span> (сов., новое значение) → <span class="pl">podpisywać</span> (несов. от нового значения). В таких цепочках приставка образует совершенный глагол, а суффикс - его несовершенную пару: <span class="pl">czytać → przeczytać</span>, но <span class="pl">czytać → odczytać → odczytywać</span>.</div>

    <h3>Вид не генерируется механически</h3>
    <div class="tip"><b>Запоминай не приставку, а цепочку.</b> Сначала проверь словарную пару: <span class="pl">czytać → przeczytać</span>. Если приставка создаёт новое значение, это уже новое слово: <span class="pl">pisać → podpisać</span>. Для такого совершенного глагола при необходимости учи и вторичный несовершенный: <span class="pl">podpisać → podpisywać</span>. В записи слова полезно держать сразу три пометы: значение, вид и управление.</div>

    <h3>Вид: пары глаголов</h3>
    <div class="scroll"><table>
      <tr><th>несовершенный</th><th>совершенный</th><th>перевод</th></tr>
      ${ASPECT.map(a => `<tr><td class="w">${a[0]}</td><td class="g">${a[1]}</td><td class="dim">${a[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Сидеть, садиться, сесть - три глагола, как и в русском.</b> Состояние и смена положения - разные слова: <span class="pl">siedzieć</span> (сидеть), <span class="pl">siadać</span> (садиться, несов.), <span class="pl">usiąść</span> (сесть, сов.). <span class="pl">Siedzę przy stole</span> - уже сижу. <span class="pl">Codziennie siadam przy stole o ósmej</span> - сажусь каждый день. <span class="pl">Usiadłem przy stole</span> - сел. Так же устроены <span class="pl">leżeć - kłaść się / położyć się</span> и <span class="pl">stać - wstawać / wstać</span>.</div>

    <div class="tip"><b>Поиск и результат.</b> <span class="pl">Szukałem kluczy, ale ich nie znalazłem.</span> Искать и найти обозначают разные действия. Для «находить / найти» видовая пара <span class="pl">znajdować / znaleźć</span>. Так же различаются <span class="pl">pamiętać</span> «помнить» и <span class="pl">zapamiętywać / zapamiętać</span> «запоминать / запомнить».</div>
    <div class="tip">
      <p><b>Практика.</b> Закончи <span class="pl">Wczoraj szukałem kluczy…</span> дважды: в одном рассказе ключи нашлись, в другом их найти не удалось. Затем выбери форму глагола «находить / найти»: <span class="pl">Kiedyś często ___ monety na plaży. Wczoraj ___ na plaży jedną monetę.</span> Используй <span class="pl">znajdowałem</span> и <span class="pl">znalazłem</span>.</p>
      <details><summary>Образцы ответов</summary><p class="pl">Wczoraj szukałem kluczy i w końcu znalazłem je w kurtce. · Wczoraj szukałem kluczy, ale ich nie znalazłem.</p><p><span class="pl">Kiedyś często znajdowałem monety na plaży. Wczoraj znalazłem na plaży jedną monetę.</span> В первой фразе речь о повторявшихся находках, во второй - об одной конкретной находке.</p></details>
    </div>

    <h3>Как выбрать вид</h3>
    <p class="lead">Образовать пару - полдела. Дальше каждый раз надо решать, какую половину брать. Русская интуиция здесь часто помогает, но пары и управление лучше сверять, особенно у приставочных глаголов.</p>
    <div class="scroll"><table class="vt">
      <tr><th>что говорим</th><th>вид</th><th>пример</th></tr>
      ${WYBOR.map(w => `<tr><td class="w flow">${w[0]}</td><td class="c">${w[1]}</td><td class="g flow">${w[2]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll"><table class="vt gap">
      <tr><th>слова-маркеры</th><th>какие</th></tr>
      ${WYBOR_SLOWA.map(w => `<tr><td class="w">${w[0]}</td><td class="g flow">${w[1]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Вид в настоящем времени.</b> Русское «я делаю» нельзя перевести совершенным: <span class="bad">zrobię</span> значит «сделаю». Для действия, которое сейчас идёт, употребляй настоящее время несовершенного вида: <span class="pl">robię, czytam, piszę</span>. Саму просьбу можно выразить формой будущего: <span class="pl">Poproszę o rachunek</span>.</div>
    <div class="tip"><b><span class="pl">przez godzinę</span> и <span class="pl">w godzinę</span> - не одно и то же.</b> <span class="pl">Czytałem przez godzinę</span> - час читал, дочитал или нет, неизвестно. <span class="pl">Przeczytałem to w godzinę</span> - уложился за час и закончил. В русском это тоже две разные конструкции: «читал час» и «прочитал за час». Различие несёт предлог: <span class="pl">przez</span> + Biernik - сколько длилось, <span class="pl">w</span> + Biernik - за какой срок уложился. Сам предлог вид не определяет: <span class="pl">Poczytałem przez godzinę</span> - «я почитал час». Подробнее - «Отрезки времени» во вкладке «Числительные».</div>

    <h3>Сетка: какой вид в каком времени</h3>
    <div class="scroll"><table>
      <tr><th></th><th>несовершенный</th><th>совершенный</th></tr>
      <tr><td>прошедшее</td><td class="w">robiłem</td><td class="g">zrobiłem</td></tr>
      <tr><td>настоящее</td><td class="w">robię</td><td class="dim">нет</td></tr>
      <tr><td>будущее</td><td class="w">będę robić / robił</td><td class="g">zrobię</td></tr>
    </table></div>

    <h3>Прошедшее время</h3>
    <p class="term">по-польски: <span class="pl">czas przeszły</span></p>
    <p>У глаголов типа <span class="pl">robić, czytać</span> убери <b>-ć</b> и добавь <b>-ł-</b> или <b>-l-</b> с окончанием рода и лица. <b>-l-</b> нужен в мужско-личном множественном: <span class="pl">robili, robiliśmy</span>. У других глаголов основа может меняться: <span class="pl">rozumieć → rozumiał, piec → piekł</span>. В единственном числе род есть и в русском («я делал / делала»), польская особенность - родовые формы ещё и в 1-м и 2-м лице множественного: <span class="pl">robiliśmy / robiłyśmy</span>, <span class="pl">robiliście / robiłyście</span>.</p>
    <div class="scroll"><table>
      <tr><th>лицо</th><th>м. род</th><th>ж. род</th><th>ср. род</th></tr>
      ${PAST.map(p => `<tr><td class="dim">${p[0]}</td><td class="w">${p[1]}</td><td class="w">${p[2]}</td><td class="${p[3]==="-"?"none":"w"}">${p[3]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Во множественном форма зависит от подлежащего: <b>мужско-личное</b> <span class="pl">ludzie robili</span> и <b>немужско-личное</b> <span class="pl">kobiety robiły, dzieci robiły</span>. Если подлежащее перечисляет мужчин и женщин, употребляется форма на <span class="pl">-li</span>.</p>
    <div class="tip"><b>В прошедшем времени в мужско-личной форме <span class="pl">ł</span> меняется на <span class="pl">l</span>.</b> В мужско-личной форме основа меняется: <span class="pl">był → byli · planował → planowali · robił → robili</span>. У части глаголов на <span class="pl">-eć</span> меняется ещё и гласная: <span class="pl">miał → mieli · widział → widzieli</span>. Во всех остальных формах <span class="pl">ł</span> остаётся: <span class="pl">byłam, planowały, zorganizowałyśmy</span>.</div>

    <h3>Чередования в прошедшем</h3>
    <div class="scroll"><table>
      <tr><td style="width:34%">часть глаголов на <b>-eć</b></td><td class="c">e → a</td><td class="w">musieć → musiał, musiała, <b>но</b> musieli</td></tr>
      <tr><td>часть глаголов на <b>-ąć</b></td><td class="c">ą → ę</td><td class="w">zacząć → zaczął, <b>но</b> zaczęła, zaczęli</td></tr>
      <tr><td>у некоторых глаголов с <b>o</b> в основе</td><td class="c">o → ó</td><td class="w">móc → mógł, nieść → niósł (но mogła, niosła)</td></tr>
    </table></div>

    <h3>Нерегулярные в прошедшем</h3>
    <div class="scroll"><table>
      <tr><th>глагол</th><th>ja</th><th>on · ona</th><th>oni · one</th><th></th></tr>
      ${PASTIRR.map(p => `<tr><td class="w">${p[0]}</td><td class="g">${p[1]}</td><td class="w">${p[2]}</td><td class="w">${p[3]}</td><td class="dim sm">${p[4]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Подвижные окончания.</b> <span class="pl">-m, -ś, -śmy, -ście</span> могут присоединяться к другому слову: <span class="pl">my to zrobiliśmy</span> = <span class="pl">myśmy to zrobili</span>. В вопросе то же самое: <span class="pl">Gdzie byłeś?</span> - нейтрально, <span class="pl">Gdzieś ty był?</span> - окончание переехало на вопросительное слово, так говорят в разговоре. И ударение: во всех формах 1-го и 2-го лица множественного оно уходит на третий слог от конца - <span class="pl">${akcent("byliśmy",["by","li","śmy"],3)}</span>, <span class="pl">${akcent("robiliśmy",["ro","bi","li","śmy"],3)}</span>, <span class="pl">${akcent("czytaliście",["czy","ta","li","ście"],3)}</span>. В разговоре его часто выравнивают по предпоследнему слогу, но норма такая.</div>

    <h3>Будущее: совершенный вид → простое</h3>
    <p class="term">по-польски: <span class="pl">czas przyszły prosty</span></p>
    <p>Совершенный глагол спрягается как настоящее время, а значит будущее.</p>
    <p class="pl">zrobię, zrobisz, zrobi, zrobimy, zrobicie, zrobią · napiszę · kupię · powiem · pójdę · zjem · wrócę</p>

    <h3>Будущее: несовершенный вид → составное</h3>
    <p class="term">по-польски: <span class="pl">czas przyszły złożony</span></p>
    <p><span class="pl">będę</span> + инфинитив <b>или</b> + форма на -ł. Смысл одинаковый. Сам глагол <span class="pl">być</span> в будущем имеет простые формы: <span class="pl">będę, będziesz, będzie</span>.</p>
    <div class="scroll"><table>
      <tr><th>лицо</th><th>+ инфинитив</th><th>+ форма на -ł (м. / ж.)</th></tr>
      <tr><td class="dim">ja</td><td class="w">będę czytać</td><td class="g">będę czytał / czytała</td></tr>
      <tr><td class="dim">ty</td><td class="w">będziesz czytać</td><td class="g">będziesz czytał / czytała</td></tr>
      <tr><td class="dim">on / ona</td><td class="w">będzie czytać</td><td class="g">będzie czytał / czytała</td></tr>
      <tr><td class="dim">my</td><td class="w">będziemy czytać</td><td class="g">będziemy czytali / czytały</td></tr>
      <tr><td class="dim">wy</td><td class="w">będziecie czytać</td><td class="g">będziecie czytali / czytały</td></tr>
      <tr><td class="dim">oni / one</td><td class="w">będą czytać</td><td class="g">będą czytali / czytały</td></tr>
    </table></div>
    <div class="tip"><b>Три ловушки.</b> 1) Никогда <span class="bad">będę być</span> - просто <span class="pl">będę</span>. 2) Никогда <span class="bad">będę zrobić</span> и <span class="bad">będę zrobił</span>: совершенный <span class="pl">zrobić</span> образует простое будущее <span class="pl">zrobię</span>. 3) Модальные почти всегда идут в форме на -ł: <span class="pl">będę mógł, będę musiała, będzie chciał</span>.</div>

    <h3>Слова-подсказки</h3>
    <p class="pl">wczoraj · przedwczoraj · w zeszłym tygodniu · rok temu - прошедшее<br>teraz - сейчас; zawsze · codziennie · zwykle - частота в настоящем, прошедшем или будущем<br>jutro · pojutrze · za godzinę · w przyszłym roku - будущее</p>
  </div>`;
}

function vTryby(){
  return `<div class="panel">
    <h2>Наклонения</h2>
    <p class="term">по-польски: <span class="pl">tryby</span></p>
    <p class="lead">Повелительное - приказ и просьба. Условное - вежливость и «бы». Отдельно - <span class="pl">powinien</span>: «следует», ни то и ни другое.</p>

    <h3>Повелительное: как образуется</h3>
    <p class="term">по-польски: <span class="pl">tryb rozkazujący</span></p>
    <p>В I и II спряжении часто помогает форма <b>ty</b> без окончания с учётом чередований: <span class="pl">robisz → rób</span>. В III и IV часто помогает форма <b>oni</b> без <b>-ą</b>. Особые формы запоминай отдельно: <span class="pl">mieć → miej, chcieć → chciej</span>. Формы на <span class="pl">-ij / -yj</span> смотри под таблицей. Дальше <b>+ -my</b> для «мы» и <b>+ -cie</b> для «вы».</p>
    <div class="scroll"><table>
      <tr><th>глагол</th><th>от чего</th><th>ty</th><th>my</th><th>wy</th><th>on / ona / oni / one</th><th></th></tr>
      ${IMPER.map(v => `<tr><td class="w">${v[0]}</td><td class="dim sm">${v[1]}</td>
        <td class="g">${v[2]}</td><td class="w">${v[3]}</td><td class="w">${v[4]}</td><td class="w">${v[5]}</td>
        <td class="dim sm">${v[6]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Смягчение на конце.</b> si → ś, zi → ź, ci → ć, dzi → dź, ni → ń: <span class="pl">prosić → proś, wozić → woź, chodzić → chodź, zaprosić → zaproś</span>. У части глаголов повелительная форма оканчивается на <b>-ij / -yj</b>: <span class="pl">spać → śpij, zapomnieć → zapomnij, zamknąć → zamknij, trzeć → trzyj</span>. Отдельно: <span class="pl">otworzyć → otwórz, pomóc → pomóż</span> - здесь o → ó.</div>
    <h3>Повелительное по лицам</h3>
    <p>Лицо в скобках задания сразу говорит, какая нужна конструкция. Своя форма повелительного есть только у <b>ty, my, wy</b>. Для третьего лица берут <span class="pl">niech</span> и обычную форму глагола.</p>
    <div class="scroll"><table class="vt">
      <tr><th>лицо</th><th>конструкция</th><th>пример</th></tr>
      ${IMPER_PERSON.map(p => `<tr><td class="w">${p[0]}</td><td class="flow">${p[1]}</td><td class="g flow">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Откуда <span class="pl">niech</span>.</b> Это частица «пусть», из старого глагола <span class="pl">niechać</span> «оставить, позволить»: его повелительное <span class="pl">niechaj!</span> сократилось до <span class="pl">niech</span>. Родня - белорусское <span class="pl">няхай / хай</span> и украинское <span class="pl">нехай</span>. Полное <span class="pl">niechaj</span> живёт в торжественной речи, а в разговоре - формулы <span class="pl">Niech żyje! · Niech będzie</span> («ладно, пусть так»).</div>
    <div class="tip"><b>В коротком приказе <span class="pl">się</span> часто стоит после глагола. Если перед глаголом есть другие слова, возможна и позиция перед ним: <span class="pl">Tylko się nie spóźnij!</span></b> <span class="pl">Nie denerwuj się. · Nie spóźniajcie się. · Umówcie się.</span> Форму строят как обычно: <span class="pl">spóźniają → spóźniaj → spóźniajcie</span>. Вид при отрицании обычно несовершенный, об этом ниже.</div>
    <div class="tip"><b>Формы с niech.</b> Для 3-го лица берём обычную форму глагола: <span class="pl">niech czyta / niech czytają, niech zrobi / niech zrobią</span>. Так же строится официальное обращение: <span class="pl">Niech pan czyta. Niech państwo czytają.</span></div>

    <h3>Вежливость вместо приказа</h3>
    <table>
      <tr><td style="width:42%" class="w">Proszę usiąść.</td><td>proszę + инфинитив - нейтральная официальная просьба</td></tr>
      <tr><td class="w">Niech pan/pani usiądzie.</td><td>стандартная официальная форма, но прямее первой</td></tr>
      <tr><td class="w">Czy mógłby pan / mogłaby pani usiąść?</td><td>условное - более мягкая официальная просьба</td></tr>
      <tr><td class="w">Usiądź, proszę.</td><td>прямая просьба к собеседнику на «ты»</td></tr>
    </table>
    <div class="tip"><b>Отрицание обычно меняет вид.</b> Приказ - совершенный, запрет - несовершенный: <span class="pl">Zrób to!</span> → <span class="pl">Nie rób tego!</span> · <span class="pl">Kup to!</span> → <span class="pl">Nie kupuj tego!</span> · <span class="pl">Powiedz!</span> → <span class="pl">Nie mów!</span> Это правило по умолчанию, а не жёсткое.</div>
    <div class="tip"><b>Когда правило не работает.</b> Совершенный вид в запрете живой - он предупреждает о конкретном нежелательном исходе: <span class="pl">Nie zapomnij! · Nie spóźnij się! · Nie zgub kluczy!</span> Сравни: <span class="pl">Nie jedz ciasta</span> («не ешь торт» - вообще не трогай) и <span class="pl">Nie zjedz całego ciasta</span> («не съешь весь торт» - предупреждение о результате). И наоборот, несовершенный в обычном приказе совершенно нормален: <span class="pl">Czytaj! · Czekaj! · Mów głośniej!</span></div>

    <h3>Условное наклонение</h3>
    <p class="term">по-польски: <span class="pl">tryb przypuszczający</span></p>
    <p>Форма 3-го лица прошедшего времени + <b>-by</b> с личным окончанием, если оно есть: <span class="pl">chciał + bym → chciałbym</span>. Род сохраняется.</p>
    <div class="scroll"><table>
      <tr><th>лицо</th><th>окончание</th><th>chcieć - м. род</th><th>chcieć - ж. род</th></tr>
      <tr><td class="dim">ja</td><td class="c">-bym</td><td class="w">chciałbym</td><td class="w">chciałabym</td></tr>
      <tr><td class="dim">ty</td><td class="c">-byś</td><td class="w">chciałbyś</td><td class="w">chciałabyś</td></tr>
      <tr><td class="dim">on / ona</td><td class="c">-by</td><td class="w">chciałby</td><td class="w">chciałaby</td></tr>
      <tr><td class="dim">my</td><td class="c">-byśmy</td><td class="w">chcielibyśmy</td><td class="w">chciałybyśmy</td></tr>
      <tr><td class="dim">wy</td><td class="c">-byście</td><td class="w">chcielibyście</td><td class="w">chciałybyście</td></tr>
      <tr><td class="dim">oni / one</td><td class="c">-by</td><td class="w">chcieliby</td><td class="w">chciałyby</td></tr>
    </table></div>

    <h3>Куда прилипает -by</h3>
    <table>
      <tr><td style="width:38%" class="w">Chciałbym kawę.</td><td>слитно с глаголом - база</td></tr>
      <tr><td class="w">Gdybym miał czas…</td><td>слитно в самостоятельных словах: gdyby, żeby, aby, choćby, czyżby</td></tr>
      <tr><td class="w">Ja bym tego nie zrobił.</td><td>раздельно после местоимения</td></tr>
      <tr><td class="w">Chętnie bym pojechał.</td><td>раздельно после наречия</td></tr>
      <tr><td class="w">Należałoby zadzwonić.</td><td>безличная форма</td></tr>
    </table>
    <div class="tip"><b>Условие целиком.</b> В условной части показатель <span class="pl">by</span> уже входит в <span class="pl">gdybym</span>, а в главной присоединяется к глаголу: <span class="pl">Gdybym miał czas, poszedłbym z tobą.</span> Оба глагола в условном. Русское «бы» тоже стоит в обеих частях («если бы у меня было время, я бы пошёл»), но оно неизменяемо, а польская <span class="pl">-by</span> спрягается по лицам: <span class="pl">gdybym, gdybyś, gdybyśmy</span>.</div>

    <h3>Окончание лица ставится один раз</h3>
    <p class="lead">Когда <span class="pl">-by</span> стоит отдельно от глагола (<span class="pl">gdyby, żeby, aby</span> или <span class="pl">bym</span> после местоимения и наречия), окончание лица уходит вместе с ним. В личной конструкции остаётся форма глагола на <span class="pl">-ł, -ła, -ło, -li, -ły</span>, как в 3-м лице прошедшего. Род и число он при этом сохраняет: <span class="pl">gdybym miała</span>, <span class="pl">żebyście przyszły</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>ошибка</th><th>верно</th><th>где окончание</th></tr>
      <tr><td class="bad">Gdybym miałem czas</td><td class="g">Gdybym miał czas</td><td class="dim">gdyby<b>m</b></td></tr>
      <tr><td class="bad">Ja bym to zrobiłem</td><td class="g">Ja bym to zrobił</td><td class="dim">by<b>m</b></td></tr>
      <tr><td class="bad">Na pewno bym nie zwlekałem</td><td class="g">Na pewno bym nie zwlekał</td><td class="dim">by<b>m</b></td></tr>
      <tr><td class="bad">Chcę, żebyś przyszedłeś</td><td class="g">Chcę, żebyś przyszedł</td><td class="dim">żeby<b>ś</b></td></tr>
      <tr><td class="bad">Gdybyśmy się nie przygotowaliśmy</td><td class="g">Gdybyśmy się nie przygotowali</td><td class="dim">gdyby<b>śmy</b></td></tr>
    </table></div>
    <div class="tip"><b>Проверка.</b> В 1-м и 2-м лице личное окончание появляется один раз. В 3-м лице употребляется <span class="pl">by</span> без личного окончания: <span class="pl">zrobiłby</span>. Если оно уже есть в <span class="pl">gdyby-, żeby-</span> или <span class="pl">bym</span>, глагол без него. В слитной форме оно в конце самого глагола: <span class="pl">zrobiłbym, poszlibyśmy</span>.</div>
    <div class="tip"><b>Собрать форму за три шага.</b> 1. Кто действует в этой части предложения? Отсюда окончание: <span class="pl">-bym, -byś, -by, -byśmy, -byście, -by</span>. 2. Возьми прошедшее 3-го лица нужного рода и числа, без <span class="pl">-m, -ś, -śmy</span>: <span class="pl">zabrała, znaleźli, mogli</span>. 3. Склей: <span class="pl">zabrała + by, znaleźli + byście, mogli + by</span>. Нерегулярное прошедшее переходит как есть: <span class="pl">wziął → wziąłby, wzięła → wzięłaby, mógł → mógłby</span>. Если в ответе <span class="pl">-liśmy</span> без <span class="pl">by</span>, это прошедшее время: <span class="bad">Gdyby pogoda była lepsza, wyruszyliśmy</span> → <span class="pl">wyruszylibyśmy</span>.</div>
    <div class="tip"><b>Лицо берут из подлежащего, а не из образца.</b> Чаще всего оно одно в обеих частях: <span class="pl">Gdybyście mieli mapę, znaleźlibyście szlak</span>. <span class="pl">Gdyby ona wiedziała, zabrałaby kije</span>, а не <span class="bad">zabrałabym</span>. Вид тоже не меняется: условное строят от того глагола, который дан. <span class="pl">nie marzłbym</span> (от <span class="pl">marznąć</span>) и <span class="pl">nie zmarzłbym</span> (от <span class="pl">zmarznąć</span>) - формы двух разных глаголов.</div>

    <h3>żeby + форма на -ł</h3>
    <p class="lead">После глаголов желания, просьбы, совета и распоряжения (<span class="pl">chcieć, prosić, polecić, radzić, zależeć na tym</span>) при разных исполнителях можно использовать <span class="pl">żeby</span> + окончание лица + форма на <span class="pl">-ł</span>. У <span class="pl">polecić</span> возможен и инфинитив: <span class="pl">Poleciłem im zabrać ciepłe ubrania</span>. Сравни с русским: «хочу, чтобы ты пришёл», только русское «бы» не спрягается, а польское да.</p>
    <div class="scroll"><table class="vt">
      <tr><th>пример</th><th>перевод</th><th>кто действует</th></tr>
      <tr><td class="g flow">Chcę, żebyś przyszedł.</td><td class="flow">Хочу, чтобы ты пришёл.</td><td class="dim flow">ty: żeby<b>ś</b></td></tr>
      <tr><td class="g flow">Mama prosi, żebyśmy wrócili przed dziesiątą.</td><td class="flow">Мама просит, чтобы мы вернулись до десяти.</td><td class="dim flow">my: żeby<b>śmy</b>, мужско-личное -li</td></tr>
      <tr><td class="g flow">Poleciłem im, żeby zabrali ciepłe ubrania.</td><td class="flow">Я велел им взять тёплую одежду.</td><td class="dim flow">oni: żeby без окончания, мужско-личное -li</td></tr>
      <tr><td class="g flow">Proszę, żeby pan zaczekał.</td><td class="flow">Прошу вас подождать.</td><td class="dim flow">pan - 3-е лицо: żeby без окончания</td></tr>
      <tr><td class="g flow">Zależy mi na tym, żebyście zdążyli.</td><td class="flow">Мне важно, чтобы вы успели.</td><td class="dim flow">wy: żeby<b>ście</b></td></tr>
    </table></div>
    <div class="tip"><b>При одном исполнителе базовый вариант - инфинитив.</b> <span class="pl">Chcę przyjść</span>. Форма на -ł возможна и при одном лице, например когда речь о событии, которое не зависит от воли говорящего: <span class="pl">Nie chcę, żebym się rozchorowała</span>. В выражении цели сравни: <span class="pl">Uczę się, żeby zdać egzamin</span> (сдаю я сам), но <span class="pl">Tłumaczę powoli, żebyś zrozumiał</span> (понимаешь ты).</div>
    <div class="tip"><b>Ударение в условном.</b> Оно тоже сдвигается: <span class="pl">${akcent("zrobiłbym",["zro","bił","bym"],3)}</span>, <span class="pl">${akcent("robiliby",["ro","bi","li","by"],3)}</span> - третий слог от конца, <span class="pl">${akcent("robilibyśmy",["ro","bi","li","by","śmy"],4)}</span>, <span class="pl">${akcent("robilibyście",["ro","bi","li","by","ście"],4)}</span> - четвёртый.</div>
    <p class="lead">Рабочие вежливые заготовки: <span class="pl">Chciałbym / Chciałabym…</span> · <span class="pl">Czy mógłbym prosić o…?</span> · <span class="pl">Czy mogłaby pani powtórzyć?</span> · <span class="pl">Wolałbym nie.</span></p>

    <h3>powinien - «следует»</h3>
    <p class="lead">Это модальный глагол без инфинитива. Его формы меняются по лицам, числам и роду. Для прошедшего времени встречается сочетание <span class="pl">powinienem był</span> («мне следовало»).</p>
    <div class="scroll"><table>
      <tr><th>лицо</th><th>м. род</th><th>ж. род</th></tr>
      ${POWINIEN.map(p => `<tr><td class="dim">${p[0]}</td><td class="w">${p[1]}</td><td class="w">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Род обязателен, как в прошедшем времени.</b> Мужчина говорит <span class="pl">powinienem</span>, женщина - <span class="pl">powinnam</span>. И ударение то же, что в прошедшем времени: <span class="pl">${akcent("powinniśmy",["po","win","ni","śmy"],3)}</span>, <span class="pl">${akcent("powinniście",["po","win","ni","ście"],3)}</span> - третий слог от конца.</div>

    <h3>powinien в прошедшем</h3>
    <p class="lead">Добавляется <span class="pl">był / była / byli</span> - «следовало сделать». В значении обязанности контекст может подсказывать, что действие не выполнено. Форма может также передавать ожидание: <span class="pl">Według rozkładu pociąg powinien był już dotrzeć na miejsce</span>. Для однозначной передачи прошлого используют связку, особенно в письменной речи; в разговоре прошлый смысл часто выражает одна форма настоящего вместе с контекстом.</p>
    <table>
      ${POWINIEN_PAST.map(p => `<tr><td style="width:44%" class="w">${p[0]}</td><td>${p[1]}</td></tr>`).join("")}
    </table>

    <h3>musieć · powinien · trzeba: что выбрать</h3>
    <div class="scroll"><table class="vt">
      <tr><th>форма</th><th>значение</th><th>чем отличается</th></tr>
      ${MODAL_MUST.map(m => `<tr><td class="w">${m[0]}</td><td class="g">${m[1]}</td><td class="dim sm flow">${m[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Отрицание разводит смыслы.</b> <span class="pl">Nie muszę</span> - «не обязан», <span class="pl">nie mogę</span> - «не могу», <span class="pl">nie wolno</span> - «нельзя, запрещено». <span class="pl">Nie mogę</span> может означать и «мне нельзя», если речь о запрете: <span class="pl">Nie mogę tu parkować</span>. <span class="pl">Nie wolno</span> выражает запрет прямо.</div>
  </div>`;
}

function vFormy(){
  return `<div class="panel">
    <h2>Причастия, пассив, отглагольные существительные</h2>
    <p class="term">по-польски: <span class="pl">imiesłowy · strona bierna · rzeczowniki odczasownikowe</span></p>
    <p class="lead">Пласт письменного польского: объявления, инструкции, документы, urząd. В разговоре некоторые причастные и деепричастные обороты можно заменить придаточными с <span class="pl">który</span> и <span class="pl">kiedy</span>. Отглагольные существительные встречаются и в обычных репликах: <span class="pl">Dzięki za zaproszenie!</span></p>

    <h3>Действительное причастие: -ący</h3>
    <p class="term">по-польски: <span class="pl">imiesłów przymiotnikowy czynny</span></p>
    <p>Только от несовершенного вида. Обычно к форме <b>oni</b> настоящего времени добавляем <b>-cy</b>: <span class="pl">czytają → czytający</span>. У <span class="pl">być</span> особая форма <span class="pl">będący</span>. Склоняется как прилагательное.</p>
    <div class="scroll"><table class="vt">
      <tr><th>глагол</th><th>от чего</th><th>причастие</th><th>перевод</th></tr>
      ${IMIES_CZ.map(i => `<tr><td class="w">${i[0]}</td><td class="dim">${i[1]}</td><td class="g">${i[2]}</td><td class="dim">${i[3]}</td></tr>`).join("")}
    </table></div>
    <p class="lead"><span class="pl">Kobieta czytająca gazetę siedzi przy oknie.</span> = <span class="pl">Kobieta, która czyta gazetę, siedzi przy oknie.</span> - «женщина, читающая газету, сидит у окна». Придаточное с <span class="pl">która</span> отделяется запятыми с двух сторон, в первом примере причастный оборот определяет, о какой женщине идёт речь, и запятые ему не нужны. В разговоре чаще звучит второй вариант, но в объявлениях и документах причастие обычно: <span class="pl">osoby mieszkające w Polsce</span>.</p>

    <h3>Страдательное причастие: -ny / -ony / -ty</h3>
    <p class="term">по-польски: <span class="pl">imiesłów przymiotnikowy bierny</span></p>
    <p>Только от переходных глаголов, то есть таких, от которых возможна пассивная конструкция: <span class="pl">szukać książki → książka jest szukana</span>, <span class="pl">używać telefonu → telefon jest używany</span>. От <span class="pl">korzystać z</span>, <span class="pl">opiekować się</span>, <span class="pl">iść</span> его нет. Слово <span class="pl">zaopiekowany</span> встречается, но его нельзя использовать как образец образования страдательного причастия.</p>
    <div class="scroll"><table class="vt">
      <tr><th>тип</th><th>примеры</th></tr>
      ${IMIES_B.map(i => `<tr><td>${i[0]}</td><td class="w">${i[1]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Это самые частые слова на дверях и табличках:</p>
    <div class="scroll"><table>
      ${IMIES_SIGNS.map(s => `<tr><td style="width:40%" class="g">${s[0]}</td><td class="dim">${s[1]}</td></tr>`).join("")}
    </table></div>

    <h3>Деепричастия: -ąc и -wszy / -łszy</h3>
    <p class="term">по-польски: <span class="pl">imiesłów przysłówkowy współczesny · uprzedni</span></p>
    <div class="scroll"><table class="vt">
      <tr><th>тип</th><th>когда</th><th>образование</th><th>пример</th></tr>
      ${IMIES_PRZYS.map(i => `<tr><td class="c">${i[0]}</td><td class="dim sm">${i[1]}</td><td class="w">${i[2]}</td><td class="g">${i[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Два ограничения.</b> 1) Субъект деепричастия и главного глагола - один и тот же участник ситуации: <span class="pl">Idąc do pracy, zgubiłem telefon</span> - шёл и потерял один и тот же «я». 2) Форма на <span class="pl">-wszy / -łszy</span> - книжная; в разговоре вместо <span class="pl">Zrobiwszy zakupy…</span> скажут <span class="pl">Kiedy zrobiłem zakupy…</span></div>

    <h3>Страдательный залог: zostać / być + причастие</h3>
    <p class="term">по-польски: <span class="pl">strona bierna</span></p>
    <p>Причастие согласуется с подлежащим в роде и числе. Исполнитель - через <span class="pl">przez + Biernik</span>: <span class="pl">zbudowany przez znaną firmę</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>конструкция</th><th>смысл</th><th>примеры</th></tr>
      ${PASSIVE_Z.map(p => `<tr><td class="c">${p[0]}</td><td class="dim sm">${p[1]}</td><td class="w">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Три способа сказать «построили дом».</b> <span class="pl">Zbudowano dom</span> - безличное, исполнитель не назван (вкладка «Безличные»). <span class="pl">Dom został zbudowany</span> - пассив, дом в центре внимания. <span class="pl">Firma zbudowała dom</span> - обычный актив. Урядовый и газетный текст живёт первыми двумя.</div>

    <h3>Отглагольные существительные: -anie / -enie / -cie</h3>
    <p class="term">по-польски: <span class="pl">rzeczownik odczasownikowy</span></p>
    <p>Средний род, склоняются как <span class="pl">mieszkanie</span>. Прямое дополнение обычно переходит из Biernik в Dopełniacz: <span class="pl">palenie papierosów, mycie rąk</span>. Косвенное дополнение сохраняет управление: <span class="pl">pomagać dzieciom → pomaganie dzieciom</span>. Отрицание пишется слитно: <span class="pl">niepalenie</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>тип</th><th>примеры</th></tr>
      ${VNOUN.map(v => `<tr><td>${v[0]}</td><td class="w">${v[1]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Язык вывесок и запретов:</p>
    <div class="scroll"><table>
      ${VNOUN_SIGNS.map(s => `<tr><td style="width:40%" class="g">${s[0]}</td><td class="dim">${s[1]}</td></tr>`).join("")}
    </table></div>
  </div>`;
}

function vRekcja(){
  return `<div class="panel">
    <h2>Управление</h2>
    <p class="term">по-польски: <span class="pl">rekcja</span></p>
    <p class="lead">Предлог и падеж могут зависеть от глагола, прилагательного или существительного. Например, по-русски «похожий на отца», а по-польски <span class="pl">podobny do ojca</span>. В таблице глаголов красным помечено то, где польский расходится с русским.</p>
    <div class="scroll"><table class="vt">
      <tr><th>глагол</th><th>вопрос</th><th>требует</th><th>по-русски</th><th>пример</th></tr>
      ${REKCJA.map(r => `<tr><td class="w">${r[0]}</td><td class="dim nw">${r[1]}</td>
        <td class="${r[5]?"c":"cq"}">${r[2]}</td><td class="dim sm">${r[3]}</td>
        <td class="w">${r[4]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Отрицание съедает Biernik.</b> При отрицании глагола беспредложное дополнение из Biernika обычно переходит в Dopełniacz: <span class="pl">Mam czas → Nie mam czasu</span> · <span class="pl">Znam ją → Nie znam jej</span> · <span class="pl">Lubię kawę → Nie lubię kawy</span>.</div>
    <h3>Перевёрнутые конструкции</h3>
    <p class="lead"><span class="pl">Smakuje mi zupa</span> означает «мне нравится суп на вкус». Здесь суп - подлежащее, а тот, кому он нравится, стоит в Celownik. В безличном <span class="pl">Brakuje mi czasu</span> подлежащего в именительном нет. Глагол smakować согласуется с подлежащим: <span class="pl">smakuje mi zupa</span>, но <span class="pl">smakują mi pierogi</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>обычная</th><th>перевёрнутая</th><th>глагол</th><th>кто в каком падеже</th><th>заметка</th></tr>
      ${REKCJA_FLIP.map(r => `<tr><td class="w flow">${r[0]}</td><td class="g flow">${r[1]}</td><td class="c">${r[2]}</td><td class="dim sm flow">${r[3]}</td><td class="dim sm flow">${r[4]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Смена падежа меняет смысл.</b> <span class="pl">Mój brat smakuje zupę</span> значит «мой брат пробует суп». Если брату нравится вкус супа, скажи <span class="pl">Mojemu bratu smakuje zupa</span>: суп - подлежащее, брат - Celownik.</div>

    <h3>Перефразирование на экзамене</h3>
    <p class="lead">В задании «użyć wyrazu w nawiasie i przekształcić zdanie» нужно использовать указанное слово, сохранить смысл исходного предложения и соблюсти условия задания.</p>
    <div class="tip"><b>1. Новое слово диктует конструкцию.</b> Выясни его падеж, предлог и то, кто теперь подлежащее, и перестрой под него только нужное место. <b>2. Падеж меняет вся группа.</b> <span class="pl">nagłe ocieplenie → nagłym ociepleniem</span>, <span class="pl">tamtego niskiego stolika → tamtym niskim stoliku</span>: проверь каждое прилагательное и местоимение. <b>3. Сохрани смысл.</b> Передай даже такие детали, как <span class="pl">bardzo</span> (<span class="pl">bardzo dobrym pianistą → bardzo dobrze gra</span>) и <span class="pl">tamtym</span> (именно «тем»). Если в задании ограничено число слов, проверь и его.</div>
    <div class="scroll"><table class="vt">
      <tr><th>исходное</th><th>слово</th><th>результат</th><th>что меняется</th></tr>
      ${PRZEKSZT.map(r => `<tr><td class="w flow">${r[0]}</td><td class="c">${r[1]}</td><td class="g flow">${r[2]}</td><td class="dim sm flow">${r[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Глаголы движения: пара «однонаправленный / разнонаправленный»</h3>
    <p class="term">по-польски: <span class="pl">czasowniki ruchu</span></p>
    <p class="lead">Первый глагол представляет движение в одном направлении. Второй может обозначать движение туда и обратно, в разных направлениях (<span class="pl">chodzę po parku</span>) или привычку. Ровно как русское «иду / хожу».</p>
    <div class="scroll"><table class="vt">
      <tr><th>в одну сторону, сейчас</th><th>в разные стороны, вообще</th><th>перевод</th><th>пример</th></tr>
      ${RUCH.map(r => `<tr><td class="g">${r[0]}</td><td class="w">${r[1]}</td><td class="dim sm">${r[2]}</td><td class="w">${r[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Приставки: общая система</h3>
    <p class="term">по-польски: <span class="pl">przedrostki</span></p>
    <p class="lead">В таблице приведены некоторые значения приставок. В последнем столбце собраны и другие глаголы с той же приставкой: их значение проверяй целиком. <span class="pl">przypisać, odpisać, zapisać</span> - три разных слова, а не три оттенка одного.</p>
    <div class="scroll"><table class="vt">
      <tr><th>приставка</th><th>некоторые значения</th><th>глаголы движения</th><th>другие глаголы с той же приставкой</th></tr>
      ${PREF_ALL.map(p => `<tr><td class="c">${p[0]}</td><td class="dim flow">${p[1]}</td><td class="g flow">${p[2]}</td><td class="w flow">${p[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Приставка задаёт вид - несовершенный берётся от многократного</h3>
    <p class="lead">У многих направительных приставок сочетание с однонаправленным глаголом (<span class="pl">iść, jechać</span>) даёт совершенный вид. Соответствующий несовершенный глагол часто образуется от разнонаправленного (<span class="pl">chodzić, jeździć</span>) - с той же приставкой. Отдельно запомни <span class="pl">iść / pójść</span>: <span class="pl">pochodzić</span> в значении «походить немного» обозначает другое действие.</p>
    <div class="scroll"><table class="vt">
      <tr><th>сов. от iść</th><th>несов. от chodzić</th><th>сов. от jechać</th><th>несов. от jeździć</th></tr>
      ${PREF_ASPEKT.map(p => `<tr><td class="w">${p[0]}</td><td class="g">${p[1]}</td><td class="w">${p[2]}</td><td class="g">${p[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Типичные соответствия основ у направительных приставок.</b> <span class="pl">-jść → -chodzić</span>, <span class="pl">-jechać → -jeżdżać</span>, <span class="pl">-nieść → -nosić</span>, <span class="pl">-wieźć → -wozić</span>, <span class="pl">-lecieć → -latywać</span>. Отсюда <span class="pl">przyniosę / przynoszę</span>, <span class="pl">przywiozę / przywożę</span>. Формы <span class="bad">przyiść</span> или <span class="bad">przyjeżdżeć</span> не существуют.</div>
    <div class="tip"><b>Зачем это нужно на практике.</b> «Поезд отходит в пять» - настоящее время, а у совершенного вида его нет, значит несовершенный: <span class="pl">Pociąg odjeżdża o piątej</span>. Так же говорят о расписании и о запланированном будущем. «Поезд ушёл» - однократно и законченно: <span class="pl">Pociąg odjechał</span>. Оба слова от <span class="pl">jechać</span>, но берутся из разных половин пары.</div>
    <h3>iść с приставками: рабочие фразы</h3>
    <div class="scroll"><table>
      <tr><th>глагол</th><th>перевод</th><th>пример</th></tr>
      ${PREF.map(p => `<tr><td class="w">${p[0]}</td><td class="dim">${p[1]}</td><td class="w">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Куда именно.</b> <span class="pl">do</span> + Dopełniacz - например, в магазин, парк, страну: <span class="pl">do sklepu, do parku, do Polski</span>. <span class="pl">na</span> + Biernik - на мероприятие, в некоторые учреждения и страны: <span class="pl">na pocztę, na uniwersytet, na Węgry</span>. <span class="pl">w</span> + Biernik - <span class="pl">w góry</span>. <span class="pl">do</span> - идти к человеку: <span class="pl">idę do lekarza</span>.</div>

    <h3>Управление прилагательных</h3>
    <p class="lead">В личной конструкции типа <span class="pl">Jestem dumny</span> прилагательное согласуется с подлежащим в именительном. При этом оно сохраняет собственное управление.</p>
    <div class="scroll"><table class="vt">
      <tr><th>прилагательное</th><th>требует</th><th>по-русски</th><th>пример</th></tr>
      ${REKCJA_ADJ.map(r => `<tr><td class="w">${r[0]}</td><td class="c">${r[1]}</td><td class="dim sm">${r[2]}</td><td class="g flow">${r[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Две вещи в одной фразе.</b> <span class="pl">Jestem dumny z syna</span>: <span class="pl">dumny</span> - именительный, по согласованию с подлежащим; <span class="pl">z syna</span> - родительный, потому что этого требует само прилагательное. Правила не конфликтуют, они про разные слова.</div>

    <h3>Управление существительных</h3>
    <div class="scroll"><table class="vt">
      <tr><th>существительное</th><th>требует</th><th>пример</th></tr>
      ${REKCJA_N.map(r => `<tr><td class="w">${r[0]}</td><td class="c">${r[1]}</td><td class="g flow">${r[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Управление часто наследуется от однокоренного глагола.</b> <span class="pl">tęsknić za czymś → tęsknota za czymś</span> · <span class="pl">wpływać na coś → wpływ na coś</span> · <span class="pl">zgadzać się na coś → zgoda na coś</span> · <span class="pl">interesować się czymś → zainteresowany czymś</span>. Знаешь глагол - в большинстве случаев угадаешь и производное. Совпадает не всегда, но это лучшая догадка при отсутствии словаря.</div>

  </div>`;
}

const norm = s => s.toLowerCase().replace(/ł/g,"l").normalize("NFD").replace(/\p{M}/gu,"");
function verbPracticeHTML(practice, on = false){
  return `<section class="practice panel content-variant verb-practice-variant${on ? " on" : ""}" data-v="${practice.id}">
    <div class="practice-heading">
      <div><p class="practice-kicker">Практика · ${practice.tasks.length} заданий · ${practiceAnswerCount(practice)} пропусков</p><h2>${practice.title}</h2></div>
      <div class="exercise-progress" aria-live="polite">0 из ${practice.tasks.length} заданий</div>
    </div>
    <p class="lead">${practice.lead}</p>
    <div class="exercise-list">${practice.tasks.map((task, index) => exerciseTaskHTML(task, index + 1)).join("")}</div>
    <div class="practice-actions"><button type="button" class="exercise-link" data-action="reset-practice">Начать заново</button></div>
  </section>`;
}
function verbTestHTML(){ return exerciseTestHTML(VERB_TEST, "verbs", "verb-test"); }
function renderVerbPractice(){
  const practice = VERB_PRACTICE.find(item => item.id === curV) || VERB_PRACTICE[0];
  $("#verbPractice").innerHTML = verbPracticeHTML(practice, true);
  $("#verbTest").innerHTML = verbTestHTML();
}
function pform(f){
  const refl = / się$/.test(f);
  const w = refl ? f.slice(0, -4) : f;
  const end = w.endsWith("ła") ? "ła" : "ł";
  const body = `<span class="stem">${w.slice(0, w.length - end.length)}</span><span class="fin">${end}</span>`;
  return body + (refl ? `<span class="from"> się</span>` : "");
}

function listHTML(q){
  const f = norm(q || "");
  const rows = VERBS.filter(v => !f || v.slice(0,2).concat(v.slice(3)).some(x => norm(x).includes(f)));
  return `<table class="vt">
    <tr><th>глагол</th><th>перевод</th><th>спр.</th><th>ja</th><th>ty</th><th>oni</th><th>он</th><th>она</th><th>сов. / результат</th></tr>
    ${rows.map(v => `<tr>
      <td class="f"><span class="stem">${v[0]}</span></td>
      <td class="dim sm">${v[1]}</td>
      <td class="c">${v[2]}</td>
      <td class="f">${vform(v[3], v[2], 0)}</td>
      <td class="f">${vform(v[4], v[2], 1)}</td>
      <td class="f">${vform(v[5], v[2], 5)}</td>
      <td class="f">${pform(v[6])}</td><td class="f">${pform(v[7])}</td>
      <td class="${v[8]==="сов."||v[8]==="-"?"dim sm":"g flow"}">${v[8]}${ASPEKT_UWAGI[v[0]]?` <span class="sub">${ASPEKT_UWAGI[v[0]]}</span>`:""}</td>
    </tr>`).join("")}
  </table>${rows.length ? "" : `<p class="lead" style="padding:12px 0">Ничего не нашлось.</p>`}`;
}
function renderVerbs(){
  $("#s-verbs").innerHTML =
    `<div class="casebar"><div class="chips" id="vchips" role="group" aria-label="Раздел о глаголах">${
      VTABS.map(t => `<button class="chip" data-v="${t[0]}" aria-pressed="${t[0]===curV}"><span class="cp">${t[1]}</span></button>`).join("")
    }</div></div><div id="vPanel"></div><div id="verbPractice"></div><div id="verbTest"></div><div id="verbTrainer"></div><div id="rekcjaTrainer"></div>`;
  $("#vPanel").innerHTML = {conj:vConj, czasy:vCzasy, tryby:vTryby, formy:vFormy, rekcja:vRekcja}[curV]();
  linkHeadings($("#vPanel"));
  renderVerbPractice();
}

const trainSplit = form => {
  const at = form.indexOf(" się");
  return at < 0 ? [form, ""] : [form.slice(0, at), form.slice(at)];
};
const trainAdd = (form, suffix) => {
  const [stem, refl] = trainSplit(form);
  return stem + suffix + refl;
};
const trainCut = (form, tail, suffix) => {
  const [stem, refl] = trainSplit(form);
  if(!stem.endsWith(tail)) throw new Error(`${form} does not end with ${tail}`);
  return stem.slice(0, stem.length - tail.length) + suffix + refl;
};

function trainPresent(row){
  if(row[0] === "być") return TRAIN_BYC_PRES.slice();
  const on = trainCut(row[4], "sz", "");
  return [row[3], row[4], on, trainAdd(on, "my"), trainAdd(on, "cie"), row[5]];
}

function trainPast(row, [on, ona] = row.slice(6, 8)){
  const irr = TRAIN_IRR.find(item => item[0] === row[0]) || [];
  const stem = trainSplit(ona)[0];
  const one = trainCut(ona, "a", "y");
  const oni = irr[2] || (
    stem.endsWith("ęła") ? trainCut(ona, "ęła", "ęli")
    : trainSplit(row[0])[0].endsWith("eć") && stem.endsWith("ała") ? trainCut(ona, "ała", "eli")
    : trainCut(ona, "ła", "li")
  );
  const ja = irr[1] || (stem.endsWith("ęła") ? trainCut(ona, "ęła", "ąłem") : trainCut(ona, "a", "em"));
  return [
    ja, trainAdd(ona, "m"),
    trainCut(ja, "em", "eś"), trainAdd(ona, "ś"),
    on, ona, trainCut(ona, "a", "o"),
    trainAdd(oni, "śmy"), trainAdd(one, "śmy"),
    trainAdd(oni, "ście"), trainAdd(one, "ście"),
    oni, one
  ];
}

const TRAIN_AUX_OF = [0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5, 5];
const TRAIN_PART_OF = [4, 5, 4, 5, 4, 5, 6, 11, 12, 11, 12, 11, 12];

function trainFutureCell(aux, participle, infinitive){
  const [part, refl] = trainSplit(participle);
  const [inf] = trainSplit(infinitive);
  if(!refl) return [`${aux} ${part}`, `${aux} ${inf}`];
  return [`${aux} się ${part}`, `${aux} ${part} się`, `${aux} się ${inf}`, `${aux} ${inf} się`];
}

const SPEED_TOPICS = {
  gender:{label:"Род", ask:"Согласуйте ten, ta или to с существительным", url:"/gender/#~как-определить-род"},
  aspect:{label:"Вид глагола", ask:"Какой вид?", lang:"ru", url:"/verbs/#czasy/~вид-пары-глаголов"},
  ortho:{label:"Орфография", ask:"Что пропущено?"},
  falsefriends:{label:"Ложные друзья", ask:"Что значит слово?", lang:"ru", url:"/language-bridges/#~ложные-друзья", shuffle:true},
  spacing:{label:"Слитно или раздельно", ask:"Как пишется?", lang:"ru", url:"/particles/#~слитно-или-раздельно"},
  capitals:{label:"Прописная буква", ask:"Какая буква в середине предложения?", url:"/alphabet/#~прописная-буква"}
};
const SPEED_ORTHO_PAIRS = [
  [["ó", "u"], "/alphabet/#~правописание-u-или-o"],
  [["rz", "ż"], "/alphabet/#~правописание-rz-или-z"],
  [["ch", "h"], "/alphabet/#~правописание-ch-или-h"]
];
const SPEED_GENDERS = {m:["мужской", 0], "ż":["женский", 1], n:["средний", 2]};

function speedDeck(){
  const items = [];
  const traps = new Map();
  for(const [words, gender, russian] of ROD_DIFF){
    const [ru, ruGender] = russian.split(" - ");
    const glosses = ru.split(", ");
    words.split(" · ").forEach((word, index) =>
      traps.set(word, {g:{"м.":"m", "ж.":"ż", "ср.":"n"}[gender], ru:glosses[index] || glosses[0], ruGender}));
  }
  const nouns = new Map(VOCAB_NOUNS.map(row => [row[0], {g:row[2].split(" · ")[0], ru:row[1]}]));
  for(const [word, trap] of traps) if(!nouns.has(word)) nouns.set(word, trap);
  for(const [word, noun] of nouns){
    const gender = SPEED_GENDERS[noun.g];
    if(!gender) continue;
    const trap = traps.get(word);
    const pointer = ["ten", "ta", "to"][gender[1]];
    const clash = trap ? ` В русском «${trap.ru}» ${{"м.":"мужского", "ж.":"женского", "ср.":"среднего"}[trap.ruGender]} рода.` : "";
    items.push({
      k:"gender", id:`gender-${word}`, p:["", ` ${word}`], n:noun.ru,
      o:["ten", "ta", "to"], a:gender[1],
      w:`${pointer} ${word}: ${gender[0]} род.${clash}`,
      u:trap ? "/gender/#~род-расходится-с-русским" : ""
    });
  }

  const aspects = new Map();
  const partners = new Map();
  const mark = (verb, kind) => { if(!aspects.has(verb)) aspects.set(verb, kind); };
  const pair = (imperfective, perfective) => {
    mark(imperfective, "impf"); mark(perfective, "pf");
    if(!partners.has(imperfective)) partners.set(imperfective, perfective);
    if(!partners.has(perfective)) partners.set(perfective, imperfective);
  };
  for(const row of VERBS){
    if(row[8] === "сов.") mark(row[0], "pf");
    else if(row[8] === "-") mark(row[0], "impf");
    else if(ASPEKT_UWAGI[row[0]]){
      mark(row[0], "impf");
      mark(row[8], "pf");
    }else pair(row[0], row[8]);
  }
  for(const [imperfective, perfective] of ASPECT) pair(imperfective, perfective);
  aspects.delete("potrafić");
  for(const [verb, kind] of aspects){
    const partner = partners.get(verb);
    const name = kind === "pf" ? "совершенный" : "несовершенный";
    items.push({
      k:"aspect", id:`aspect-${verb}`, p:verb,
      o:["несов.", "сов."], a:kind === "pf" ? 1 : 0,
      w:partner ? `${verb}: ${name} вид, пара ${kind === "pf" ? "к" : "-"} ${partner}.` : `${verb}: ${name} вид.`,
      u:""
    });
  }

  for(const [marked, reason, note] of SPEED_ORTHO){
    const [, before, letters, after] = marked.match(/^(.*)\((.+)\)(.*)$/);
    const [options, url] = SPEED_ORTHO_PAIRS.find(([pair]) => pair.includes(letters));
    items.push({
      k:"ortho", id:`ortho-${before}${letters}${after}`, p:[before, after], n:note,
      o:options, a:options.indexOf(letters),
      w:`${before}${letters}${after}: ${reason}.`, u:url
    });
  }
  for(const [word, meaning, lure, , training] of FALSE){
    const parts = lure.replace(/^(?:только|просто) /, "").split(" - ");
    if(parts.length !== 2) continue;
    const right = meaning.split("; ")[0];
    items.push({
      k:"falsefriends", id:`falsefriends-${word}`, p:word, n:training?.speedNote,
      o:[right, parts[0]], a:0,
      w:`${word}: ${meaning}. «${parts[0]}» по-польски ${parts[1]}.`, u:""
    });
  }

  const spacingNotes = {
    "czy by":"Zastanawiam się, … nie wyjść.",
    nieprawda:"существительное со значением «ложь»",
    "nie wolno":"здесь в значении «запрещено»"
  };
  for(const [kind, rule, examples] of PARTPIS){
    const joined = kind.startsWith("слитно");
    for(const example of examples.split(" · ")){
      if(SPEED_SKIP.includes(example)) continue;
      const split = joined
        ? example.match(/^(nie)(.+)$/) || example.match(/^(.+?)(by(?:m|ś|śmy|ście)?)$/)
        : example.match(/^(nie) (.+)$/i) || example.match(/^(.+?) (by(?:m|ś|śmy|ście)?\b.*)$/);
      if(!split) continue;
      const note = spacingNotes[example] ?? (joined && split[1] === "nie" ? "без явного противопоставления" : undefined);
      items.push({
        k:"spacing", id:`spacing-${example}`, p:[split[1], split[2]], n:note,
        o:["раздельно", "слитно"], f:[" ", ""], a:joined ? 1 : 0,
        w:`${example}: ${joined ? "слитно" : "раздельно"} (${rule}).`, u:""
      });
    }
  }

  const capitalRows = [...WIELKA_D.filter(row => !row[0].startsWith("Pan ")).map(row => [row, true]), ...WIELKA_M.map(row => [row, false])];
  for(const [[rule, examples, notes], upper] of capitalRows){
    for(const example of examples.split(" · ")){
      if(SPEED_SKIP.includes(example)) continue;
      const words = example.split(" ");
      const last = words.length - 1;
      const target = upper || words[last][0] !== words[last][0].toLowerCase() ? 0 : last;
      const letter = words[target][0];
      const before = words.slice(0, target).concat("").join(" ");
      const after = [words[target].slice(1), ...words.slice(target + 1)].join(" ");
      items.push({
        k:"capitals", id:`capitals-${example}`, p:[before, after], n:notes?.[example],
        o:[letter.toLowerCase(), letter.toUpperCase()], a:letter === letter.toUpperCase() ? 1 : 0,
        w:`${example}: ${rule}, ${letter === letter.toUpperCase() ? "с прописной" : "со строчной"}.`, u:""
      });
    }
  }
  return {clock:SPEED_CLOCK, topics:SPEED_TOPICS, items};
}

function trainerNouns(){
  const questions = [];
  for(const item of CASES) for(const number of ["sg", "pl"]) for(const group of item[number])
    for(const cell of group.f){
      if(!cell.a) continue;
      questions.push({
        c:item.id, n:number, g:group.l,
        l:cell.a, f:cell.b.replace(/\|/g, ""),
        r:group.n,
        ref:group.ref ? `#${item.id}/${number}/~${group.ref}` : "",
        refLabel:group.refLabel || ""
      });
    }
  return questions;
}

const TRAIN_ADJ_COLUMNS = [
  ["m", "мужской род"],
  ["f", "женский род"],
  ["n", "средний род"],
  ["mos", "мн. мужско-личное"],
  ["nmos", "мн. остальное"]
];
const trainSuperlative = form => form.startsWith("bardziej ")
  ? `najbardziej ${form.slice("bardziej ".length)}`
  : `naj${form}`;

function trainerAdjectives(){
  const russian = new Map(CASES.map(item => [item.name, item.ru]));
  const questions = [];
  for(const row of VOCAB_ADJECTIVES){
    const [feminine, neuter, comparative] = row[2].split(" · ");
    questions.push({k:"gender", g:"f", l:row[0], t:"род", d:"женский", a:[feminine]});
    questions.push({k:"gender", g:"n", l:row[0], t:"род", d:"средний", a:[neuter]});
    if(comparative === "-") continue;
    questions.push({k:"degree", g:"m", l:row[0], t:"степень сравнения", d:"сравнительная", a:[comparative]});
    questions.push({k:"degree", g:"m", l:row[0], t:"степень сравнения", d:"превосходная", a:[trainSuperlative(comparative)]});
  }
  for(const row of ADJ){
    if(["Mianownik", "Wołacz"].includes(row[0])) continue;
    TRAIN_ADJ_COLUMNS.forEach(([gender, label], column) => {
      questions.push({
        k:"case", g:gender, l:"dobry",
        t:`${row[0]} · ${russian.get(row[0])}`, d:label,
        a:row[column + 1].split(" / ")
      });
    });
  }
  return questions;
}

function trainerCaseLabels(){
  return CASES.map(item => [item.id, item.name, item.ru]);
}

function trainerVerbs(){
  return VERBS.map(row => {
    const past = trainPast(row);
    const pastVariant = TRAIN_PAST_VARIANTS[row[0]];
    const perfective = row[8] === "сов.";
    const synthetic = perfective || row[0] === "być";
    return {
      l:row[0],
      a:perfective ? "pf" : "impf",
      pr:perfective ? null : trainPresent(row),
      pa:past,
      ...(pastVariant ? {paAlt:trainPast(row, pastVariant)} : {}),
      fk:synthetic ? "s" : "g",
      fu:row[0] === "być" ? TRAIN_AUX.slice()
        : perfective ? trainPresent(row)
        : TRAIN_AUX_OF.map((aux, cell) => trainFutureCell(TRAIN_AUX[aux], past[TRAIN_PART_OF[cell]], row[0]))
    };
  });
}

const TRAINER_KEYS = ["ą", "ć", "ę", "ł", "ń", "ó", "ś", "ź", "ż"];

const SENTENCE_TRAINERS = {
  pronouns:{title:"Тренажёр местоимений", topics:[["personal","личные"],["reflexive","возвратные"],["other","указательные и другие"]]},
  prepositions:{title:"Тренажёр предлогов", topics:[["government","управление"],["space","где и куда"],["meaning","значение предлога"]]},
  negation:{title:"Тренажёр отрицания", topics:[["case","падеж"],["construction","не является или отсутствует"],["negative","отрицательные слова"]]},
  phrases:{
    title:"Тренажёр разговорных реплик", wordLang:"ru",
    topics:[["reply","ответ собеседнику"],["link","скрепы в своей речи"],["soften","смягчение"]],
    lead:"Напишите польскую реплику для указанной ситуации. Тренажёр сверяет ответ с ключом, где собраны распространённые варианты. Знак в конце реплики можно опустить.",
    field:"Как это по-польски"
  },
  government:{
    title:"Тренажёр управления",
    topics:[["verb","глаголы"],["adjective","прилагательные"],["noun","существительные"]],
    filters:[{key:"trap", label:"Отбор", values:[["all","все"],["trap","расходится с русским"]]}],
    lead:"Впишите всё, чем управляет выделенное слово: и предлог, и форму. Слово в скобках дано в начальной форме, условие под предложением подсказывает смысл. Второй фильтр оставляет только те модели, где русский подсказывает неверно."
  },
  falsefriends:{
    title:"Тренажёр ложных друзей", wordLang:"ru",
    topics:[["home","быт и еда"],["time","время и место"],["people","люди"],["action","действия"],["work","учёба и работа"]],
    lead:"Переведите русское слово с учётом условия. Подсказка показывает созвучное польское слово и его значение. Тренажёр сверяет ответ с вариантами из ключа.",
    field:"Как это по-польски"
  }
};

const FALSE_EXTRA = {
  "диван":["sofa"], "обычный":["zwykły","normalny"], "выгодный":["korzystny"], "спрятать":["ukryć"], "завод":["zakład"],
  "кулинарный рецепт":["przepis kulinarny"], "рецепт врача":["recepta lekarska"], "рок, судьба":["fatum"],
  "огород":["ogródek warzywny"], "просто приятель, знакомый":["kumpel"], "родина":["kraj ojczysty"],
  "справа":["po prawej"], "припадок":["atak"], "лист":["arkusz"]
};

const FALSE_GROUPS = {
  "Быт, вещи и еда":"home", "Время и пространство":"time", "Люди и качества":"people",
  "Действия":"action", "Учёба, работа и другие ловушки":"work"
};

function taskSlug(text){
  const id = slug(text);
  if(!id) throw new Error(`Не удалось построить идентификатор задания из «${text}»`);
  return id;
}

function trainerSentences(name){
  const pack = (task, topic, cue = "", prompt = task.prompt, answers = task.answers) => {
    const instructions = [];
    prompt = prompt.replace(/^([^:]*[А-Яа-яЁё][^:]*):\s*/, (_, text) => { instructions.push(text); return ""; });
    prompt = prompt.replace(/\s*\(([^)]*[А-Яа-яЁё][^)]*)\)/g, (_, text) => { instructions.push(text); return ""; });
    return {id:task.id, topic, prompt, answers, cue:[cue, ...instructions].filter(Boolean).join(". "), explanation:task.explanation};
  };
  if(name === "pronouns"){
    const cues = {
      7:"Форма mój",8:"Используйте возвратное притяжательное местоимение: обладатель совпадает с подлежащим",
      9:"Форма ten",10:"Форма ta: письменная литературная норма",11:"Форма ten",14:"Форма sam: сама",
      16:"Форма wszystek",17:"Форма ono после предлога",19:"Обладатели: они",23:"Значение: тот, отдалённый предмет",
      28:"Форма wszystek",29:"Значение: каждый по отдельности",30:"Форма sam: одного, без присмотра"
    };
    const ids = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,22,23,28,29,30];
    const rows = ids.map(id => {
      const task = PRON_PRACTICE.tasks.find(item => item.id === `pron-${id}`);
      const topic = [5,6,8].includes(id) ? "reflexive" : [7,9,10,11,14,16,19,23,28,29,30].includes(id) ? "other" : "personal";
      return pack(task, topic, cues[id] || "");
    });
    const extra = [
      ["own-book","Anna czyta ___ książkę.",["swoją","swą"],"Возвратное притяжательное: книга принадлежит Анне","Обладатель совпадает с подлежащим Anna: swoją książkę. Книжный вариант: swą książkę."],
      ["own-car","Jan jedzie ___ samochodem.",["swoim","swym"],"Возвратное притяжательное: автомобиль принадлежит Яну","Samochodem стоит в творительном: swoim samochodem. Книжная форма: swym."],
      ["mutual","Znamy ___ od lat.",["się"],"Краткая безударная форма: знаем друг друга","Взаимность выражается через się: znamy się, знаем друг друга."],
      ["change","Drzwi ___ otworzyły.",["się"],"Одна частица: двери открылись","Się участвует в обозначении изменения состояния предмета, а не действия на самого себя."],
      ["with-self","Weź parasol ze ___.",["sobą"],"Возвратное местоимение: с собой","Здесь ze означает «с» и требует творительного: ze sobą."],
      ["be-self","Po prostu bądź ___.",["sobą"],"Возвратное местоимение: будь собой","В обороте być sobą используется творительный возвратного местоимения."]
    ];
    return rows.concat(extra.map(([id,prompt,answers,cue,explanation]) => pack({id:`pron-${id}`,prompt,answers,explanation},"reflexive",cue)));
  }
  if(name === "government"){
    return REKCJA_TRAIN.map(([topic, prompt, answers, cue, explanation, trap]) =>
      ({id:`rekcja-${taskSlug(prompt)}`, topic, trap:trap ? "trap" : "plain", prompt, answers, cue, explanation}));
  }
  if(name === "falsefriends"){
    return FALSE.flatMap(row => {
      const [word, meaning, trap, group, training] = row;
      if(!trap.includes(" - ")) return [];
      const [russian, polish] = trap.split(" - ");
      if(/[А-Яа-яЁё]/.test(polish) || polish.includes(";")) return [];
      return [{
        id:`false-${taskSlug(word)}`, topic:FALSE_GROUPS[group], prompt:russian,
        answers:training?.answers ?? [...polish.split(" / ").map(answer => answer.trim()), ...(FALSE_EXTRA[russian] || [])],
        cue:[`похожее польское ${word} значит «${meaning}»`, training?.cue].filter(Boolean).join(". "),
        explanation:training?.explanation ?? `${word} и «${russian}» - ложные друзья: ${word} это «${meaning}».`
      }];
    });
  }
  if(name === "phrases"){
    return REPLIKI.map(([topic, prompt, answers, cue, explanation]) =>
      ({id:`phrase-${taskSlug(prompt)}`, topic, prompt, answers, cue, explanation}));
  }
  if(name === "prepositions"){
    const meanings = {
      "prepme-1":"с молоком","prepme-2":"из дома","prepme-3":"просить о помощи","prepme-4":"сходить за хлебом",
      "prepme-5":"в течение часа","prepme-6":"во Вроцлаве","prepme-7":"со мной",
      "prep-meaning-extra-1":"от врача","prep-meaning-extra-2":"без меня","prep-meaning-extra-3":"после обеда",
      "prep-meaning-extra-4":"ждать автобус","prep-meaning-extra-5":"платить за билет","prep-meaning-extra-6":"через час",
      "prep-meaning-extra-7":"с 2020 года","prep-meaning-extra-8":"написан мной","prep-meaning-extra-9":"к врачу",
      "prep-meaning-extra-10":"о новой работе","prep-meaning-extra-11":"готов ко всему","prep-meaning-extra-12":"надо мной"
    };
    const omitted = ["prep-space-extra-6","prep-space-extra-8"];
    return PREP_PRACTICE.flatMap(group => group.tasks.filter(task => !task.passage && !omitted.includes(task.id)).map(task => {
      const topic = task.id === "prep-government-extra-8" ? "meaning" : group.id;
      if(group.id === "meaning" && !meanings[task.id]) throw new Error(`Нет условия для ${task.id}`);
      return pack(task, topic, meanings[task.id] || "");
    }));
  }
  const ids = [1,4,5,6,9,10,11,12,13,15,17,18];
  const constructions = {
    4:["Dzisiaj ___ Anny w domu.","nie ma"],
    5:["Anna ___ lekarzem.","nie jest"],
    12:["Teraz on ___ w pracy.","nie jest"],
    13:["W lodówce ___ mleka.","nie ma"],
    17:["To ___ prawda.","nie jest"]
  };
  const rows = ids.map(id => {
    const task = NEG_PRACTICE.tasks.find(item => item.id === `neg-${id}`);
    if(constructions[id]){
      const row = pack(task, "construction", "Дополните отрицанием: nie ma или nie jest", constructions[id][0], [constructions[id][1]]);
      if(id === 12) row.explanation += " Здесь подлежащее on стоит в именительном. Отсутствие человека можно выразить безлично: Teraz nie ma go w pracy.";
      if(id === 17) row.explanation += " Можно также сказать To nieprawda, но это другая конструкция со слитным написанием.";
      return row;
    }
    return pack(task, [10,11].includes(id) ? "negative" : "case");
  });
  rows.push(pack(PRON_PRACTICE.tasks.find(item => item.id === "pron-25"), "negative"));
  const extra = [
    ["nobody","___ nic nie wie.","Nikt","Никто ничего не знает","Nikt означает «никто»; при сказуемом сохраняется nie."],
    ["never","___ tam nie byłem.",["Nigdy","Ani razu"],"Нейтрально: я никогда, ни разу там не был","Nigdy и ani razu сочетаются с отрицанием сказуемого. W życiu tam nie byłem звучит сильнее: «Я в жизни там не был!»."],
    ["nowhere","___ nie widzę kluczy.","Nigdzie","Нигде не вижу ключей","Nigdzie означает «нигде»; отрицание nie при глаголе сохраняется."],
    ["none","Wczoraj ___ z nich nie przyszedł.",["żaden","nikt","ani jeden"],"Вчера ни один из них не пришёл","Żaden z nich, nikt z nich и ani jeden z nich сочетаются с единственным числом: nie przyszedł."],
    ["to-nobody","Teraz ___ nic nie mówię.","nikomu","Сейчас никому ничего не говорю","Mówię komu? Дательный от nikt: nikomu."],
    ["nothing","Nikt ___ nie wie.",["nic","niczego"],"Никто ничего не знает","Здесь допустимы nic и niczego. При сказуемом сохраняется nie."]
  ];
  return rows.concat(extra.map(([id,prompt,answer,cue,explanation]) => pack({id:`neg-word-${id}`,prompt,answers:[answer].flat(),explanation},"negative",cue)));
}

function sentenceTrainerHTML(name){
  const config = SENTENCE_TRAINERS[name];
  return trainerHTML({
    deck:name, title:config.title, sentence:true,
    kicker:`Тренажёр · заданий: ${trainerSentences(name).length}`,
    wordLang:config.wordLang,
    lead:config.lead || "Дополните пропуск в предложении. Введите только недостающую часть и нажмите Enter. После проверки появится объяснение. Ошибки возвращаются в очередь и сохраняются после перезагрузки.",
    field:config.field || "Пропущенное слово или сочетание",
    filters:[{key:"topic", label:"Тема", values:[["all","все"], ...config.topics]}, ...(config.filters || [])],
    empty:"В этой теме пока нет заданий. Выберите другую тему.",
    noscript:"Для тренажёра нужен JavaScript. Правила и практика этого раздела доступны выше."
  });
}

function trainerHTML(config){
  return `<section class="practice panel trainer${config.sentence ? " trainer-sentence" : ""}" data-trainer="${config.deck}">
    <div class="practice-heading">
      <div><p class="practice-kicker">${config.kicker}</p><h2>${config.title}</h2></div>
      <div class="trainer-score" aria-live="polite" aria-label="Счёт серии"></div>
    </div>
    <p class="lead">${config.lead}</p>
    <div class="trainer-filters">${config.filters.map(filter => `
      <div class="trainer-filter">
        <span class="trainer-legend" id="trainer-${config.deck}-${filter.key}-label">${filter.label}</span>
        <div class="tog trainer-tog" data-trainer-filter="${filter.key}" role="group" aria-labelledby="trainer-${config.deck}-${filter.key}-label">${filter.values.map(([value, caption], index) =>
          `<button type="button" data-value="${value}" aria-pressed="${index === 0}">${caption}</button>`).join("")}</div>
      </div>`).join("")}
    </div>
    <p class="trainer-stats" data-trainer-stats hidden></p>
    <div class="trainer-stage" data-trainer-stage hidden>
      <p class="trainer-meta"><span data-trainer-chip="0"></span><span data-trainer-chip="1"></span><span data-trainer-chip="2" hidden></span></p>
      <p class="trainer-cue" data-trainer-cue hidden></p>
      <p class="trainer-word" lang="${config.wordLang || "pl"}" data-trainer-word></p>
      <form class="trainer-form" data-trainer-form novalidate>
        <label class="trainer-field">
          <span class="trainer-legend">${config.field}</span>
          <input class="trainer-input exercise-control" type="text" lang="pl" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" data-trainer-input>
        </label>
        <div class="trainer-buttons">
          <button class="exercise-button" type="submit" data-trainer-submit>Проверить</button>
          <button class="exercise-link" type="button" data-trainer-skip>Не помню</button>
        </div>
        <div class="trainer-keys" data-trainer-keys role="group" aria-label="Польские буквы">${TRAINER_KEYS.map(letter =>
          `<button class="trainer-key" type="button" data-key="${letter}" aria-label="Вставить ${letter}">${letter}</button>`).join("")}</div>
      </form>
      <p class="trainer-feedback" aria-live="polite" data-trainer-feedback></p>
    </div>
    <p class="trainer-empty" data-trainer-empty hidden>${config.empty}</p>
    <noscript><p class="note">${config.noscript}</p></noscript>
    <div class="practice-actions"><button type="button" class="exercise-link" data-trainer-reset>Сбросить счёт и ошибки</button></div>
  </section>`;
}

function verbTrainerHTML(){
  return trainerHTML({
    deck:"verbs",
    kicker:`Тренажёр · время, лицо и род · глаголов в колоде: ${VERBS.length}`,
    title:"Тренажёр глагольных форм",
    lead:"Задание называет глагол, время, лицо и род. Напишите нужную форму и нажмите Enter. Ошибки возвращаются в очередь и переживают перезагрузку страницы. В прошедшем времени <span class='pl'>otworzyć</span> засчитываются и более редкие формы с <span class='pl'>otwarł-</span>, например <span class='pl'>otwarłem</span>. <a href='https://wsjp.pl/haslo/podglad/16724/otworzyc/4886636/okno'>Парадигма в WSJP PAN</a>.",
    field:"Форма глагола",
    filters:[
      {key:"tense", label:"Время", values:[["all","все"],["present","настоящее"],["past","прошедшее"],["future","будущее"]]},
      {key:"gender", label:"Род", values:[["all","все"],["m","мужской"],["f","женский"],["n","средний"]]}
    ],
    empty:"Для этого сочетания времени и рода форм нет: в настоящем времени род не различается, а в будущем средний род есть только у глаголов несовершенного вида. Выберите прошедшее время либо снимите фильтр рода.",
    noscript:"Тренажёр работает только со скриптами. Все формы, которые он спрашивает, разобраны выше в таблицах спряжений и времён."
  });
}

function adjectiveTrainerHTML(){
  return trainerHTML({
    deck:"adjectives",
    kicker:`Тренажёр · род, степень и падеж · форм в колоде: ${trainerAdjectives().length}`,
    title:"Тренажёр форм прилагательных",
    lead:"Задание называет словарную форму и то, что нужно от неё получить: род, степень сравнения или падеж. Напишите форму и нажмите Enter. Ошибки возвращаются в очередь и переживают перезагрузку страницы.",
    field:"Форма прилагательного",
    filters:[
      {key:"kind", label:"Форма", values:[["all","все"],["gender","род"],["degree","степень"],["case","падеж"]]},
      {key:"gender", label:"Род", values:[["all","все"],["m","мужской"],["f","женский"],["n","средний"],["mos","мужско-личный"],["nmos","немужско-личный"]]}
    ],
    empty:"Для этого сочетания форм нет: степени сравнения спрашиваются в мужском роде, а мужско-личный и немужско-личный род есть только у падежных форм. Снимите один из фильтров.",
    noscript:"Тренажёр работает только со скриптами. Все формы, которые он спрашивает, стоят выше в парадигме и в таблицах степеней сравнения."
  });
}

function caseTrainerHTML(){
  return trainerHTML({
    deck:"nouns",
    kicker:`Тренажёр · семь падежей и два числа · форм в колоде: ${trainerNouns().length}`,
    title:"Тренажёр падежных форм",
    lead:"Задание называет исходную форму, падеж и число: в единственном числе это словарная форма, во множественном - именительный падеж множественного. Напишите нужную форму и нажмите Enter. Ошибки возвращаются в очередь и переживают перезагрузку страницы.",
    field:"Форма существительного",
    filters:[
      {key:"case", label:"Падеж", values:[["all","все"], ...CASES.map(item => [item.id, item.name])]},
      {key:"number", label:"Число", values:[["all","оба"],["sg","единственное"],["pl","множественное"]]}
    ],
    empty:"Для этого падежа в выбранном числе примеров нет. Снимите один из фильтров.",
    noscript:"Тренажёр работает только со скриптами. Все формы, которые он спрашивает, стоят выше в таблицах падежей."
  });
}

const ngrid = list => `<div class="ngrid">${list.map(n =>
  `<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join("")}</div>`;

function renderNum(){
  $("#s-num").innerHTML = `<div class="panel">
    <h2>Числительные</h2>
    <p class="term">по-польски: <span class="pl">liczebniki</span></p>
    <p class="lead">Главная сложность не в самих числах, а в том, какой падеж они требуют от существительного и что делают с глаголом.</p>
    <div class="tip"><b>Три основные модели для целых количественных числительных с немужско-личным существительным в роли подлежащего.</b> При числе <span class="pl">1</span> обычно нужен Mianownik единственного: <span class="pl">jeden dom był</span>. У слов, которые бывают только во множественном, сохраняется множественное: <span class="pl">jedne drzwi były otwarte</span>. Числа <span class="pl">2, 3, 4</span> и составные, последний член которых - <span class="pl">2, 3, 4</span>, кроме 12-14, требуют Mianownik множественного и глагол во множественном: <span class="pl">dwadzieścia dwa domy były</span>. У остальных чисел в этих примерах - Dopełniacz множественного и глагол в среднем роде единственного: <span class="pl">dwadzieścia jeden domów było · pięć osób było</span>.</div>

    <h3>Количественные: 0–20</h3>
    <p class="term">по-польски: <span class="pl">liczebniki główne</span></p>
    ${ngrid(NUM)}
    <h3>Десятки, сотни, тысячи</h3>
    ${ngrid(NUM10)}
    <p class="lead" style="margin-top:10px">Составные пишутся раздельно и без «и»: <span class="pl">dwadzieścia jeden</span> (21) · <span class="pl">sto trzydzieści siedem</span> (137) · <span class="pl">dwa tysiące dwadzieścia sześć</span> (2026).</p>
    <div class="tip"><b>У базовых количественных форм род различается у 1 и 2.</b> <span class="pl">jeden dom · jedna książka · jedno okno</span>; <span class="pl">dwa domy · dwie książki · dwa okna</span>. У мужско-личных групп есть отдельные формы <span class="pl">dwaj, trzej, czterej</span>.</div>

    <h3>Согласование с существительным</h3>
    <div class="scroll"><table class="vt">
      <tr><th>число</th><th>существительное</th><th>пример</th><th>глагол</th></tr>
      ${NAGR.map(n => `<tr><td class="c">${n[0]}</td><td class="g">${n[1]}</td><td class="w">${n[2]}</td><td class="w">${n[3]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">С немужско-личными существительными в составных числительных смотрим на последний член: <span class="pl">22 domy</span>, <span class="pl">25 domów</span>. Исключение - <span class="pl">12-14</span>: в подлежащем они требуют Dopełniacz множественного, <span class="pl">dwanaście domów</span>, не «dwanaście domy». Числа на <span class="pl">1</span> тоже требуют Dopełniacz множественного: <span class="pl">21 domów</span>.</p>

    <h3>Число на что оканчивается?</h3>
    <div class="tip"><b>Быстрая схема.</b> Для обычных существительных число <span class="pl">1</span> даёт единственное число: <span class="pl">jeden dom</span>. Последний член <span class="pl">2-4</span>, кроме 12-14, даёт Mianownik множественного: <span class="pl">22 domy</span>. Все остальные числа требуют Dopełniacz множественного: <span class="pl">21 domów, 25 domów, 30 domów, 114 domów</span>. При указании возраста формы выглядят так же, но после mam это винительный всей группы: <span class="pl">mam 21 lat, 22 lata, 25 lat</span>. Для мужчин есть свои пары: <span class="pl">dwaj studenci / dwóch studentów</span>.</div>

    <h3>Мужско-личные формы</h3>
    <p>С мужско-личным существительным у чисел 2-4 возможны две модели согласования. Сравни падеж существительного и число глагола в таблице.</p>
    <div class="scroll"><table class="vt">
      <tr><th>форма</th><th>существительное</th><th>глагол</th><th>пример</th></tr>
      ${MOSNUM.map(m => `<tr><td class="g">${m[0]}</td><td>${m[1]}</td><td class="dim sm">${m[2]}</td><td class="w">${m[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Что выбрать.</b> <span class="pl">Dwaj studenci czytają</span> и <span class="pl">Dwóch studentów czyta</span> значат одно и то же. При пяти студентах употребляют <span class="pl">pięciu studentów</span>.</div>

    <h3>Число + прилагательное + существительное + глагол</h3>
    <p class="lead">Ниже числительное и существительное составляют подлежащее. При другом управлении меняется падеж всей группы: z jednym dużym domem. Три согласования в одной фразе - здесь и ломается всё, что выучено по отдельности.</p>
    <div class="scroll"><table class="vt">
      <tr><th>число</th><th>группа</th><th>падеж группы</th><th>глагол</th><th>пример</th></tr>
      ${LICZ_GRUPA.map(l => `<tr><td class="c">${l[0]}</td><td class="w flow">${l[1]}</td><td class="dim sm">${l[2]}</td><td class="g">${l[3]}</td><td class="w flow">${l[4]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Прилагательное согласуется с существительным, а не с числительным.</b> В именительном и винительном числовой группы формы типа <span class="pl">pięć, dziesięć, jedenaście</span> требуют Dopełniacz множественного от существительного и согласованного прилагательного: <span class="pl">pięć <b>dużych domów</b></span>, <span class="pl">dziesięć <b>nowych samochodów</b></span>, <span class="pl">pięć <b>dużych książek</b></span>. В косвенных падежах возможна другая форма: <span class="pl">z pięcioma dużymi domami</span> (Narzędnik).</div>
    <div class="tip"><b>Пассив при числительных, которые требуют Dopełniacz множественного, например 5, 11, 21 и 25.</b> В прошедшем времени глагол стоит в среднем роде единственного числа. Если группа с числительным стоит перед сказуемым, базовая форма причастия - Dopełniacz множественного: <span class="pl">Pięć dużych domów <b>zostało sprzedanych</b></span>. Если немужско-личное подлежащее стоит после сказуемого, у причастия возможен и Mianownik: <span class="pl"><b>Zostało sprzedane</b> pięć dużych domów</span>. Сравни с немужско-личной группой на 2-4: <span class="pl">Dwa duże domy <b>zostały sprzedane</b></span>.</div>
    <div class="tip"><b>Женский род ничем не отличается.</b> <span class="pl">dwie duże książki są</span> · <span class="pl">pięć dużych książek jest</span>. В этих примерах различаются dwa / dwie. У числа 1 есть отдельные формы jeden / jedna / jedno.</div>

    <h3>Склонение</h3>
    <div class="scroll"><table class="vt">
      <tr><th>падеж</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
      ${NDEKL.map(d => `<tr><td class="dim">${d[0]}</td><td class="w">${d[1]}</td><td class="w">${d[2]}</td><td class="w">${d[3]}</td><td class="w">${d[4]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Простые числительные от 5 до 19 и названия десятков от 20 до 90 склоняются по образцу <span class="pl">pięć</span>: <span class="pl">pięciu, pięciu, pięć / pięciu, pięcioma, pięciu</span>. В Biernik форма зависит от рода: <span class="pl">widzę pięć domów</span>, но <span class="pl">widzę pięciu studentów</span>. <span class="pl">Sto</span> и сотни имеют свои модели. В <span class="pl">Narzędnik</span> женское <span class="pl">dwiema</span> сохраняет род.</p>

    <h3>Порядковые</h3>
    <p class="term">по-польски: <span class="pl">liczebniki porządkowe</span></p>
    ${ngrid(ORD)}
    <p class="lead" style="margin-top:10px">Склоняются как обычные прилагательные: <span class="pl">pierwszy, pierwszego, pierwszemu…</span> Если десятки и единицы выражены отдельными словами, оба слова становятся порядковыми: <span class="pl">tysiąc dziewięćset dziewięćdziesiąty dziewiąty</span>. В остальных примерах порядковым становится только последнее слово: <span class="pl">tysiąc dziewięćset jedenasty · tysiąc osiemset pierwszy · tysiąc osiemsetny</span>. Круглые тысячи образуют одно слово: <span class="pl">dwutysięczny</span> (2000-й).</p>

    <h3>Собирательные</h3>
    <p class="term">по-польски: <span class="pl">liczebniki zbiorowe</span></p>
    <p>Типичны при детях, смешанных группах людей и словах без единственного числа, но не обязательны во всех контекстах. В Mianownik и Biernik существительное обычно стоит в Dopełniacz множественного, а глагол при подлежащем - в среднем роде единственного: <span class="pl">troje dzieci bawiło się</span>. В косвенных падежах склоняется вся группа: <span class="pl">nie ma trojga dzieci · przyglądam się trojgu dzieciom · idę z trojgiem dzieci · mówię o trojgu dzieciach</span>. Исключение - <span class="pl">oboje rodzice</span>: Mianownik и обычное согласование.</p>
    <div class="scroll"><table>
      <tr><th>форма</th><th>перевод</th><th>пример</th></tr>
      ${ZBIOR.map(z => `<tr><td class="g">${z[0]}</td><td class="dim">${z[1]}</td><td class="w">${z[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><span class="pl">Troje dzieci bawiło się w ogrodzie.</span> - глагол в среднем роде единственного числа. Три женщины - это <span class="pl">trzy kobiety</span>, а мужчина с женщиной - <span class="pl">dwoje ludzi</span>.</div>

    <h3>Который час</h3>
    <p><span class="pl">Która jest godzina?</span> - час называют порядковым числительным женского рода: <span class="pl">jest pierwsza, druga, trzecia</span>. На вопрос <span class="pl">o której?</span> - Miejscownik: <span class="pl">o pierwszej, o drugiej</span>.</p>
    <div class="scroll"><table>
      <tr><th>время</th><th>как говорят</th><th>«во сколько»</th></tr>
      ${GODZ.map(g => `<tr><td class="c">${g[0]}</td><td class="w">${g[1]}</td><td class="g">${g[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Ловушка.</b> <span class="pl">wpół do trzeciej</span> - это 2:30, «половина третьего», а не половина четвёртого.</div>

    <p class="lead">При чтении расписания или записи времени в 24-часовом формате час называют числом, а минуты просто перечисляют. Конструкции <span class="pl">po</span>, <span class="pl">za</span> и <span class="pl">wpół do</span> относятся к разговорному способу назвать время.</p>
    <div class="scroll"><table>
      <tr><th>время</th><th>официально · «во сколько»</th></tr>
      ${GODZ_URZ.map(g => `<tr><td class="c">${g[0]}</td><td class="w">${g[1]} · ${g[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Минуты после часа не склоняются.</b> <span class="pl">o piętnastej trzydzieści</span>, не «o piętnastej trzydziestej»: меняется только название часа. В составном часе меняются оба слова: <span class="pl">o dwudziestej pierwszej</span>. Одно и то же время, 15:30, в разговоре можно назвать <span class="pl">wpół do czwartej po południu</span>, а при чтении расписания <span class="pl">piętnasta trzydzieści</span>.</div>

    <h3>Дни недели</h3>
    <div class="scroll"><table>
      <tr><th>день</th><th>«в какой день»</th><th>перевод</th></tr>
      ${DNI.map(d => `<tr><td class="w">${d[0]}</td><td class="g">${d[1]}</td><td class="dim">${d[2]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">«В какой день» - предлог <span class="pl">w</span> + Biernik. Перед <span class="pl">wtorek</span> предлог удлиняется: <span class="pl">we wtorek</span>.</p>

    <h3>Месяцы и даты</h3>
    <div class="scroll"><table>
      <tr><th>месяц</th><th>Dopełniacz</th><th>перевод</th></tr>
      ${MIES.map(m => `<tr><td class="w">${m[0]}</td><td class="g">${m[1]}</td><td class="dim">${m[2]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll"><table class="gap">
      <tr><td style="width:38%">Какое сегодня число?</td><td class="w">Którego dzisiaj mamy?</td></tr>
      <tr><td>Сегодня 5 мая.</td><td class="w">Dzisiaj jest piąty maja. · Mamy piątego maja.</td></tr>
      <tr><td>5 мая (когда?)</td><td class="w">piątego maja</td></tr>
      <tr><td>в 2026 году</td><td class="w">w dwa tysiące dwudziestym szóstym roku</td></tr>
      <tr><td>в 1999 году</td><td class="w">w tysiąc dziewięćset dziewięćdziesiątym dziewiątym roku</td></tr>
    </table></div>
    <div class="tip"><b>Дата = порядковое + месяц в Dopełniacz.</b> В дате без предлога число ставят в Dopełniacz в ответе на «когда»: <span class="pl">Urodziłem się dwudziestego trzeciego lipca.</span> В годах склоняется только хвост, перед младшими разрядами «tysiąc dziewięćset» остаётся как есть. Но 1900 год - <span class="pl">tysiąc dziewięćsetny rok</span>.</div>

    <h3>Отрезки времени</h3>
    <p class="lead">Чтобы выбрать предлог, различай момент в будущем, длительность действия и время, за которое оно завершилось.</p>
    <div class="scroll"><table class="vt">
      <tr><th>конструкция</th><th>значение</th><th>примеры</th></tr>
      ${CZAS_WYR.map(c => `<tr><td class="c">${c[0]}</td><td class="dim flow">${c[1]}</td><td class="g flow">${c[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>В ответе на «когда?» <span class="pl">za tydzień</span> значит «через неделю».</b> Сравни: <span class="pl">Wrócę za tydzień</span> - вернусь через неделю; <span class="pl">Byłem tam przez tydzień</span> - пробыл там неделю; <span class="pl">Zrobię to w ciągu tygodnia</span> - сделаю это в течение недели.</div>
    <div class="tip"><b>Срок поездки - через <span class="pl">na</span>.</b> <span class="pl">Jadę do Polski na tydzień</span> - на сколько еду. <span class="pl">Byłem w Polsce przez tydzień</span> - сколько там пробыл. Русское «на неделю» тянет <span class="pl">na</span> в обе фразы, но во второй возможен также срок без предлога: <span class="pl">Byłem w Polsce tydzień</span>.</div>
    <div class="tip"><b>Предлог <span class="pl">w</span> в ответе на «когда?» употребляется с двумя падежами.</b> Дни недели и некоторые названия периодов стоят в Biernik: <span class="pl">w poniedziałek, w sobotę, w weekend, w święta, w wakacje, w ferie</span>. Для указания на конкретную неделю, месяц или год типичен Miejscownik: <span class="pl">w tym tygodniu, w maju, w 2026 roku</span>. Длина периода падеж не определяет: <span class="pl">w dzień</span> и <span class="pl">w nocy</span> стоят в разных падежах. В ответе на «за сколько времени?» употребляется Biernik: <span class="pl">Przeczytałem tę książkę w tydzień</span> (прочитал эту книгу за неделю).</div>
    <div class="tip"><b>Часть времени вообще обходится без предлога.</b> <span class="pl">rano, wieczorem, nocą, latem, zimą</span> - формы без <span class="pl">w</span>. При этом <span class="pl">w nocy</span> и <span class="pl">nocą</span> сосуществуют, а <span class="pl">rankiem</span> также употребляется в значении <span class="pl">rano</span>.</div>

    <h3>Возраст, деньги, счёт</h3>
    <div class="scroll"><table>
      <tr><td style="width:38%">Сколько тебе лет?</td><td class="w">Ile masz lat?</td></tr>
      <tr><td>1 / числа с последним членом 2-4 (кроме 12-14) / остальные</td><td class="w">rok · lata · lat - <span class="g">mam 21 lat, 22 lata, 25 lat</span></td></tr>
      <tr><td>деньги</td><td class="w">złoty · złote · złotych - <span class="g">2 złote, 5 złotych, 22 złote</span></td></tr>
      <tr><td>неточный счёт</td><td class="w">kilka · kilkanaście (11–19) · kilkadziesiąt · parę</td></tr>
    </table></div>
    <div class="tip"><b><span class="pl">ile / ilu</span>: сначала определи падеж всей группы.</b> В Mianownik и Biernik после <span class="pl">ile</span> существительное стоит в Dopełniacz множественного числа: <span class="pl">ile osób, ile lat, ile pieniędzy</span>; у несчётных слов с единственным числом - в единственном: <span class="pl">ile czasu, ile cukru</span>. С мужско-личным существительным - форма <span class="pl">ilu</span>: <span class="pl">ilu studentów, ilu ludzi</span>, а глагол обычно в среднем роде единственного числа: <span class="pl">Ilu ludzi przyszło?</span> В косвенных падежах склоняется вся группа: <span class="pl">Ilu studentom pomogłeś? · O ilu osobach mówisz? · Z iloma osobami rozmawiałeś?</span></div>

    <h3>Дроби</h3>
    <p class="term">по-польски: <span class="pl">ułamki</span></p>
    <div class="scroll"><table class="vt">
      <tr><th>число</th><th>как называется</th><th>примеры</th></tr>
      ${ULAM.map(u => `<tr><td class="c">${u[0]}</td><td class="w">${u[1]}</td><td class="g flow">${u[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">półtora</span> или <span class="pl">półtorej</span>.</b> Форма числительного 1,5 зависит от рода: <span class="pl">półtora roku, półtora kilo</span> - мужской и средний, <span class="pl">półtorej godziny, półtorej minuty</span> - женский. После <span class="pl">pół</span> и <span class="pl">półtora</span> обычно нужен Dopełniacz. Сравни <span class="pl">za półtora roku</span> «через полтора года» и <span class="pl">przed półtora rokiem</span> «полтора года назад»: во второй конструкции <span class="pl">rokiem</span> стоит в Narzędnik. <a href="https://nck.pl/projekty-kulturalne/projekty/ojczysty-dodaj-do-ulubionych/ciekawostki-jezykowe/za-poltora-miesiaca-przed-poltora-rokiem,cltt,p">Пояснение NCK</a>.</div>

    <h3>Десятичные</h3>
    <table>
      ${DZIES.map(d => `<tr><td style="width:22%" class="c">${d[0]}</td><td class="w">${d[1]}</td></tr>`).join("")}
    </table>
    <p class="lead">В обычном польском тексте дробную часть отделяют запятой. При чтении её называют <span class="pl">przecinek</span>.</p>

    <h3>Проценты</h3>
    <table>
      ${PROCENT.map(p => `<tr><td style="width:22%" class="c">${p[0]}</td><td class="w">${p[1]}</td></tr>`).join("")}
    </table>
    <div class="tip"><b><span class="pl">procent</span> после количественного числительного.</b> В Mianownik, Dopełniacz и Biernik форма обычно остаётся <span class="pl">procent</span>: <span class="pl">dwa procent, pięć procent, sto procent</span>. Исключение в Dopełniacz с <span class="pl">jeden</span>: <span class="pl">jednego procenta / jednego procentu</span>. В Celownik, Narzędnik и Miejscownik форма склоняется: <span class="pl">stu procentom, z pięcioma procentami, o czterdziestu procentach</span>. После дробных числительных форма застывает во всех падежах: <span class="pl">pół procent, półtora procent, dwa i pół procent, o pięciu i pół procent</span>.</div>

  </div>${topicPracticeHTML(NUM_PRACTICE, "numeral")}`;
}

function renderPart(){
  $("#s-part").innerHTML = `<div class="panel">
    <h2>Частицы</h2>
    <p class="term">по-польски: <span class="pl">partykuły</span></p>
    <p class="lead">Здесь собраны частицы и другие короткие неизменяемые слова, которые меняют оттенок высказывания. Постоянного русского перевода у них обычно нет: значение задаёт конструкция и интонация. Часть из них по разряду ближе к союзам, и это отмечено в таблице.</p>

    <h3>Рабочий минимум</h3>
    <div class="scroll"><table class="vt">
      <tr><th>частица</th><th>значение</th><th>примеры</th><th></th></tr>
      ${PART.map(p => `<tr><td class="w">${p[0]}</td><td class="dim sm">${p[1]}</td>
        <td class="g">${p[2]}</td><td class="note">${p[3]}</td></tr>`).join("")}
    </table></div>

    <h3>Разряды</h3>
    <div class="scroll"><table>
      <tr><th>разряд</th><th>слова и элементы</th><th>пример</th></tr>
      ${PARTKL.map(k => `<tr><td class="dim">${k[0]}</td><td class="w">${k[1]}</td><td class="g">${k[2]}</td></tr>`).join("")}
    </table></div>

    <h3>Неопределённость: -ś, -kolwiek, byle</h3>
    <div class="scroll"><table>
      <tr><th>элемент</th><th>значение</th><th>примеры</th></tr>
      ${NIEOKR.map(n => `<tr><td class="c">${n[0]}</td><td class="dim">${n[1]}</td><td class="w">${n[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Двойное отрицание обязательно.</b> <span class="pl">Nikt nic nie wie.</span> · <span class="pl">Nigdy tam nie byłem.</span> - <span class="pl">nie</span> при сказуемом остаётся, даже когда уже есть <span class="pl">nikt</span> или <span class="pl">nigdy</span>. В стандартном английском используется другая модель: <span class="pl">Nobody knows</span>.</div>

    <h3>Слитно или раздельно</h3>
    <div class="scroll"><table class="vt">
      <tr><th>как</th><th>правило</th><th>примеры</th></tr>
      ${PARTPIS.map(p => `<tr><td class="${p[0].startsWith("слитно")?"c":"cq"}">${p[0]}</td><td>${p[1]}</td><td class="w">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Норма с 1 января 2026 года.</b> Теперь <span class="pl">nie</span> пишется слитно с прилагательными и образованными от них наречиями во всех степенях: <span class="pl">nielepszy, nienajlepszy, niegorzej, nienajlepiej</span>. В старых словарях и текстах ещё встречается прежнее раздельное написание.</div>
    <div class="tip"><b>Но слитно не везде.</b> Реформа сняла зависимость от степени сравнения, а не все случаи раздельного написания. <span class="pl">nie</span> остаётся отдельным словом при явном противопоставлении (<span class="pl">nie czarne, ale białe</span>), при промежуточном состоянии (<span class="pl">Film był nie najlepszy, ale też nie najgorszy</span>), после <span class="pl">wcale</span> и <span class="pl">bynajmniej</span>, когда они усиливают отрицание (<span class="pl">Wcale nie śmieszny ten żart</span>), при <span class="pl">ani</span> (<span class="pl">woda nie gorąca ani nie zimna</span>), а также в сочетаниях <span class="pl">byle nie, gdyby nie, jeszcze nie, już nie, tylko nie</span>, когда <span class="pl">nie</span> отдельно отрицает следующее слово. В сочетании с <span class="pl">już</span> проверь смысл: <span class="pl">To już nieaktualne</span> - «это уже неактуально», слово <span class="pl">nieaktualne</span> сохраняет слитное написание. Так же в <span class="pl">To wcale niezły pomysł</span> («Это вполне неплохая идея») <span class="pl">niezły</span> пишется слитно.</div>
    <div class="tip"><b><span class="pl">by</span> подвижна.</b> С личной формой глагола она пишется слитно: <span class="pl">zrobiłbym</span>. В условном наклонении её можно поставить отдельно, например после местоимения: <span class="pl">Ja bym to zrobił</span> · <span class="pl">On by to zrobił</span> · <span class="pl">My byśmy dokończyli</span>. Слова вроде <span class="pl">jakżeby</span> пишутся слитно.</div>
    <div class="tip"><b>-że усиливает и подгоняет приказ.</b> <span class="pl">Idź!</span> - команда, <span class="pl">Idźże!</span> - нетерпеливое «ну иди же!». Пишется слитно и без дефиса: <span class="pl">chodźże, weźże, dajże</span>.</div>

    <h3>Разговорные смазки</h3>
    <p class="lead">Короткие обороты, которыми поляки склеивают живую речь: они почти ничего не добавляют к содержанию, но без них разговор звучит рублено и слишком по-учебному. Лингвисты называют их дискурсивными маркерами. Некоторые из них подходят только для разговора, другие уместны и на письме, например <span class="pl">w każdym razie</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>оборот</th><th>значение</th><th>примеры</th><th></th></tr>
      ${POTOCZNE.map(p => `<tr><td class="w">${p[0]}</td><td class="dim sm">${p[1]}</td>
        <td class="g">${p[2]}</td><td class="note">${p[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Когда оборот становится словом-паразитом.</b> <span class="pl">jakby</span> и <span class="pl">tak jakby</span>, вставленные через слово, - это польское «как бы», и режут слух они так же: <span class="pl">To było jakby dziwne</span>. Само по себе слово нормальное: <span class="pl">Wygląda, jakby nie spał</span> - «как будто», <span class="pl">Jakby co, dzwoń</span> - «если что». <span class="pl">Generalnie</span> может значить «в целом»; проверяй, добавляет ли оно этот смысл в твою фразу. <span class="pl">znaczy się</span> - разговорный вариант <span class="pl">to znaczy</span>, уместный в неформальной речи и в записи диалога.</div>
    <div class="tip"><b><span class="pl">Dokładnie!</span> как отдельная реплика может означать «вот именно».</b> В WSJP это употребление отмечено как вызывающее нормативные возражения. Нейтральные реплики согласия: <span class="pl">No właśnie!</span> и <span class="pl">Otóż to!</span> В роли наречия <span class="pl">dokładnie</span> означает «тщательно, точно» - <span class="pl">Przeczytaj to dokładnie</span>.</div>

    <h3>Готовые реплики</h3>
    <table>
      <tr><td style="width:34%" class="w">No dobra. · No jasne. · No pewnie.</td><td>ну ладно · конечно, ясное дело · ну конечно</td></tr>
      <tr><td class="w">No właśnie! · Otóż to!</td><td>вот именно</td></tr>
      <tr><td class="w">Raczej nie. · Chyba nie.</td><td>скорее нет - мягкий отказ</td></tr>
      <tr><td class="w">Ależ oczywiście!</td><td>ну разумеется</td></tr>
      <tr><td class="w">Akurat!</td><td>ага, как же - с иронией</td></tr>
      <tr><td class="w">Przecież mówiłem.</td><td>я же говорил</td></tr>
      <tr><td class="w">Może być.</td><td>сойдёт, пойдёт</td></tr>
      <tr><td class="w">Oby!</td><td>дай бог</td></tr>
    </table>
    <div class="tip"><b>Три ложных друга.</b> <span class="pl">no</span> - это «ну», а «но» будет <span class="pl">ale</span>. <span class="pl">owszem</span> - «да, конечно», ничего общего с «совсем». <span class="pl">niby</span> - «якобы», а не «небо».</div>
  </div>${topicPracticeHTML(PART_PRACTICE, "particle")}${sentenceTrainerHTML("phrases")}`;
}

function renderQ(){
  $("#s-q").innerHTML = `<div class="panel">
    <h2>Вопросы</h2>
    <p class="term">по-польски: <span class="pl">pytania · zaimki pytające</span></p>
    <p class="lead">Общий вопрос строится с <span class="pl">czy</span> или одной вопросительной интонацией, частный - с вопросительным словом. Русский и белорусский дают хорошую опору для <span class="pl">gdzie / dokąd / skąd</span>; особого внимания требует польское противопоставление <span class="pl">jaki / który</span>.</p>

    <h3>Общий вопрос: czy</h3>
    <p><span class="pl">czy</span> открывает вопрос, на который отвечают «да / нет»: <span class="pl">Czy jesteś głodny? Czy lubisz kawę?</span> Если вопросительность и так понятна из контекста, знака вопроса или интонации, частицу можно опустить: <span class="pl">Czy masz czas? = Masz czas?</span> Обе модели нормативны и в устной, и в письменной речи. Вежливость создают вся конструкция и форма обращения: <span class="pl">Czy ma pani chwilę? · Ma pani chwilę? · Mógłby mi pan pomóc?</span></p>
    <div class="scroll"><table class="vt">
      <tr><th>тип вопроса</th><th>пример</th><th>ожидаемый ответ</th></tr>
      <tr><td>да / нет</td><td class="w">Czy pijesz kawę?</td><td class="g">Tak. / Nie.</td></tr>
      <tr><td>выбор</td><td class="w">Wolisz kawę czy herbatę?</td><td class="g">Herbatę.</td></tr>
    </table></div>
    <div class="tip"><b>В альтернативном вопросе <span class="pl">czy</span> значит «или» и соединяет варианты.</b> Сравни: <span class="pl">Czy pijesz kawę?</span> спрашивает о самом факте, а <span class="pl">Kawa czy herbata?</span> просит выбрать один из вариантов.</div>

    <h3>Вопросительные слова</h3>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>значение</th><th>пример</th></tr>
      ${QWORDS.map(q => `<tr><td class="w">${q[0]}</td><td class="dim">${q[1]}</td><td class="g">${q[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">Ile</span> или <span class="pl">ilu</span>.</b> В Mianownik и Biernik с мужско-личным существительным употребляется <span class="pl">ilu</span>: <span class="pl">Ilu studentów przyszło?</span> В этих же падежах с другими группами - <span class="pl">ile</span>: <span class="pl">Ile studentek przyszło? · Ile osób przyszło?</span> В косвенных падежах выбирай форму по падежу всей группы: <span class="pl">ilu studentom</span>, <span class="pl">z iloma osobami</span>; полное склонение разобрано в разделе <a href="#s-num">Числительные</a>.</div>

    <h3>Прямой и косвенный вопрос</h3>
    <p class="term">по-польски: <span class="pl">pytanie zależne</span></p>
    <div class="scroll"><table class="vt">
      <tr><th>прямой вопрос</th><th>косвенный вопрос</th></tr>
      <tr><td class="w">Czy przyjdzie?</td><td class="g">Nie wiem, czy przyjdzie.</td></tr>
      <tr><td class="w">Gdzie mieszka?</td><td class="g">Powiedz, gdzie mieszka.</td></tr>
    </table></div>
    <div class="tip"><b>В косвенном вопросе сохраняется <span class="pl">czy</span> или вопросительное слово.</b> Перед придаточной частью ставится запятая, а конечный знак определяется главной частью: <span class="pl">Chciałam zapytać, czy jutro jest zebranie.</span> Сравни: <span class="pl">Czy możesz powiedzieć, gdzie jest bank?</span> Подробнее - в разделе <a href="#s-conj">Союзы</a>.</div>

    <h3>Место и направление: одна система</h3>
    <div class="scroll"><table class="vt">
      <tr><th>вопрос</th><th>что спрашиваем</th><th>ответ</th></tr>
      <tr><td class="w flow">Gdzie jesteś?</td><td class="flow">где - положение</td><td class="g flow">W domu. · Tutaj.</td></tr>
      <tr><td class="w flow">Dokąd idziesz?</td><td class="flow">куда - цель движения</td><td class="g flow">Do domu. · Tam.</td></tr>
      <tr><td class="w flow">Skąd wracasz?</td><td class="flow">откуда - исходная точка</td><td class="g flow">Z pracy. · Stamtąd.</td></tr>
      <tr><td class="w flow">Którędy iść?</td><td class="flow">каким путём</td><td class="g flow">Tędy. · Tamtędy.</td></tr>
    </table></div>
    <div class="tip"><b>В разговоре <span class="pl">gdzie</span> часто заменяет <span class="pl">dokąd</span>.</b> <span class="pl">Gdzie idziesz?</span> звучит естественно, но точная система различает положение <span class="pl">gdzie?</span> и направление <span class="pl">dokąd?</span>. Пары ответов: <span class="pl">tu / tutaj</span> - здесь, а при движении также сюда (<span class="pl">Chodź tutaj</span>); <span class="pl">tam</span> - там/туда, <span class="pl">stąd</span> - отсюда, <span class="pl">stamtąd</span> - оттуда, <span class="pl">tędy / tamtędy</span> - этим/тем путём.</div>
    <h3>В придаточном места</h3>
    <div class="scroll"><table class="vt">
      <tr><th>связка</th><th>пример</th></tr>
      <tr><td class="w flow">tam, gdzie…</td><td class="g flow">Zostań tam, gdzie jesteś.</td></tr>
      <tr><td class="w flow">tam, dokąd…</td><td class="g flow">Idź tam, dokąd prowadzi ta droga.</td></tr>
      <tr><td class="w flow">stamtąd, skąd…</td><td class="g flow">Wrócił stamtąd, skąd wyjechał.</td></tr>
      <tr><td class="w flow">tędy, którędy…</td><td class="g flow">Idź tędy, którędy szliśmy wczoraj.</td></tr>
    </table></div>

    <h3>kto и co: склонение</h3>
    <p class="lead">Падеж вопросительного слова определяется его ролью в предложении. Для дополнения проверь управление глагола или предлога. Отсюда <span class="pl">Czego szukasz?</span>, а не «Co szukasz?».</p>
    <table>
      <tr><th>падеж</th><th>kto</th><th>co</th></tr>
      ${KTO_CO.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td></tr>`).join("")}
    </table>
    <div class="tip"><b>Падеж диктует глагол.</b> <span class="pl">szukać czego? → Czego szukasz?</span> · <span class="pl">pomagać komu? → Komu pomagasz?</span> · <span class="pl">interesować się czym? → Czym się interesujesz?</span> · <span class="pl">bać się czego? → Czego się boisz?</span> Полный список - во вкладке Глаголы → Управление.</div>
    <div class="tip"><b>У <span class="pl">czemu</span> два употребления.</b> Это Celownik от <span class="pl">co</span>: <span class="pl">Czemu się przyglądasz? - Obrazowi.</span> Одновременно разговорное <span class="pl">czemu</span> значит «почему»: <span class="pl">Czemu jesteś smutny? - Bo tęsknię.</span> Нейтральный синоним - <span class="pl">dlaczego</span>.</div>

    <h3>Вся семья: ktoś, nikt, ktokolwiek</h3>
    <p class="lead">Приставка и суффикс едут на готовой форме: склоняется середина, а не край. Выучив <span class="pl">kto / co</span>, получаешь ещё три ряда бесплатно.</p>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>значение</th><th>косвенные формы</th></tr>
      ${KTO_RODZ.map(r => `<tr><td class="w">${r[0]}</td><td class="dim">${r[1]}</td><td class="g flow">${r[2].replace("||","<br>")}</td></tr>`).join("")}
    </table></div>

    <h3>jaki или który</h3>
    <p><span class="pl">jaki</span> обычно спрашивает о качестве или типе: <span class="pl">Jaki jest ten film? - Nudny. · Jakiego języka się uczysz? - Polskiego.</span> Для выбора из известного набора обычно используют <span class="pl">który</span>: <span class="pl">Który film chcesz obejrzeć? - Ten pierwszy.</span> В некоторых вопросах <span class="pl">jaki</span> тоже позволяет назвать конкретный вариант: <span class="pl">Jaki dziś dzień? - Poniedziałek.</span> В русском тоже есть «какой» и «который», но границы их употребления не совпадают с польскими полностью, поэтому ориентируйся на тип выбора, а не на дословный перевод.</p>
    <div class="scroll"><table>
      <tr><td style="width:46%" class="w">Jaki masz samochód?</td><td>какой у тебя автомобиль (марка, качество - открытый вопрос)</td></tr>
      <tr><td class="w">Który z tych samochodów jest twój?</td><td>который из этих (выбор из конкретного набора)</td></tr>
    </table></div>

    <h3>czyj: вопрос о владельце</h3>
    <p class="lead"><span class="pl">Czyj</span> согласуется не с владельцем, а с предметом: <span class="pl">Czyj to telefon? · Czyja to torba? · Czyje to klucze?</span> Падеж задаёт роль этого предмета в вопросе: <span class="pl">Czyjej torby szukasz?</span></p>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. мужско-личное</th><th>мн. остальное</th></tr>
      ${CZYJ.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>

    <h3>Вопросы с предлогом</h3>
    <p class="lead">Предлог всегда идёт перед вопросительным словом, никогда не остаётся в конце, как в английском.</p>
    <div class="scroll"><table class="vt">
      <tr><th>вопрос</th><th>значение</th><th>пример</th></tr>
      ${QPREP.map(q => `<tr><td class="w">${q[0]}</td><td class="dim">${q[1]}</td><td class="g">${q[2]}</td></tr>`).join("")}
    </table></div>

    <h3>który: склонение в вопросах</h3>
    <p class="lead">Склоняется как прилагательное <span class="pl">dobry</span> - та же парадигма, что уже знакома по прилагательным.</p>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. мужско-личное</th><th>мн. остальное</th></tr>
      ${KTORY.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>

    <h3>który как относительное местоимение</h3>
    <p class="term">по-польски: <span class="pl">zaimek względny · zdanie względne</span></p>
    <p>Присоединяет придаточное к существительному. Род и число - от существительного, к которому относится; падеж - от того, какую роль który играет внутри своего придаточного.</p>
    <div class="scroll"><table>
      ${KTORY_SENT.map(k => `<tr><td style="width:36%" class="w">${k[0]}</td><td class="dim sm">${k[1]}</td><td class="g sm">${k[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">Który</span> связывает существительное с уточняющим придаточным.</b> Вместо двух фраз <span class="pl">To jest sklep. Pracuję w tym sklepie.</span> получаем одну: <span class="pl">To jest sklep, w którym pracuję.</span> Другие средства строят другие типы придаточных: <span class="pl">tam, gdzie… · ten, kto… · nie wiem, czy…</span></div>
  </div>${topicPracticeHTML(QUESTION_PRACTICE, "question")}`;
}

function renderNeg(){
  $("#s-neg").innerHTML = `<div class="panel">
    <h2>Отрицание</h2>
    <p class="term">по-польски: <span class="pl">przeczenie</span></p>
    <p class="lead">Отрицательные слова согласуются с <span class="pl">nie</span> при сказуемом, а прямое дополнение из Biernik обычно переходит в Dopełniacz. Множественное отрицание похоже на русское и белорусское, но падеж объекта требует отдельного внимания.</p>

    <h3>Множественное отрицание обязательно</h3>
    <div class="scroll"><table class="vt">
      <tr><th>пример</th><th>перевод</th><th></th></tr>
      ${NEG_MULTI.map(n => `<tr><td class="w">${n[0]}</td><td class="dim">${n[1]}</td><td class="note">${n[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Если отрицательное слово относится к сказуемому, сказуемое тоже получает <span class="pl">nie</span>.</b> <span class="pl">Nikt nie przyszedł. · Nikogo nie widzę. · O niczym nie myślę. · Żaden student nie odpowiedział.</span> Но в короткой реплике без сказуемого ставить <span class="pl">nie</span> некуда: <span class="pl">Kto dzwonił? - Nikt. · Ani słowa!</span></div>

    <h3>Родительный при отрицании</h3>
    <p>Если утвердительный глагол требует прямое дополнение в Biernik, при отрицании это дополнение обычно переходит в Dopełniacz. Другие падежи одного только отрицания не меняются.</p>
    <div class="scroll"><table class="vt">
      <tr><th>утверждение</th><th>отрицание</th><th>что изменилось</th></tr>
      ${NEG_OBJECT.map(n => `<tr><td class="w">${n[0]}</td><td class="g">${n[1]}</td><td class="note">${n[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Сначала найди падеж без отрицания.</b> Беспредложное прямое дополнение в Biernik обычно переходит в Dopełniacz. После предлога падеж сохраняется: <span class="pl">Nie czekam na Annę</span>. При контрасте <span class="pl">nie</span> может отрицать не сказуемое, а один член: <span class="pl">Widziałem nie Annę, lecz Marię.</span> Здесь глагол утвердительный, поэтому обе формы остаются в Biernik.</div>

    <h3>Склонение nikt / nic</h3>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>nikt</th><th>nic</th></tr>
      ${NIKT_DEKL.map(n => `<tr><td class="dim">${n[0]}</td><td class="w">${n[1]}</td><td class="w">${n[2]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Падеж выбирают по управлению глагола или предлога: <span class="pl">nie widzę nikogo · nie pomagam nikomu · nie rozmawiam z nikim · nie myślę o niczym</span>. Предлог ставится перед всей польской формой: <span class="pl">z nikim, o niczym, bez nikogo, bez niczego</span>, в отличие от русских и белорусских сочетаний типа «ни с кем».</p>

    <h3>nie ma или nie jest</h3>
    <p>У <span class="pl">nie ma</span> две разные конструкции. Безличное <span class="pl">nie ma + Dopełniacz</span> сообщает об отсутствии: <span class="pl">W lodówce nie ma mleka.</span> Личное <span class="pl">on nie ma</span> - это обычное отрицание глагола <span class="pl">mieć</span>: <span class="pl">On nie ma czasu.</span> Форма <span class="pl">nie jest</span> отрицает <span class="pl">być</span> при явном или понятном из контекста подлежащем: <span class="pl">Ona nie jest lekarką. · Ona nie jest w domu.</span></p>
    <div class="scroll"><table class="vt">
      <tr><th>пример</th><th>падеж</th><th>смысл</th></tr>
      ${NIEMA_JEST.map(n => `<tr><td class="g">${n[0]}</td><td class="c">${n[1]}</td><td class="dim sm">${n[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Смотри на конструкцию, а не на русский перевод «нет».</b> В безличной модели нет подлежащего в Mianownik: <span class="pl">Nie ma Anny. · Nie było Anny.</span> С названным подлежащим различай обладание и <span class="pl">być</span>: <span class="pl">Anna nie ma czasu</span>, но <span class="pl">Anna nie jest w domu</span>. Пара <span class="pl">Jej nie ma w domu / Ona nie jest w domu</span> противопоставляет отсутствие человека и отрицание его местонахождения.</div>

    <h3>ani… ani и żaden</h3>
    <p><span class="pl">Ani… ani</span> соединяет отрицаемые элементы; перед повторным <span class="pl">ani</span> ставится запятая. Если отрицаем сам глагол, при нём остаётся <span class="pl">nie</span>: <span class="pl">Nie mam ani czasu, ani pieniędzy.</span> Если <span class="pl">ani… ani</span> отрицает только перечисленные признаки, глагол может остаться утвердительным: <span class="pl">jest operatywny, ale ani bogaty, ani skomplikowany</span>. В коротком <span class="pl">Ani słowa!</span> глагола нет.</p>
    <p class="lead"><span class="pl">Żaden / żadna / żadne</span> - «никакой»: <span class="pl">Żaden z nich nie przyszedł. · Nie mam żadnego problemu.</span> Согласуется с существительным и склоняется по местоименному типу: <span class="pl">żadnego, żadnej, żadnym</span>. В предложной группе без сказуемого дополнительное <span class="pl">nie</span> не нужно: <span class="pl">bez żadnego problemu</span>.</p>
    <div class="tip"><b>Не путай отрицание возможности и обязанности.</b> <span class="pl">Nie muszę iść</span> - не обязан, <span class="pl">nie mogę iść</span> - не могу, <span class="pl">nie wolno iść</span> - нельзя. Подробнее - в разделах <a href="#s-verbs">Глаголы</a> и <a href="#s-impers">Безличные конструкции</a>. Слитное и раздельное написание <span class="pl">nie</span> разобрано в разделе <a href="#s-part">Частицы</a>.</div>
  </div>${topicPracticeHTML(NEG_PRACTICE, "negation")}${sentenceTrainerHTML("negation")}`;
}

function renderOrder(){
  $("#s-order").innerHTML = `<div class="panel">
    <h2>Порядок слов</h2>
    <p class="term">по-польски: <span class="pl">szyk wyrazów</span></p>
    <p class="lead">Польский, как и русский, допускает несколько порядков слов. Выбор не случайный: нейтральная фраза обычно ведёт от уже известной темы к новому сообщению, а у безударных словечек - клитик - есть ограничения и сильные предпочтения порядка.</p>

    <h3>Тема и новое сообщение</h3>
    <p>То, о чём уже идёт речь, обычно ставят раньше, а ответ на главный вопрос - ближе к концу. Поэтому одинаковые слова в разном порядке отвечают на разные вопросы.</p>
    <div class="scroll"><table class="vt">
      <tr><th>вопрос</th><th>нейтральный ответ</th><th>новое</th></tr>
      ${TEMA_REMA.map(r => `<tr><td class="g">${r[0]}</td><td class="w">${r[1]}</td><td class="note">${r[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Это тенденция, не железная схема.</b> Контрастное ударение может выделить почти любое слово, но без особого контекста новое сообщение естественнее звучит в конце: <span class="pl">Klucze są na stole</span> и <span class="pl">Na stole są klucze</span> описывают ту же сцену, но не сообщают одно и то же.</div>

    <h3>Нейтрально и с акцентом</h3>
    <div class="tip"><b>Сначала строй нейтрально, затем меняй порядок и форму ради смысла.</b> <span class="pl">Widziałem go wczoraj</span> сообщает факт; <span class="pl">Jego widziałem wczoraj, nie Piotra</span> выделяет именно его. <span class="pl">Czy podoba ci się ten film?</span> - нейтрально; при выделении адресата нужна полная форма: <span class="pl">Czy tobie podoba się ten film?</span> В вопросе <span class="pl">Ile kosztuje bilet?</span> нейтрально, а <span class="pl">Ile bilet kosztuje?</span> может выделять <span class="pl">bilet</span>, если на нём логическое ударение.</div>

    <h3>Клитики: mi, ci, go, mu, się…</h3>
    <p>В нейтральной фразе короткие безударные слова обычно не открывают предложение и тяготеют к ранней или приглагольной позиции. Одного обязательного «второго места» в современном польском нет. Запоминай частотные сочетания <span class="pl">mi się, ci się, mu się</span>, а при логическом выделении выбирай полную форму: <span class="pl">mnie, tobie, jego</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>клитика</th><th>здесь значит</th><th>пример</th></tr>
      ${CLITICS.map(c => `<tr><td class="w">${c[0]}</td><td class="dim">${c[1]}</td><td class="g">${c[2]}</td></tr>`).join("")}
    </table></div>

    <h3>Позиция się</h3>
    <p class="lead">Русское «-ся» приклеено к глаголу намертво. Польское <span class="pl">się</span> - отдельное слово и гуляет по предложению.</p>
    <div class="scroll"><table>
      ${SIE_POS.map(s => `<tr><td style="width:34%" class="w">${s[0]}</td><td class="dim sm">${s[1]}</td><td class="sm">${s[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Начало фразы и позиция после предлога.</b> В нейтральном предложении <span class="pl">się</span> не ставят первым. Разговорное <span class="pl">Się wie!</span> («ещё бы!») - устойчивая реплика. После предлога <span class="pl">się</span> не употребляется. После предлога используется соответствующая падежная форма возвратного местоимения: <span class="pl">bez siebie, przy sobie, ze sobą</span>. Поэтому правильно <span class="pl">rozmawiam sam ze sobą</span>, а не <span class="pl">ze się</span>.</div>

    <h3>Вопросительное слово + глагол</h3>
    <p class="lead">В коротком нейтральном вопросе часто естественен порядок «вопросительное слово + глагол + подлежащее»: <span class="pl">Ile kosztuje bilet?</span> Но это не жёсткое правило: положение подлежащего зависит от контекста и выделения, поэтому нормативно и <span class="pl">Z kim Piotr wyjechał?</span></p>
    <div class="scroll"><table>
      ${QVERB_ORDER.map(q => `<tr><td style="width:46%" class="w">${q[0]}</td><td>${q[1]}</td></tr>`).join("")}
    </table></div>

    <h3>Прилагательное: качество или тип</h3>
    <p class="lead">Тоже вопрос порядка слов, хоть и внутри одной именной группы: качество часто стоит перед существительным; определение вида или типа часто идёт после него. Подробнее и с примерами - во вкладке «Прилагательные».</p>
    <p class="pl">czarna kawa (какой кофе) · kawa rozpuszczalna (какой вид кофе) · język polski</p>
  </div>${topicPracticeHTML(ORDER_PRACTICE, "word-order")}`;
}

function renderImpers(){
  $("#s-impers").innerHTML = `<div class="panel">
    <h2>Безличные конструкции</h2>
    <p class="term">по-польски: <span class="pl">konstrukcje bezosobowe</span></p>
    <p class="lead">Безличная конструкция описывает действие, состояние, необходимость или возможность без грамматического подлежащего. Исполнитель может быть неизвестен, неважен или намеренно не назван. Такие формы встречаются и в повседневной речи, и в объявлениях, правилах, инструкциях.</p>

    <h3>Модальные безличные + инфинитив</h3>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>значение</th><th>пример</th></tr>
      ${IMPERS_MODAL.map(i => `<tr><td class="w">${i[0]}</td><td class="dim">${i[1]}</td><td class="g">${i[2]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Прошедшее время у большинства строится с <span class="pl">było</span>: <span class="pl">trzeba było iść, nie można było wejść, warto było spróbować, wolno było fotografować</span>. У <span class="pl">należy</span> своя форма: <span class="pl">należało wypełnić formularz</span>, без <span class="pl">było</span>. Будущее строится с <span class="pl">będzie</span>: <span class="pl">będzie można wejść, będzie trzeba poczekać, będzie należało podpisać dokument</span>. Для будущей рекомендации с <span class="pl">powinno się</span> достаточно уточнить время: <span class="pl">Jutro powinno się zacząć wcześniej</span>.</p>

    <h3>mówi się - обобщённое «говорят»</h3>
    <p class="lead">Форма 3-го лица единственного числа с <span class="pl">się</span> и без подлежащего может передавать обычное, обобщённое или относящееся к понятной из контекста группе действие. В прошедшем времени употребляется средний род единственного числа: <span class="pl">mówiło się, dobrze się pracowało</span>.</p>
    <div class="scroll"><table>
      ${MOWI_SIE.map(m => `<tr><td style="width:50%" class="w">${m[0]}</td><td class="dim">${m[1]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Не каждое <span class="pl">się</span> создаёт безличную конструкцию.</b> В <span class="pl">Jak nazywają się te ulice?</span> есть подлежащее <span class="pl">te ulice</span>, а сказуемое согласуется с ним во множественном числе. Сравни с безличным <span class="pl">Jak się mówi po polsku?</span>, где подлежащего нет.</div>

    <h3>Конструкция на -no / -to</h3>
    <p class="lead">Формы на <span class="pl">-no / -to</span> называют прошлое действие, но не называют исполнителя. Вид сохраняет своё значение: совершенный глагол обычно показывает результат (<span class="pl">napisano, otwarto</span>), несовершенный - процесс или повторяемость (<span class="pl">czytano, pracowano</span>). У многих переходных глаголов форма похожа на причастие, но она образуется и от непереходных глаголов, у которых пассив невозможен: <span class="pl">pracowano, spacerowano</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>инфинитив и подсказка</th><th>форма на -no/-to</th><th>пример</th></tr>
      ${PASSIVE_NO.map(p => `<tr><td class="w">${p[0]}</td><td class="g">${p[1]}</td><td class="w">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Это не страдательный залог с подлежащим.</b> Форма на <span class="pl">-no / -to</span> неизменяема и сохраняет управление глагола: <span class="pl">napisano nową książkę</span>, при отрицании <span class="pl">nie napisano nowej książki</span>. В страдательном залоге объект становится подлежащим, а причастие согласуется с ним: <span class="pl">nowa książka została napisana</span>. Обе конструкции нормативны, но устроены по-разному. Подробнее о пассиве - во вкладке Глаголы → Причастия и пассив.</div>
    <h3>Сокращения в объявлениях и документах</h3>
    <p class="lead">Сами сокращения не являются безличными конструкциями. Они собраны здесь как соседний навык для чтения тех же текстов: объявлений, договоров и писем из <span class="pl">urzędu</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>сокращение</th><th>расшифровка</th><th>значение</th></tr>
      ${SKROTY.map(s => `<tr><td class="c">${s[0]}</td><td class="w flow">${s[1]}</td><td class="dim flow">${s[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Точка ставится не всегда, и правило простое.</b> Если сокращение кончается на ту же букву, что и полное слово, точки нет: <span class="pl">dr</span> (dokto<b>r</b>), <span class="pl">mgr</span> (magiste<b>r</b>), <span class="pl">nr</span> (nume<b>r</b>), <span class="pl">wg</span> (wedłu<b>g</b>). Если на другую - точку обычно ставят: <span class="pl">ok.</span> (okoł<b>o</b>), <span class="pl">godz.</span> (godzin<b>a</b>), <span class="pl">ul.</span> (ulic<b>a</b>), <span class="pl">prof.</span> (profeso<b>r</b>). Обозначения денежных единиц <span class="pl">zł</span> и <span class="pl">gr</span> пишутся без точки.</div>
    <div class="tip"><b>В косвенном падеже точка возвращается.</b> <span class="pl">dr Kowalski</span> - без точки, но <span class="pl">u dr. Kowalskiego</span> или <span class="pl">u dra Kowalskiego</span>: подразумевается уже <span class="pl">doktora</span>, а сокращение на эту букву не кончается. С женщиной проще - <span class="pl">u dr Kowalskiej</span>, без точки, потому что <span class="pl">doktor</span> в женском употреблении не склоняется.</div>
    <div class="tip"><b><span class="pl">nie wolno</span> и <span class="pl">nie można</span> различаются по контексту.</b> <span class="pl">Nie wolno palić</span> однозначно сообщает запрет. <span class="pl">Nie można</span> может означать и запрет (<span class="pl">Tu nie można parkować</span>), и практическую невозможность (<span class="pl">Nie można wejść, bo drzwi są zamknięte</span>). Лицо при необходимости ставится в дательный: <span class="pl">nie wolno mi palić, nie można nam wejść</span>.</div>
    <div class="tip"><b>Номера, которые часто нужны в учреждении.</b> <span class="pl">PESEL</span> - идентификационный номер человека, <span class="pl">NIP</span> - налоговый номер, <span class="pl">REGON</span> - номер субъекта в статистическом реестре, <span class="pl">KRS</span> - номер записи в судебном реестре. Это сокращённые названия, или <span class="pl">skrótowce</span>, а не графические сокращения вроде <span class="pl">np.</span> При склонении прописного сокращённого названия окончание обычно присоединяется через дефис: <span class="pl">numer NIP-u, wpis do KRS-u</span>.</div>
  </div>${topicPracticeHTML(IMPERS_PRACTICE, "impersonal")}`;
}

function renderPreps(){
  const cs = ["все","Biernik","Dopełniacz","Celownik","Narzędnik","Miejscownik"];
  $("#s-preps").innerHTML = `<div class="panel">
    <h2>Предлог → падеж</h2>
    <p class="term">по-польски: <span class="pl">przyimki</span></p>
    <p class="lead">Один предлог может управлять разными падежами и менять значение. У пространственных пар важно различать область действия и направленное перемещение в новую область.</p>
    <div class="chips" id="pfilter">${cs.map((c,i) =>
      `<button class="chip" data-f="${c}" aria-pressed="${i===0}"><span class="cp">${c}</span></button>`).join("")}</div>
    <div class="scroll"><table id="ptable" class="vt"></table></div>
    <div class="tip"><b>Область или новое направление у парных предлогов.</b> Miejscownik или Narzędnik описывает область, где предмет находится или где происходит действие: <span class="pl">Dron lata nad miastem</span>. Biernik задаёт направленное перемещение в новую область: <span class="pl">Dron wzbił się nad miasto</span>. Сам глагол движения не выбирает Biernik: <span class="pl">idę do sklepu</span> требует Dopełniacz, <span class="pl">idę ulicą</span> - Narzędnik.</div>
    <div class="tip"><b>В устойчивом обороте падеж подсказывает предлог.</b> <span class="pl">przyjść komuś z pomocą</span> и <span class="pl">przyjść komuś na pomoc</span> значат одно и то же, «прийти на помощь», но падежи разные: <span class="pl">z</span> + Narzędnik, <span class="pl">na</span> + Biernik. <span class="pl">Z pomocą przyszła mu Ewa · Ewa przyszła mu na pomoc</span>. Русское «на помощь» тянет к <span class="pl">na</span>, но перед <span class="pl">pomocą</span> подходит только <span class="pl">z</span>: в задании с пропуском сначала смотри на окончание слова после него.</div>

    <h3>Куда, где, откуда</h3>
    <p class="lead">Предлоги места удобно учить тройками. Название места запоминай сразу вместе с предлогом: по одному общему правилу нельзя вывести все сочетания <span class="pl">w</span> и <span class="pl">na</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>куда</th><th>где</th><th>откуда</th></tr>
      <tr><td class="w">do sklepu</td><td class="w">w sklepie</td><td class="w">ze sklepu</td></tr>
      <tr><td class="w">na pocztę</td><td class="w">na poczcie</td><td class="w">z poczty</td></tr>
      <tr><td class="w">do lekarza</td><td class="w">u lekarza</td><td class="w">od lekarza</td></tr>
    </table></div>
    <div class="tip"><b><span class="pl">W</span> или <span class="pl">na</span> учим со словом.</b> <span class="pl">w domu, w pracy, w szkole</span>, но <span class="pl">na poczcie, na uniwersytecie, na dworcu, na lotnisku</span>. Особенно запомни польское <span class="pl">w pracy</span>, которому соответствует русское «на работе».</div>
    <div class="tip"><b>Внутрь ёмкости - обычно <span class="pl">do + Dopełniacz</span>.</b> <span class="pl">włożyć do torby, do kieszeni, do szuflady · wlać do szklanki</span>. Сочетание <span class="pl">w + Biernik</span> встречается, например, в таких оборотах: <span class="pl">włożyć klucz w zamek · wpaść w kłopoty · iść w góry</span>. Русское «в сумку» тянет за собой <span class="pl">w torbę</span>, но естественное польское - <span class="pl">do torby</span>.</div>

    <h3>Четыре отношения во времени</h3>
    <div class="scroll"><table class="vt">
      <tr><th>отношение</th><th>предлог</th><th>пример</th></tr>
      <tr><td>через сколько от настоящего?</td><td class="c">za + Biernik</td><td class="w">Przyjdę za godzinę.</td></tr>
      <tr><td>как долго?</td><td class="c">przez + Biernik</td><td class="w">Czekałem przez godzinę.</td></tr>
      <tr><td>с какого момента?</td><td class="c">od + Dopełniacz</td><td class="w">Mieszkam tu od pięciu lat.</td></tr>
      <tr><td>спустя сколько?</td><td class="c">po + Miejscownik</td><td class="w">Wrócił po godzinie.</td></tr>
    </table></div>

    <h3>Краткие и расширенные формы</h3>
    <p class="lead">Формы с <span class="pl">e</span> зависят от конкретного сочетания и часто закреплены узусом. Надёжнее запоминать частотные модели, а не добавлять <span class="pl">e</span> перед любой группой согласных.</p>
    <div class="scroll"><table class="vt">
      <tr><th>предлог</th><th>с беглым e</th><th>примеры</th></tr>
      ${PREP_E.map(p => `<tr><td class="w">${p[0]}</td><td class="g">${p[1]}</td><td class="w">${p[2]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Запомни местоименные сочетания <span class="pl">we mnie, ze mną, ode mnie, beze mnie, przeze mnie, przede mną, pode mną, nade mną</span>. С существительными выбор не автоматический: <span class="pl">we Wrocławiu</span>, но <span class="pl">w Warszawie</span>; <span class="pl">ze szkoły</span>, но <span class="pl">z pracy</span>.</p>
  </div><div id="prepPractice"></div><div id="prepTest"></div>`;
  const draw = f => $("#ptable").innerHTML =
    `<tr><th>предлог</th><th>падеж</th><th>значение</th><th>пример</th></tr>` +
    PREPS.filter(p => f === "все" || p[1] === f).map(p =>
      `<tr><td class="w">${p[0]}</td><td class="c">${p[1]}</td><td>${p[2]}</td><td class="w">${p[3]}</td></tr>`).join("");
  draw("все");
  renderPrepPractice();
}
function prepositionPracticeHTML(practice){
  return `<section class="practice panel preposition-practice" data-practice="${practice.id}">
    <div class="practice-heading">
      <div><p class="practice-kicker">Практика · ${practice.tasks.length} заданий · ${practiceAnswerCount(practice)} пропусков</p><h2>${practice.title}</h2></div>
      <div class="exercise-progress" aria-live="polite">0 из ${practice.tasks.length} заданий</div>
    </div>
    <p class="lead">${practice.lead}</p>
    <div class="exercise-list">${practice.tasks.map((task, index) => exerciseTaskHTML(task, index + 1)).join("")}</div>
    <div class="practice-actions"><button type="button" class="exercise-link" data-action="reset-practice">Начать заново</button></div>
  </section>`;
}
function prepositionTestHTML(){ return exerciseTestHTML(PREP_TEST, "prepositions", "preposition-test"); }
function renderPrepPractice(){
  $("#prepPractice").innerHTML = PREP_PRACTICE.map(prepositionPracticeHTML).join("");
  $("#prepTest").innerHTML = prepositionTestHTML() + sentenceTrainerHTML("prepositions");
}
function renderAdj(){
  $("#s-adj").innerHTML = `<div class="panel">
    <h2>Прилагательные</h2>
    <p class="term">по-польски: <span class="pl">przymiotniki</span></p>
    <p class="lead">Падежные модели во многом сходны у обычных прилагательных, указательных и склоняемых притяжательных (<span class="pl">mój, twój, nasz</span>). У <span class="pl">ten</span> из неё выпадают четыре формы: <span class="pl">ten</span>, <span class="pl">to</span>, <span class="pl">ci</span>, <span class="pl">tę</span>. <span class="pl">Jego, jej, ich</span> - исключение: они не склоняются.</p>
    <h3>dobry - полная парадигма</h3>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. мужско-личное</th><th>мн. остальное</th></tr>
      ${ADJ.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>После k и g пишется i вместо y в формах на -im; перед e буква i обозначает мягкость.</b> <span class="pl">wysoki → wysokiego, wysokim</span> · <span class="pl">drogi → drogiego, drogim</span>. Это орфография, а не отдельное склонение. А вот <span class="pl">polski → polscy</span> и <span class="pl">drogi → drodzy</span> одной орфографией не объясняются: там чередование основы (<span class="pl">k → c</span>, <span class="pl">g → dz</span>), о нём ниже.</div>
    <h3>Мужско-личное множественное: чередование</h3>
    <p class="term">по-польски: <span class="pl">forma męskoosobowa</span></p>
    <p class="lead">Эта форма нужна, например, когда в подлежащем перечислены мужчина и женщина: <span class="pl">Piotr i Anna są wysocy</span>.</p>
    <table><tr><th>ед. ч.</th><th>мн. мужско-личное</th></tr>
      <tr><td class="w">dobry</td><td class="g">dobrzy</td></tr>
      <tr><td class="w">młody</td><td class="g">młodzi</td></tr>
      <tr><td class="w">wysoki</td><td class="g">wysocy</td></tr>
      <tr><td class="w">drogi</td><td class="g">drodzy</td></tr>
      <tr><td class="w">miły</td><td class="g">mili</td></tr>
      <tr><td class="w">duży</td><td class="g">duzi</td></tr>
      <tr><td class="w">zmęczony</td><td class="g">zmęczeni</td></tr>
    </table>
    <p class="lead" style="margin-top:10px">Логика та же, что в существительных: r → rz, k → c, g → dz, ł → l, d → dzi, иногда -ony → -eni; ср. czerwony → czerwoni.</p>
    <h3>Степени сравнения: как образуется</h3>
    <p class="term">по-польски: <span class="pl">stopniowanie: stopień równy · wyższy · najwyższy</span></p>
    <p class="lead">Суффикс выбирается по тому, чем кончается основа. В синтетической модели превосходная образуется добавлением <span class="pl">naj-</span> к сравнительной: <span class="pl">szybszy → najszybszy</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>суффикс</th><th>когда</th><th>примеры</th></tr>
      ${STOPN.map(s => `<tr><td class="c">${s[0]}</td><td class="dim flow">${s[1]}</td><td class="g flow">${s[2]}</td></tr>`).join("")}
    </table></div>
    <p class="note">Подсказка по основе покрывает большинство слов, но не все: у <span class="pl">twardy</span> основа кончается стечением <span class="pl">rd</span>, а форма всё равно <span class="pl">twardszy</span>. У <span class="pl">dziki → dzikszy</span> согласная <span class="pl">k</span> сохраняется. Сравнительную степень частотных слов надёжнее запоминать вместе с самим прилагательным.</p>

    <h3>Чередования в основе</h3>
    <table>
      <tr><th>было → стало</th><th>примеры</th></tr>
      ${STOPN_ALT.map(s => `<tr><td class="c">${s[0]}</td><td class="g flow">${s[1]}</td></tr>`).join("")}
    </table>

    <h3>Нерегулярные</h3>
    <table>
      <tr><th>обычная</th><th>сравнительная</th><th>превосходная</th></tr>
      ${STOPN_IRR.map(s => `<tr><td class="w">${s[0]}</td><td class="g">${s[1]}</td><td class="g">${s[2]}</td></tr>`).join("")}
    </table>
    <div class="tip"><b>Часть прилагательных сравнивается аналитически.</b> <span class="pl">bardziej / najbardziej</span> + прилагательное: <span class="pl">bardziej interesujący, najbardziej znany</span>. Так ведут себя прежде всего причастные формы на <span class="pl">-ący</span> и <span class="pl">-ony</span>. Длина и заимствованное происхождение сами по себе правилом не являются: <span class="pl">popularny → popularniejszy</span>, <span class="pl">nowoczesny → nowocześniejszy</span>, <span class="pl">bezpieczny → bezpieczniejszy</span>. Обратное направление - <span class="pl">mniej / najmniej</span>. Смешивать два способа нельзя: <span class="bad">bardziej lepszy</span> - грубая ошибка.</div>
    <div class="tip"><b>Не всё сравнивается.</b> Относительные прилагательные - материал, происхождение, принадлежность к классу - степеней обычно не имеют: <span class="pl">drewniany, polski, ślubny</span>. Отдельно стоят качественные прилагательные с предельным значением: <span class="pl">martwy</span> в прямом смысле степеней тоже не образует.</div>

    <h3>Конструкции сравнения</h3>
    <p class="term">по-польски: <span class="pl">porównanie</span></p>
    <p class="lead">Русскому «выше, чем я» соответствует <span class="pl">wyższy niż ja</span>, а «выше меня» можно передать как <span class="pl">wyższy ode mnie</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>конструкция</th><th>значение</th><th>пример</th></tr>
      ${POROWN.map(p => `<tr><td class="w flow">${p[0]}</td><td class="dim">${p[1]}</td><td class="g flow">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">za</span> - это и «слишком», и предлог «за».</b> В значении «слишком» <span class="pl">za</span> непосредственно модифицирует признак или количество: <span class="pl">za drogi, za droga, za drogo, za dużo</span>. Как предлог <span class="pl">za</span> вводит именную группу в падеже: <span class="pl">za domem, za wysokim mężczyzną</span>. Значение и форму показывает вся конструкция, а не само слово <span class="pl">za</span>.</div>
    <div class="tip"><b><span class="pl">coraz</span> и <span class="pl">im…, tym…</span> в этих примерах сочетаются со сравнительной степенью.</b> <span class="pl">Coraz lepiej</span>, не <span class="bad">coraz dobrze</span>. В <span class="pl">Im więcej, tym lepiej</span> обе части в сравнительной, запятая обязательна.</div>
    <h3>Сравнение по шагам: od или niż</h3>
    <p class="lead">В задании вида <span class="pl">Ania jest ___ (wysoka, Basia)</span> нужно собрать всю группу: <span class="pl">wyższa od Basi</span>. Русское «выше Баси» устроено так же, только без предлога.</p>
    <div class="scroll"><table class="vt">
      <tr><th>шаг</th><th>что делаем</th><th>пример</th></tr>
      ${POROWN_STEPS.map(p => `<tr><td class="c">${p[0]}</td><td class="flow">${p[1]}</td><td class="g flow">${p[2]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll gap"><table class="vt">
      <tr><th>подлежащее</th><th>с кем</th><th>od + Dopełniacz</th><th>niż + Mianownik</th></tr>
      ${POROWN_OD.map(p => `<tr><td class="pl">${p[0]}</td><td class="pl">${p[1]}</td><td class="w">${p[2]}</td><td class="g">${p[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>После <span class="pl">od</span> - Dopełniacz, после <span class="pl">niż</span> - падеж по роли в полной фразе.</b> Когда сравнивают подлежащие, это Mianownik: <span class="pl">niż Basia [jest]</span>. Поэтому <span class="pl">wyższa od Basi</span> = <span class="pl">wyższa niż Basia</span>. Смешивать нельзя: <span class="bad">od Basia</span>, <span class="bad">niż Basi</span>. Если в образце задания стоит <span class="pl">od</span>, пишите <span class="pl">od</span>.</div>
    <div class="tip"><b><span class="pl">od</span> вводит именную группу в родительном, в том числе числительное: liczba większa od stu.</b> Перед наречием, предложной группой и придаточным возможен только <span class="pl">niż</span>: <span class="pl">cieplej niż wczoraj · lepiej niż w domu · trudniej, niż myślałem</span>.</div>
    <div class="tip"><b>Род берут у подлежащего.</b> <span class="pl">Dziewczynki są bardziej męczące od brata</span>: <span class="pl">brat</span> мужского рода, но сравнивают девочек, поэтому <span class="pl">męczące</span>. Мужско-личное мн. ч. меняет окончание: <span class="pl">szczęśliwszy → szczęśliwsi, pracowitszy → pracowitsi, młodszy → młodsi</span>.</div>
    <h3>Подводные камни</h3>
    <ol class="pit">
      <li><b>В личном предложении прилагательное после <span class="pl">być</span> согласуется с подлежащим в именительном.</b> <span class="pl">Jestem zmęczony</span>, но <span class="pl">jestem lekarzem</span>. В <span class="pl">jestem dobrym lekarzem</span> творительный у всей группы. В <span class="pl">To jest dobry lekarz</span> группа стоит в именительном. Отдельная модель с безличным инфинитивом: <span class="pl">Trzeba być ostrożnym</span>.</li>
      <li><b>Порядок слов.</b> Качественное определение обычно стоит перед словом (<span class="pl">czarna kawa</span>), вид или тип - после (<span class="pl">kawa rozpuszczalna</span>, <span class="pl">język polski</span>). Русский тут почти всегда ставит перед. Само приветствие пишется с маленькой - <span class="pl">Powiedziałem dzień dobry</span>; в начале предложения нужна большая: <span class="pl">Dzień dobry!</span></li>
      <li><b>Женское <span class="pl">-ą</span> в винительном и творительном совпадает.</b> <span class="pl">Widzę dobrą kawę</span> / <span class="pl">z dobrą kawą</span> - форма одна, падежи разные.</li>
    </ol>
  </div><div id="adjPractice"></div><div id="adjTest"></div><div id="adjTrainer"></div>`;
  renderAdjPractice();
}
function adjectivePracticeHTML(practice){
  return `<section class="practice panel adjective-practice" data-practice="${practice.id}">
    <div class="practice-heading">
      <div><p class="practice-kicker">Практика · ${practice.tasks.length} заданий · ${practiceAnswerCount(practice)} пропусков</p><h2>${practice.title}</h2></div>
      <div class="exercise-progress" aria-live="polite">0 из ${practice.tasks.length} заданий</div>
    </div>
    <p class="lead">${practice.lead}</p>
    <div class="exercise-list">${practice.tasks.map((task, index) => exerciseTaskHTML(task, index + 1)).join("")}</div>
    <div class="practice-actions"><button type="button" class="exercise-link" data-action="reset-practice">Начать заново</button></div>
  </section>`;
}
function adjectiveTestHTML(){ return exerciseTestHTML(ADJ_TEST, "adjectives", "adjective-test"); }
function renderAdjPractice(){
  $("#adjPractice").innerHTML = ADJ_PRACTICE.map(adjectivePracticeHTML).join("");
  $("#adjTest").innerHTML = adjectiveTestHTML();
}
function renderAdv(){
  $("#s-adv").innerHTML = `<div class="panel">
    <h2>Наречия</h2>
    <p class="term">по-польски: <span class="pl">przysłówki</span></p>
    <p class="lead">Наречия не изменяются по падежам, числам, родам и лицам. Многие образуются от прилагательных на <span class="pl">-o</span> или <span class="pl">-e / -ie</span>, но конкретную форму надёжнее учить вместе с исходным словом. Качественные наречия могут иметь степени сравнения.</p>

    <h3>Образование: -o</h3>
    <p class="lead">Одна из двух основных моделей образования наречий от прилагательных.</p>
    <p class="pl">${ADV_O.join(" · ")}</p>

    <h3>Образование: -e / -ie</h3>
    <p class="lead">Вторая частотная модель; перед <span class="pl">-e / -ie</span> основа нередко чередуется или смягчается.</p>
    <p class="pl">${ADV_E.join(" · ")}</p>
    <div class="tip"><b>Универсального выбора между <span class="pl">-o</span> и <span class="pl">-e / -ie</span> нет.</b> Даже похожие прилагательные дают разные модели: <span class="pl">trudny → trudno</span>, но <span class="pl">ładny → ładnie</span>. Поэтому учи готовую пару и проверяй незнакомую форму по словарю.</div>
    <div class="tip"><b><span class="pl">Miło</span> и <span class="pl">mile</span>.</b> Обе формы связаны с <span class="pl">miły</span>, но не всегда взаимозаменяемы: <span class="pl">Miło mi. · Tu jest miło.</span>, зато <span class="pl">mile widziany · mile spędzić czas</span>.</div>

    <h3>Четыре супплетивных ряда</h3>
    <div class="scroll"><table class="vt">
      <tr><th>обычная</th><th>сравнительная</th><th>превосходная</th></tr>
      ${ADV_IRR.map(a => `<tr><td class="w">${a[0]}</td><td class="g">${a[1]}</td><td class="g">${a[2]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">В этих четырёх рядах сравнительная степень строится от другой основы. Они соотносятся с рядами прилагательных <span class="pl">dobry / lepszy, zły / gorszy, duży / większy, mały / mniejszy</span>, но <span class="pl">dużo</span> значит «много», а <span class="pl">mało</span> - «мало».</p>

    <h3>Частые синтетические формы</h3>
    <div class="scroll"><table class="vt">
      <tr><th>обычная</th><th>сравнительная</th><th>превосходная</th><th></th></tr>
      ${ADV_REG.map(a => `<tr><td class="w">${a[0]}</td><td class="g">${a[1]}</td><td class="g">${a[2]}</td><td class="note">${a[3]}</td></tr>`).join("")}
    </table></div>
    <p class="lead">Не все наречия сравниваются: степень образуют прежде всего градуируемые качественные значения. В синтетической модели <span class="pl">naj-</span> пишется слитно со сравнительной формой: <span class="pl">szybciej → najszybciej</span>. В аналитической модели используются отдельные слова: <span class="pl">bardziej szczegółowo → najbardziej szczegółowo</span>. Выбор модели зависит от конкретного слова и значения.</p>
    <div class="tip"><b>«Чем».</b> Как и у прилагательных - <span class="pl">niż</span> или <span class="pl">od</span> + Dopełniacz: <span class="pl">Biegam szybciej niż on. · Biegam szybciej od niego.</span></div>
    <div class="tip"><b>Конструкции степени и сравнения общие с прилагательными.</b> <span class="pl">coraz szybciej</span> · <span class="pl">im wcześniej, tym lepiej</span> · <span class="pl">jak najszybciej</span> · <span class="pl">o wiele taniej</span> · <span class="pl">za wolno</span> - полная таблица во вкладке «Прилагательные».</div>

    <h3>Частые наречия по смыслу</h3>
    <div class="scroll"><table class="vt">
      <tr><th>группа</th><th>вопрос</th><th>примеры</th></tr>
      ${ADV_LIST.map(a => `<tr><td class="w">${a[0]}</td><td class="dim">${a[1]}</td><td class="g">${a[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Ложный друг: <span class="pl">rano</span> и <span class="pl">wcześnie</span>.</b> Само <span class="pl">rano</span> означает «утром», а русскому «рано» и белорусскому «рана» обычно соответствует <span class="pl">wcześnie</span>: <span class="pl">Rano wstaję wcześnie.</span> - «Утром я встаю рано». Сочетание <span class="pl">bardzo rano</span> означает «очень рано утром».</div>
    <div class="tip"><b>Не путать с прилагательным.</b> Наречие не согласуется с существительным и чаще всего характеризует действие или состояние: <span class="pl">On mówi dobrze. · Tu jest miło.</span> Оно также может определять прилагательное или другое наречие: <span class="pl">bardzo dobry pomysł · wyjątkowo szybko</span>. Прилагательное согласуется с существительным: <span class="pl">To jest dobry pomysł.</span></div>
  </div>${topicPracticeHTML(ADV_PRACTICE, "adverb")}`;
}
function renderPron(){
  $("#s-pron").innerHTML = `<div class="panel">
    <h2>Местоимения</h2>
    <p class="term">по-польски: <span class="pl">zaimki</span></p>
    <h3>Личные</h3>
    <p class="term">по-польски: <span class="pl">zaimki osobowe</span></p>
    <div class="scroll"><table>
      <tr><th>кто</th><th>кого / чего</th><th>кому</th><th>кого / что</th><th>кем</th><th>(о) ком</th></tr>
      ${PRON.map(r => `<tr><td class="w">${r[0]}</td><td class="g">${r[1]}</td><td class="g">${r[2]}</td><td class="g">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>
    <ol class="pit gap">
      <li><b>В обычной речи у местоимений третьего лица после предлога выбираем форму с начальным <span class="pl">n-</span>.</b> Сравни: <span class="pl">widzę go / patrzę na niego</span>, <span class="pl">daję jej / mówię o niej</span>, <span class="pl">widzę je / patrzę na nie</span>. К постпредложным относятся также <span class="pl">niemu, nim, nią, nich, nimi</span>. В творительном <span class="pl">nim, nią, nimi</span> имеют <span class="pl">n-</span> и без предлога: <span class="pl">Interesuję się nim.</span></li>
      <li><b>Личное местоимение обычно опускается.</b> Окончание глагола уже содержит лицо: <span class="pl">idę</span>, а не <span class="pl">ja idę</span>. Постоянное <span class="pl">ja</span> звучит либо как нажим, либо как речь иностранца.</li>
      <li><b>В нейтрально-вежливом обращении нужны <span class="pl">pan / pani</span> и третье лицо.</b> <span class="pl">Czy pan ma paragon?</span> Русскому и белорусскому вежливому «вы» соответствует не польское <span class="pl">wy</span>, а <span class="pl">pan / pani</span>. На <span class="pl">ty</span> переходят по взаимной договорённости или по принятой в конкретной среде норме.</li>
    </ol>

    <p><b>Краткая или полная форма.</b> Выбор есть только у <span class="pl">ja, ty, on, ono</span> и не во всех падежах. В современной нейтральной речи у <span class="pl">ja</span> в Dopełniacz и Biernik употребляется форма <span class="pl">mnie</span>, у <span class="pl">ona, my, wy, oni, one</span> кратких форм нет вовсе: <span class="pl">jej, ją, nam, was, im, ich</span>.</p>
    <div class="scroll"><table class="vt">
      <tr><th>лицо и падеж</th><th>краткая</th><th>полная</th><th>после предлога</th></tr>
      ${PRON_PAIRS.map(r => `<tr><td class="dim">${r[0]}</td><td class="w">${r[1]}</td><td class="g">${r[2]}</td><td class="g">${r[3]}</td></tr>`).join("")}
    </table></div>
    <ol class="pit gap">
      <li><b>Сначала падеж, потом форма.</b> Падеж зависит от главного слова или предлога: <span class="pl">wyjaśnić komu</span> - <span class="pl">Chciałbym ci coś wyjaśnić</span>, а не <span class="bad">cię</span>; <span class="pl">przeszkadzać komu</span> - <span class="pl">Nie chcę im przeszkadzać</span>, а не <span class="bad">ich</span>. Белорусский здесь подсказывает: <span class="pl">перашкаджаць ім</span>. Прилагательное тоже может требовать падежа: <span class="pl">Jestem mu wdzięczny</span> (Celownik).</li>
      <li><b>После предлога в обычной речи выбираем полную форму.</b> У третьего лица она с <span class="pl">n-</span>: <span class="pl">dla niego, z nim, dzięki niemu</span>; у первого и второго - <span class="pl">do mnie, dla ciebie, o tobie, ze mną</span>. Отдельные краткие <span class="pl">mi, ci, cię, mu, go</span> после предлога не употребляются. В книжных текстах можно встретить слитное <span class="pl">nań</span> со значением <span class="pl">na niego</span> (см. <a href="https://wsjp.pl/haslo/podglad/53688/on/5155748/to-on">WSJP PAN</a>). Не путай с притяжательным <span class="pl">jego</span> «его», оно не меняется: <span class="pl">dla niego</span>, но <span class="pl">dla jego brata</span>.</li>
      <li><b>Если есть краткая и полная формы, без предлога обычно выбирай краткую.</b> Она безударная и часто стоит рядом с глаголом: <span class="pl">Przekaż mu, że… · Widzę go. · Daj mi znać.</span></li>
      <li><b>Когда нужна полная форма без предлога.</b> В начале предложения, куда безударная форма не встаёт: <span class="pl">Mnie to nie interesuje. · Jemu to powiedz.</span> При противопоставлении и выделении, в том числе с <span class="pl">tylko, nawet, też, i… i</span>: <span class="pl">Daj to jemu, nie jej. · Tylko tobie ufam.</span> В ответе одним словом: <span class="pl">Komu dałeś klucze? - Jemu.</span></li>
    </ol>
    <div class="tip"><b>Полная форма в нейтральной позиции не ошибка, но это нажим.</b> <span class="pl">Przekaż jemu</span> звучит как «передай именно ему». В нейтральной безударной позиции выбирай краткую. В русском такой пары нет, поэтому рука тянется к полной: «скажи ему» по-польски обычно <span class="pl">powiedz mu</span>.</div>

    <h3>Возвратное: siebie</h3>
    <p class="term">по-польски: <span class="pl">zaimek zwrotny</span></p>
    <p class="lead">Одна форма на все лица и оба числа - как русское «себя». Именительного падежа нет.</p>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>форма</th><th>пример</th></tr>
      ${SIEBIE.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="${r[1]==="-"?"dim flow":"g flow"}">${r[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">się</span> - безударная форма возвратного местоимения.</b> В <span class="pl">myję się</span> безударное <span class="pl">się</span> служит дополнением. В <span class="pl">boję się siebie</span> первое <span class="pl">się</span> входит в сам глагол, а <span class="pl">siebie</span> стоит в родительном. Под ударением и после предлога выбирай форму нужного падежа: <span class="pl">bez siebie, ze sobą, o sobie</span>. Сказать <span class="bad">bez się</span> нельзя.</div>

    <h3>Основные функции się</h3>
    <p class="lead">Одна форма выполняет несколько разных задач. Таблица показывает основные модели этого уровня, но не является исчерпывающей классификацией.</p>
    <div class="scroll"><table class="vt">
      <tr><th>функция</th><th>примеры</th><th>признак</th></tr>
      ${SIE_FUNC.map(r => `<tr><td class="w">${r[0]}</td><td class="w flow">${r[1]}</td><td class="dim sm flow">${r[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Подстановка <span class="pl">siebie</span> только помогает, но не решает задачу механически.</b> Если полная форма сохраняет значение действия на самого деятеля, перед нами возвратность: <span class="pl">Myję się → Myję siebie, nie dziecko</span>. При множественном подлежащем отдельно проверь взаимность: <span class="pl">Znamy się</span> обычно значит «знаем друг друга», а <span class="pl">Znamy siebie</span> - «знаем самих себя». Безличное <span class="pl">mówi się</span> и словарное <span class="pl">boję się</span> определяются по конструкции и смыслу.</div>

    <h3>Возвратные и взаимные обороты</h3>
    <div class="scroll"><table class="vt">
      <tr><th>оборот</th><th>значение</th><th>пример</th></tr>
      ${SIEBIE_PHR.map(r => `<tr><td class="w">${r[0]}</td><td class="dim">${r[1]}</td><td class="g flow">${r[2]}</td></tr>`).join("")}
    </table></div>

    <h3>Частые конструкции с sobie</h3>
    <p class="lead">Две разные вещи под одной формой. <span class="pl">radzić sobie, zdawać sobie sprawę, wyobrazić sobie</span> - устойчивые конструкции (например, «отдавать себе отчёт»). В <span class="pl">robić sobie kawę, kupić sobie</span> дательный означает «себе». В <span class="pl">iść sobie</span> это разговорный оттенок.</p>
    <div class="scroll"><table class="vt">
      <tr><th>глагол</th><th>значение</th><th>пример</th></tr>
      ${SOBIE_V.map(r => `<tr><td class="w">${r[0]}</td><td class="dim">${r[1]}</td><td class="g flow">${r[2]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">Czego pan sobie życzy?</span></b> - стандартный вопрос продавца и официанта. В вопросе о желании клиента используется конструкция <span class="pl">życzyć sobie</span>. Без <span class="pl">sobie</span> глагол имеет другую модель: <span class="pl">Życzę panu powodzenia</span>. В <span class="pl">Idź sobie!</span> местоимение отделимо и при резком тоне может звучать пренебрежительнее простого <span class="pl">Idź!</span></div>
    <h3>ten / ta / to</h3>
    <p class="term">по-польски: <span class="pl">zaimki wskazujące</span></p>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. мужско-личное</th><th>мн. остальное</th></tr>
      <tr><td>Mianownik</td><td class="w">ten</td><td class="w">ta</td><td class="w">to</td><td class="g">ci</td><td class="g">te</td></tr>
      <tr><td>Dopełniacz</td><td class="w">tego</td><td class="w">tej</td><td class="w">tego</td><td class="g">tych</td><td class="g">tych</td></tr>
      <tr><td>Celownik</td><td class="w">temu</td><td class="w">tej</td><td class="w">temu</td><td class="g">tym</td><td class="g">tym</td></tr>
      <tr><td>Biernik</td><td class="w">ten / tego</td><td class="w">tę</td><td class="w">to</td><td class="g">tych</td><td class="g">te</td></tr>
      <tr><td>Narzędnik</td><td class="w">tym</td><td class="w">tą</td><td class="w">tym</td><td class="g">tymi</td><td class="g">tymi</td></tr>
      <tr><td>Miejscownik</td><td class="w">tym</td><td class="w">tej</td><td class="w">tym</td><td class="g">tych</td><td class="g">tych</td></tr>
    </table></div>
    <div class="tip"><b>tę или tą.</b> Нейтральная и письменная норма винительного - <span class="pl">tę kawę</span>. В разговорной речи часто встречается <span class="pl">tą</span>, совпадающее с формой творительного.</div>
    <h3>ten · tamten · taki</h3>
    <p class="lead"><span class="pl">Tamten</span> в основном следует той же указательной модели, но в Biernik женского рода формы расходятся: <span class="pl">tę kobietę</span>, но <span class="pl">tamtą kobietę</span>. В остальных частотных косвенных формах: <span class="pl">tamtego, tamtemu, tamtym</span>. <span class="pl">Taki</span> склоняется как прилагательное <span class="pl">dobry</span>: <span class="pl">takiego, takiemu, takim, taką</span>.</p>
    <div class="scroll"><table>
      <tr><th></th><th>этот</th><th>тот</th><th>такой</th></tr>
      ${TAMTEN.map(r => `<tr><td class="dim">${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b><span class="pl">ten</span> покрывает и «этот», и анафорическое «тот».</b> Русское «тот фильм, о котором я говорил» по-польски - <span class="pl">ten film, o którym mówiłem</span>. <span class="pl">Tamten</span> выбирают, когда объект явно отодвинут в пространстве или времени либо противопоставлен другому: <span class="pl">tamten dom, tamtego dnia, nie ten, tamten</span>. Ставить <span class="pl">tamten</span> везде, где по-русски «тот», - типичная калька.</div>

    <h3>Притяжательные</h3>
    <p class="term">по-польски: <span class="pl">zaimki dzierżawcze</span></p>
    <div class="scroll pron-possesive-table"><table>
      <tr><th>лицо</th><th>форма</th><th>склоняется</th></tr>
      <tr><td>ja</td><td class="w">mój / moja / moje</td><td>да, как прилагательное</td></tr>
      <tr><td>ty</td><td class="w">twój / twoja / twoje</td><td>да</td></tr>
      <tr><td>on / ono</td><td class="w">jego</td><td class="c">нет - форма одна</td></tr>
      <tr><td>ona</td><td class="w">jej</td><td class="c">нет</td></tr>
      <tr><td>my</td><td class="w">nasz / nasza / nasze</td><td>да</td></tr>
      <tr><td>wy</td><td class="w">wasz / wasza / wasze</td><td>да</td></tr>
      <tr><td>oni / one</td><td class="w">ich</td><td class="c">нет</td></tr>
    </table></div>
    <div class="tip"><b>Свой собственный: <span class="pl">swój</span>.</b> Если обладатель - подлежащее, в образцовой и нейтральной модели выбирай <span class="pl">swój</span>: <span class="pl">Biorę swój bilet</span>. В разговорной речи встречаются <span class="pl">mój, twój, nasz, wasz</span> без специального контраста. В третьем лице различие особенно важно: <span class="pl">Jan wziął swoją książkę</span> - свою, <span class="pl">Jan wziął jego książkę</span> - книгу другого мужчины.</div>

    <h3>Склонение mój и nasz</h3>
    <p class="lead">Склоняемые притяжательные согласуются с существительным, как прилагательные. Притяжательные <span class="pl">jego, jej, ich</span> не меняются. <span class="pl">twój</span> и <span class="pl">swój</span> меняются точно как <span class="pl">mój</span>, <span class="pl">wasz</span> - как <span class="pl">nasz</span>. Падеж задаёт управление: <span class="pl">skorzystać z</span> + Dopełniacz, значит <span class="pl">z twojej ładowarki</span>.</p>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. мужско-личное</th><th>мн. остальное</th></tr>
      ${MOJ.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll gap"><table>
      <tr><th>падеж</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. мужско-личное</th><th>мн. остальное</th></tr>
      ${NASZ.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>
    <p class="note">В Biernik мужского рода две формы, как у прилагательных: неодушевлённое <span class="pl">widzę mój dom</span>, одушевлённое <span class="pl">widzę mojego brata</span>. Короткие <span class="pl">mego, mej, mą, twą, swą</span> встречаются в книжной речи и поэзии, в обычной речи берут полные формы.</p>
    <div class="tip"><b><span class="pl">jego, jej, ich</span> не меняются никогда.</b> Ни по падежу, ни по роду, ни по числу: <span class="pl">jego samochód, w jego samochodzie, jego rzeczy</span>. И после предлога не появляется <span class="pl">n-</span>: <span class="pl">do jego domu</span> - «в его дом», а <span class="pl">do niego</span> - «к нему». Сказать <span class="bad">w niego samochodzie</span> нельзя.</div>

    <h3>swój или mój, jego</h3>
    <p class="lead"><span class="pl">Swój</span> связывает вещь или человека с обладателем. В обычном предложении обладатель совпадает с подлежащим: <span class="pl">Ona tęskni za swoim miastem.</span> В конструкции с <span class="pl">trzeba</span> или <span class="pl">warto</span> ищи исполнителя действия инфинитива: <span class="pl">Trzeba dbać o swoje zdrowie</span> - нужно заботиться о собственном здоровье.</p>
    <div class="scroll"><table class="vt">
      <tr><th>swój нельзя</th><th>пример</th><th>почему</th></tr>
      ${SWOJ_NO.map(r => `<tr><td class="dim flow">${r[0]}</td><td class="g flow">${r[1]}</td><td class="sm flow">${r[2]}</td></tr>`).join("")}
    </table></div>
    <div class="scroll gap"><table class="vt">
      <tr><th>где употребляют swój</th><th>пример</th></tr>
      ${SWOJ_YES.map(r => `<tr><td class="dim flow">${r[0]}</td><td class="g flow">${r[1]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Как проверить.</b> Спроси, чьё это, и сравни обладателя с подлежащим обычного предложения. Совпадают - обычно <span class="pl">swój</span>: <span class="pl">Ona tęskni za swoim miastem</span>. Не совпадают - <span class="pl">mój, twój, nasz, wasz, jego, jej, ich</span>: <span class="pl">Piotr nie lubi, kiedy ktoś dotyka jego rzeczy</span>: подлежащее придаточного - <span class="pl">ktoś</span>, а вещи Петра.</div>

    <h3>sam: сам, один, тот же</h3>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. мужско-личное</th><th>мн. остальное</th></tr>
      ${SAM.map(r => `<tr><td>${r[0]}</td><td class="w">${r[1]}</td><td class="w">${r[2]}</td><td class="w">${r[3]}</td><td class="g">${r[4]}</td><td class="g">${r[5]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>Три значения.</b> <span class="pl">Zrobiłem to sam</span> - сам, без чужой помощи. <span class="pl">Mieszkam sam</span> - один. <span class="pl">ten sam dom</span> - тот же самый. И не путать: <span class="pl">ten sam</span> - «тот же самый», <span class="pl">taki sam</span> - «такой же».</div>

    <h3>wszyscy / wszystko</h3>
    <p class="lead">Мужско-личное <span class="pl">wszyscy</span> и не-мужско-личное <span class="pl">wszystkie</span> расходятся в именительном и винительном; в обращении звательный повторяет именительный.</p>
    <div class="scroll"><table>
      <tr><th>падеж</th><th>все - мужско-личная группа</th><th>все - остальное</th><th>всё - ср. ед.</th></tr>
      ${WSZ.map(r => `<tr><td>${r[0]}</td><td class="g">${r[1]}</td><td class="g">${r[2]}</td><td class="w">${r[3]}</td></tr>`).join("")}
    </table></div>
    <div class="tip"><b>wszyscy или wszystkie.</b> Согласуй с существительным: <span class="pl">wszyscy chłopcy, wszystkie dzieci, wszystkie osoby</span>. Тот же тест <span class="pl">ci / te</span>, что и у существительных.</div>

    <h3>Готовые обороты со wszystko</h3>
    <div class="scroll"><table class="vt">
      <tr><th>оборот</th><th>перевод</th><th>что за форма</th></tr>
      ${WSZ_PHR.map(r => `<tr><td class="w">${r[0]}</td><td>${r[1]}</td><td class="note">${r[2]}</td></tr>`).join("")}
    </table></div>

    <h3>każdy, inny, żaden, oba / oboje</h3>
    <div class="scroll"><table class="vt">
      <tr><th>слово</th><th>значение</th><th>как ведёт себя</th></tr>
      ${OKRESL.map(r => `<tr><td class="w">${r[0]}</td><td class="g">${r[1]}</td><td class="sm flow">${r[2]}</td></tr>`).join("")}
    </table></div>
  </div>${topicPracticeHTML(PRON_PRACTICE, "pronoun")}${sentenceTrainerHTML("pronouns")}`;
}

function renderBridge(){
  const falseGroups = [...new Set(FALSE.map(f => f[3]))];
  $("#s-bridge").innerHTML = `<div class="panel">
    <h2>Частые соответствия в родственных словах</h2>
    <p class="lead">Эти параллели помогают узнавать знакомые корни и иногда угадывать значение, но это не алгоритм перевода. Они работают только в части исторически родственных слов, а незнакомое слово всё равно нужно проверять.</p>
    <div class="scroll"><table><tr><th>восточнославянская параллель</th><th>польская параллель</th><th>примеры</th></tr>
      ${PHON.map(p => `<tr><td class="c">${p[0]}</td><td class="c">${p[1]}</td><td class="w">${p[2]}</td></tr>`).join("")}</table></div>
    <h3>Белорусский мост</h3>
    <p class="pl">kawa (кава) · herbata (гарбата) · dziękuję (дзякуй) · ciekawy (цікавы) · skarpetki (шкарпэткі) · szukać (шукаць) · rozmawiać (размаўляць) · ołówek (аловак) · rower (ровар)</p>
    <div class="tip"><b>По звучанию польское <span class="pl">ł</span> очень близко к белорусскому <span class="pl">ў</span>.</b> В родственных формах это видно прямо: <span class="pl">był</span> ≈ быў, <span class="pl">dał</span> ≈ даў. В остальных словах совпадает звук, а не написание: по-белорусски пишется <i>булка</i> с л, а польское <span class="pl">bułka</span> звучит примерно как «буўка». Для белорусскоязычного артикуляция обычно уже знакома, но нужно привыкнуть к польскому написанию и распределению <span class="pl">ł</span>.</div>
    <h3>Ложные друзья</h3>
    <p class="lead">100 частых ловушек для русско- и белорусскоязычных. В таблицах есть и полностью разные слова, и частичные ложные друзья: у последних совпадает одно значение, но привычный перенос другого значения приводит к ошибке.</p>
    <div class="false-friends">
      ${falseGroups.map(group => `<h4>${group}</h4>
        <div class="scroll"><table class="vt"><tr><th>слово</th><th>значит</th><th>не путай с / важный нюанс</th></tr>
          ${FALSE.filter(f => f[3] === group).map(f => `<tr><td class="w">${f[0]}</td><td>${f[1]}</td><td class="note">${f[2]}</td></tr>`).join("")}
        </table></div>`).join("")}
    </div>
  </div>${topicPracticeHTML(BRIDGE_PRACTICE, "bridge")}
  <div class="panel">
    <h3>Одна фраза, два смысла</h3>
    <p>Подставь по очереди <span class="pl">pensję</span> и <span class="pl">emeryturę</span> в <span class="pl">Co miesiąc dostaję …</span>. Кто мог бы произнести каждую фразу? Затем объясни, в какой фразе говорится, что в холодильнике нет молока, а в какой - что молока там нет у говорящего: <span class="pl">W lodówce nie ma mleka. · W lodówce nie mam mleka.</span></p>
    <details><summary>Сверить смысл</summary><p><span class="pl">Dostaję pensję</span> может сказать человек, получающий зарплату, а <span class="pl">dostaję emeryturę</span> - человек, получающий пенсию. Безличное <span class="pl">nie ma mleka</span> сообщает об отсутствии молока. Форма первого лица <span class="pl">nie mam mleka</span> значит «у меня нет молока».</p></details>
  </div>${sentenceTrainerHTML("falsefriends")}`;
}

function renderSources(){
  $("#s-sources").innerHTML = `<div class="panel sources-page">
    <h2>О справочнике и источниках</h2>
    <p class="lead">Polski: końcówki - практический справочник польского языка для русско- и белорусскоязычных учащихся уровней A1-B2. Материал написан своими словами и организован для учёбы: таблицы помогают увидеть систему, примеры показывают употребление, упражнения проверяют применение правила.</p>
    <div class="tip"><b>Какая норма используется.</b> В орфографии и пунктуации справочник следует правилам Rady Języka Polskiego при Президиуме PAN, действующим с 1 января 2026 года. Если старый учебник расходится с новой кодификацией, приоритет имеет действующая норма; прежний вариант упоминается только тогда, когда это помогает понять старые тексты.</div>

    <h3>Как мы проверяем материал</h3>
    <ol class="pit">
      <li><b>Сначала определяем тип утверждения.</b> Для написания, формы слова, управления, значения и частотности нужны разные источники.</li>
      <li><b>Сверяем правило и примеры.</b> Недостаточно найти похожую формулировку: источник должен подтверждать именно рассматриваемую форму, значение и контекст.</li>
      <li><b>Проверяем соседние разделы и упражнения.</b> Исправление не должно оставлять старое правило в таблице, подсказке, ответе тренажёра или перекрёстной ссылке.</li>
      <li><b>Отделяем норму от редакционного решения.</b> Упрощённая схема для уровня A1-B2 допустима, но её границы и существенные исключения должны быть названы.</li>
    </ol>

    <h3>Иерархия источников</h3>
    <div class="scroll"><table class="vt">
      <tr><th>что проверяем</th><th>основная опора</th><th>как используем</th></tr>
      <tr><td>орфография и пунктуация</td><td class="w">Rada Języka Polskiego PAN</td><td>действующая кодификация имеет приоритет</td></tr>
      <tr><td>формы и грамматические признаки</td><td class="w">WSJP PAN, SGJP</td><td>сверяем парадигму, род, вид и другие характеристики</td></tr>
      <tr><td>значение, управление и регистр</td><td class="w">WSJP PAN, академические консультации</td><td>проверяем значение, сочетаемость и стилистические ограничения</td></tr>
      <tr><td>современное употребление</td><td class="w">NKJP и другие репрезентативные корпуса</td><td>смотрим контексты и распространённость, но не подменяем корпусом норму</td></tr>
      <tr><td>подача учебного материала</td><td class="w">ZPE, учебные грамматики</td><td>сверяем терминологию и педагогическую последовательность</td></tr>
    </table></div>

    <h3>Основные ресурсы</h3>
    <ul class="pit source-links">
      <li><a href="https://rjp.pan.pl/12365/">Rada Języka Polskiego PAN: сообщение об изменениях 2026 года</a> и <a href="https://rjp.pan.pl/app/uploads/2026/02/2_zalacznik-do-komunikatu-Zasady-pisowni-07-10-2024.pdf">полный свод правил орфографии и пунктуации</a>.</li>
      <li><a href="https://wsjp.pl/">Wielki słownik języka polskiego PAN</a>: значения, грамматические сведения, сочетаемость и стилистические пометы.</li>
      <li><a href="https://sgjp.pl/">Słownik gramatyczny języka polskiego</a>: полные формы и грамматические парадигмы.</li>
      <li><a href="https://poradniajezykowa.uw.edu.pl/">Poradnia Językowa Uniwersytetu Warszawskiego</a>: разбор сложных и вариативных случаев специалистами.</li>
      <li><a href="https://nkjp.pl/">Narodowy Korpus Języka Polskiego</a>: реальные контексты из разных жанров и регистров.</li>
      <li><a href="https://zpe.gov.pl/">Zintegrowana Platforma Edukacyjna</a>: официальные учебные материалы и школьная терминология.</li>
    </ul>
    <p class="note">Этот список описывает базу проверки, а не утверждает, что каждый источник использован для каждого предложения. Для конкретного вопроса выбирается применимый источник, а важные расхождения проверяются дополнительно.</p>

    <h3>Учебные статьи и блоги</h3>
    <p class="lead">Хорошая учебная статья может подсказать удобную формулировку, пример или случай, который стоит проверить. Но блог, форум, поисковый фрагмент и единичный пример не устанавливают норму. Они служат картой для проверки, а окончательный вывод сверяется с RJP, словарями, академическими консультациями или корпусом в зависимости от типа вопроса.</p>

    <h3>Русская и белорусская опора</h3>
    <p class="lead">Сопоставления с русским и белорусским помогают быстрее заметить знакомую модель и риск интерференции. Они не доказываются польским словарём автоматически: утверждение о русском или белорусском языке требует отдельной нормативной или академической опоры соответствующего языка.</p>
    <div class="tip"><b>Языковой мост - не правило преобразования.</b> Похожее звучание или окончание помогает запомнить форму, но не позволяет без проверки строить новые польские слова, выбирать падеж или предсказывать значение.</div>

    <h3>Границы справочника</h3>
    <p class="lead">Справочник покрывает практическую грамматику, базовую орфографию, частотную лексику и речевые модели уровней A1-B2. Он не заменяет академическую грамматику, словарь, преподавателя или индивидуальную языковую консультацию. Редкие исторические, диалектные и узкоспециальные варианты включаются только тогда, когда без них базовое объяснение становится неверным.</p>

    <h3>Исправления и обновления</h3>
    <p class="lead">Разделы проверяются построчно, а после изменений автоматически контролируются ссылки, структура страниц, упражнения, поисковый индекс и публичные адреса. Дата изменения каждой страницы хранится отдельно и обновляется только при реальном изменении её содержания.</p>
    <p class="note sources-updated">Эта методика и список источников актуализированы: Сентябрь 2026</p>
    <p>Если вы заметили ошибку, пришлите польскую форму, адрес раздела и, если возможно, источник на <a href="mailto:polski@hamanovich.com">polski@hamanovich.com</a>. Проверяем не только сам пример, но и связанные таблицы, подсказки и задания.</p>
  </div>`;
}

function vocabularyTable(words, labels){
  return `<div class="scroll vocabulary-list"><table class="vt">
    <thead><tr>${labels.map(label => `<th>${label}</th>`).join("")}</tr></thead>
    <tbody>${words.map(word => `<tr>
      <td class="w">${word[0]}</td>
      <td class="dim sm">${word[1]}</td>
      <td class="cq">${word[2]}</td>
      <td class="w flow">${word[3]}</td>
    </tr>`).join("")}</tbody>
  </table></div>`;
}

function renderVocabulary(){
  $("#s-vocab").innerHTML = `<div class="panel">
    <h2>Словарь</h2>
    <p class="lead">400 полезных слов для повседневного общения. Это не механический частотный топ: здесь слова, которыми можно говорить о себе, планах, людях и обычных ситуациях. Для глаголов даны ключевые личные формы и прошедшее время, для остальных групп - полезные формы и короткий живой пример.</p>
    <div class="tip"><b>Как пользоваться.</b> Не пытайся выучить таблицу целиком. Выбери 5–10 слов на сегодня, прочитай примеры вслух и сразу составь с ними по одной фразе про себя.</div>

    <h3>100 глаголов</h3>
    <p class="lead">Формы <span class="pl">ja, ty, oni</span> показывают оба крыла спряжения и помогают восстановить остальные личные формы. У несовершенных глаголов это настоящее время, у совершенных - простое будущее. Это не вся парадигма: формы <span class="pl">on / ona</span> отдельно показывают прошедшее время, род и возможное чередование основы.</p>
    <div class="scroll vocabulary-list">${listHTML("")}</div>
    <div class="tip"><b>Последняя колонка - не всегда видовая пара.</b> Чаще всего это она: <span class="pl">robić ↔ zrobić</span>, <span class="pl">kupować ↔ kupić</span>. Но <span class="pl">szukać → znaleźć</span> - результат поиска, а не совершенный вид слова «искать». Колонка отвечает на практический вопрос: каким словом сказать результат.</div>

    <h3>100 полезных существительных</h3>
    <p class="lead">У обычных существительных формы идут в порядке: род · родительный единственного · именительный множественного. Помета <span class="pl">pl</span> означает слово только во множественном; после неё даны родительный и именительный множественного: <span class="pl">pieniądze · pl · pieniędzy · pieniądze</span>. Если обычной множественной формы нет или она не нужна в начальной речи, стоит <span class="pl">-</span>. Родительный помогает сразу говорить: <span class="pl">nie mam czasu, idę do sklepu, bez telefonu</span>.</p>
    ${vocabularyTable(VOCAB_NOUNS, ["слово", "перевод", "род/число · род. · мн.", "пример"])}

    <h3>100 полезных прилагательных</h3>
    <p class="lead">Мужская форма уже стоит в первой колонке; дальше даны женская, средняя и сравнительная. Там, где сравнительная степень для начальной речи не нужна, стоит <span class="pl">-</span>. Для рассказа о себе особенно полезны формы: <span class="pl">jestem zmęczony / zmęczona, jestem gotowy / gotowa</span>.</p>
    ${vocabularyTable(VOCAB_ADJECTIVES, ["слово", "перевод", "жен. · сред. · сравн.", "пример"])}

    <h3>100 полезных наречий и выражений</h3>
    <p class="lead">Здесь есть наречия, частицы и готовые выражения - всё, что помогает связать знакомые слова в нормальную речь: назвать время, степень, место, мнение и темп действия. Прочерк означает, что сравнительная степень в таблице не приведена.</p>
    ${vocabularyTable(VOCAB_ADVERBS, ["слово", "перевод", "сравнение", "пример"])}

    <h3>Грамматические термины по-польски</h3>
    <p class="lead">Задания на экзамене и в польских учебниках называют правила по-польски. Найди термин - в последней колонке раздел справочника, где это правило объяснено.</p>
    <div class="scroll"><table class="vt">
      <tr><th>po polsku</th><th>по-русски</th><th>где</th></tr>
      ${GLOSS_TERMS.map(t => `<tr><td class="w flow">${t[0]}</td><td class="flow">${t[1]}</td><td class="flow">${t[2] ? `<a href="#${t[2]}">${t[3]}</a>` : `<span class="dim">-</span>`}</td></tr>`).join("")}
    </table></div>

    <h3>Язык заданий</h3>
    <p class="lead">Формулировки, которые повторяются из теста в тест. Разберись с ними один раз - и на экзамене время уйдёт на грамматику, а не на перевод условия.</p>
    <div class="scroll"><table class="vt">
      <tr><th>в задании</th><th>что значит</th></tr>
      ${GLOSS_TASKS.map(t => `<tr><td class="w flow">${t[0]}</td><td class="flow">${t[1]}</td></tr>`).join("")}
    </table></div>
  </div>${topicPracticeHTML(VERB_PRACTICE.find(item => item.id === "lista"), "vocabulary")}`;
}

function talkRows(rows){
  return `<div class="scroll"><table class="vt"><tr><th>по-польски</th><th>по-русски</th><th>вариант для себя</th></tr>
    ${rows.map(row => `<tr><td class="w">${row[0]}</td><td class="dim sm">${row[1]}</td><td class="g flow">${row[2]}</td></tr>`).join("")}
  </table></div>`;
}

function renderTalk(){
  const about = [
    ["Mam na imię … i mieszkam w … .", "Меня зовут …, и я живу в … .", "Podstaw swoje imię i miasto."],
    ["Uczę się polskiego od … .", "Я учу польский уже … .", "od miesiąca / od roku"],
    ["Mój polski jest jeszcze słaby, ale staram się mówić.", "Мой польский пока слабый, но я стараюсь говорить.", "bardzo słaby / coraz lepszy"],
    ["Pracuję jako … / studiuję … .", "Я работаю … / учусь на … .", "Powiedz tylko tyle, ile chcesz."],
    ["W wolnym czasie lubię … .", "В свободное время я люблю … .", "czytać / podróżować / spotykać się ze znajomymi"],
    ["Ostatnio dużo …, dlatego … .", "В последнее время я много …, поэтому … .", "pracuję / uczę się / odpoczywam"],
  ];
  const day = [
    ["Dzisiaj miałem / miałam dość intensywny dzień.", "Сегодня у меня был довольно насыщенный день.", "spokojny / dobry / trudny"],
    ["Rano …, a potem … .", "Утром я …, а потом … .", "pracowałem / pracowałam · poszedłem / poszłam na spacer"],
    ["Po pracy chcę trochę odpocząć.", "После работы хочу немного отдохнуть.", "ugotować kolację / spotkać się z …"],
    ["W weekend spotkałem / spotkałam się ze znajomymi.", "На выходных я встретился/-ась со знакомыми.", "byłem / byłam w domu"],
    ["Jutro planuję … .", "Завтра я планирую … .", "uczyć się / pójść do …"],
    ["Jutro nic szczególnego nie planuję.", "На завтра я ничего особенного не планирую.", "Короткий ответ: Nic szczególnego."],
  ];
  const cafe = [
    ["Poproszę kawę i wodę.", "Мне, пожалуйста, кофе и воду.", "Zmień napój albo dodaj ciasto."],
    ["Czy mogę prosić o menu?", "Можно меню, пожалуйста?", "Короткая вежливая просьба."],
    ["Dla mnie będzie … .", "Для меня будет … .", "kawa z mlekiem / zupa / kanapka"],
    ["Czy mogę zapłacić kartą?", "Можно оплатить картой?", "Картой - kartą, наличными - gotówką."],
    ["Poproszę rachunek.", "Счёт, пожалуйста.", "В Польше это естественная формула."],
  ];
  const shop = [
    ["Szukam … .", "Я ищу … .", "prezentu / ładowarki / sklepu spożywczego"],
    ["Czy mają państwo …?", "У вас есть …?", "Размер, товар или нужная вещь."],
    ["Czy mogę to przymierzyć?", "Можно это примерить?", "Для одежды и обуви."],
    ["Ile to kosztuje?", "Сколько это стоит?", "Простой вопрос о цене."],
    ["Wezmę to.", "Я это возьму.", "Когда решил купить."],
  ];
  const transport = [
    ["Przepraszam, gdzie jest przystanek?", "Извините, где остановка?", "Можно уточнить: autobusowy / tramwajowy."],
    ["Czy ten autobus jedzie do centrum?", "Этот автобус едет в центр?", "Замени centrum на нужное место."],
    ["O której odjeżdża pociąg?", "Во сколько отправляется поезд?", "Odjeżdża - отправляется. Так можно спросить о расписании."],
    ["Muszę wysiąść na następnym przystanku.", "Мне нужно выйти на следующей остановке.", "Wysiąść - выйти из транспорта."],
    ["Czy to daleko stąd?", "Это далеко отсюда?", "Ответ часто: blisko / daleko / około dziesięciu minut."],
  ];
  const rescue = [
    ["Chwileczkę, muszę się zastanowić.", "Секундочку, мне нужно подумать.", "Даёт время сформулировать ответ."],
    ["Nie wiem, jak to powiedzieć po polsku, ale…", "Не знаю, как сказать это по-польски, но…", "После этого скажи проще или покажи слово."],
    ["Czy możesz mówić trochę wolniej?", "Можешь говорить немного медленнее?", "Просьба про темп речи в целом; про одну фразу - строкой ниже."],
    ["Czy możesz powtórzyć?", "Можешь повторить?", "Коротко и естественно."],
    ["Rozumiem mniej więcej.", "Я примерно понимаю.", "Если общий смысл понятен, но не всё."],
    ["Nie rozumiem jeszcze wszystkiego.", "Я пока не всё понимаю.", "Честно и без извинений."],
    ["Jak to będzie po rosyjsku?", "Как это будет по-русски?", "Можно заменить rosyjsku на angielsku."],
    ["Czy dobrze rozumiem, że…?", "Я правильно понимаю, что…?", "Повтори смысл своими словами."],
    ["Możesz podać przykład?", "Можешь привести пример?", "Когда новое слово неясно."],
    ["Uczę się, więc czasem robię błędy.", "Я учусь, поэтому иногда ошибаюсь.", "Снимает напряжение в начале разговора."],
  ];
  const fillersCore = [
    ["no", "ну; да, ага", "No tak. · No nie wiem.", "Самое безопасное слово для начала ответа и короткого согласия."],
    ["właśnie", "именно; вот-вот; как раз", "No właśnie!", "Подтверждает мысль собеседника; одно из самых естественных польских слов."],
    ["znaczy", "то есть; в смысле", "No, znaczy, jutro nie mogę.", "Быстро вводит уточнение или переформулировку."],
    ["w sumie", "в общем; вообще-то", "W sumie to dobry pomysł.", "Смягчает или слегка корректирует сказанное."],
    ["po prostu", "просто", "Po prostu nie wiem.", "Объясняет без лишнего нажима."],
    ["jakoś tak", "как-то так", "Było jakoś tak spokojnie.", "Закрывает неточную мысль, когда точное слово не нашлось."],
  ];
  const fillersRepair = [
    ["no wiesz…", "ну, знаешь…", "No wiesz, trochę się stresuję.", "Только с ровесником или близким человеком - обращение на ty."],
    ["wie pan / wie pani…", "понимаете…", "Wie pani, nie jestem pewien.", "Вежливый вариант для незнакомого человека."],
    ["jak to powiedzieć…", "как это сказать…", "Jak to powiedzieć… nie do końca rozumiem.", "Честная пауза, после которой можно сказать проще."],
    ["no więc…", "ну так вот…", "No więc spotkaliśmy się wczoraj.", "Помогает начать мысль заново после паузы."],
    ["słuchaj…", "слушай…", "Słuchaj, mam pytanie.", "Начало реплики на ty; с незнакомыми лучше не использовать."],
    ["coś takiego / takie coś", "что-то такое; такая штука", "To było coś takiego jak małe spotkanie.", "Временно заменяет забытое слово."],
    ["nieważne", "неважно; ладно", "Nieważne, zacznę jeszcze raz.", "Можно оборвать фразу и спокойно начать заново."],
    ["w każdym razie", "во всяком случае; в общем", "W każdym razie muszę już iść.", "Возвращает разговор к главной мысли."],
    ["powiedzmy / że tak powiem", "скажем; так сказать", "Powiedzmy, że było ciekawie.", "Помечает приблизительность; że tak powiem звучит чуть книжнее."],
  ];
  const fillersSoft = [
    ["chyba", "наверное; кажется", "Chyba jutro będzie padać.", "Лучший способ не рисковать категоричным утверждением."],
    ["raczej", "скорее", "Raczej nie dam rady.", "Мягкое несогласие или отказ."],
    ["generalnie", "в целом", "Generalnie wszystko jest w porządku.", "Удобно для общего вывода."],
    ["tak naprawdę", "на самом деле", "Tak naprawdę wolę zostać w domu.", "Уточняет настоящую причину или мнение."],
    ["jasne", "ясно; конечно", "- Możesz pomóc? - Jasne.", "Короткое естественное согласие."],
    ["no nie? / prawda?", "да?; правда?", "To dobry plan, no nie?", "Мягко передаёт ход собеседнику и ждёт подтверждения."],
  ];
  const discussion = [
    ["Moim zdaniem … / Według mnie …", "По моему мнению …", "Нейтрально вводит собственную позицию."],
    ["Uważam, że …", "Я считаю, что …", "Достаточно уверенное мнение; дальше нужен законченный тезис."],
    ["Wydaje mi się, że … / Mam wrażenie, że …", "Мне кажется, что …", "Впечатление или осторожное предположение, а не установленный факт."],
    ["Nie jestem pewien / pewna, czy …", "Я не уверен / не уверена, … ли", "Сомнение в ответе «да или нет» вводится через czy."],
    ["Mam wątpliwości co do …", "У меня есть сомнения насчёт …", "Co do требует родительного: co do tego pomysłu."],
    ["Zgadzam się z tobą / z tym argumentem.", "Я согласен / согласна с тобой / с этим аргументом.", "Zgadzać się z + творительный."],
    ["Nie do końca się zgadzam.", "Я не вполне согласен / согласна.", "Мягкое частичное несогласие: дальше уточни, с чем именно."],
    ["Nie zgadzam się, ponieważ …", "Я не согласен / не согласна, потому что …", "Прямое несогласие лучше сразу обосновать."],
    ["Warto dodać, że …", "Стоит добавить, что …", "Вводит ещё один аргумент."],
    ["Trzeba podkreślić, że …", "Нужно подчеркнуть, что …", "Выделяет главное в аргументации."],
  ];
  $("#s-talk").innerHTML = `<div class="panel talk-panel">
    <h2>Разговорная практика</h2>
    <p class="lead">Цель этого раздела - не вспомнить отдельное слово, а иметь готовую опору для реального разговора. Начни с одной темы, вслух замени детали на свои и только потом переходи к диалогу.</p>

    <h3>Готовые фразы: рассказываю о себе</h3>
    ${talkRows(about)}

    <h3>Готовые фразы: день, выходные и планы</h3>
    ${talkRows(day)}

    <h3>Кафе и магазин</h3>
    ${talkRows(cafe)}
    ${talkRows(shop)}

    <h3>Транспорт и дорога</h3>
    ${talkRows(transport)}

    <h3>Слова-смазки: чтобы речь не останавливалась</h3>
    <p class="lead">Это не «мусорные» слова, а маленькие опоры для живой речи. Возьми сначала шесть из первой таблицы: они помогут выиграть секунду, переформулировать мысль и звучать естественнее, не маскируя ошибку.</p>
    ${talkRows(fillersCore)}
    <h4>Пауза, поиск слова и перезапуск фразы</h4>
    ${talkRows(fillersRepair)}
    <h4>Смягчить мнение или передать ход собеседнику</h4>
    ${talkRows(fillersSoft)}
    <div class="tip"><b>Как это произносить.</b> Связка должна быть короткой и в обычном темпе: <span class="pl">no, znaczy…</span>, потом сразу мысль. Не растягивай <span class="pl">znaczyyy</span>: лучше короткая пауза после него. Не злоупотребляй <span class="pl">jakby</span> - это польское «как бы», которое у многих уже стало словом-паразитом.</div>

    <h3>Мнение, сомнение и дискуссия</h3>
    <p class="lead">Выбирай начало не только по смыслу, но и по степени уверенности: утверждение, осторожное впечатление, сомнение, согласие или возражение.</p>
    ${talkRows(discussion)}
    <div class="tip"><b>Две модели, которые нельзя смешивать.</b> С утверждением употребляй <span class="pl">że</span>: <span class="pl">Uważam, że to dobry pomysł</span>. С сомнением в ответе «да или нет» употребляй <span class="pl">czy</span>: <span class="pl">Nie jestem pewna, czy to dobry pomysł</span>.</div>

    <h4>Практика: выбери силу высказывания</h4>
    <div class="talk-dialogues">
      <article><p class="talk-situation">Ты уверен в своей позиции</p><p>Скажи, что изучение языков открывает новые возможности, и приведи одну причину.</p><p class="talk-prompt">Начни: <span class="pl">Uważam, że …, ponieważ …</span></p></article>
      <article><p class="talk-situation">Это только личное впечатление</p><p>Осторожно оцени новый фильм, место или курс, не выдавая мнение за факт.</p><p class="talk-prompt">Начни: <span class="pl">Wydaje mi się, że …</span> или <span class="pl">Mam wrażenie, że …</span></p></article>
      <article><p class="talk-situation">Тебе не хватает информации</p><p>Вырази сомнение, состоится ли встреча завтра.</p><p class="talk-prompt">Начни: <span class="pl">Nie jestem pewien / pewna, czy …</span></p></article>
      <article><p class="talk-situation">Ты согласен только частично</p><p>Признай одну часть аргумента собеседника, а затем добавь своё возражение.</p><p class="talk-prompt">Начни: <span class="pl">Zgadzam się, że …, ale nie do końca się zgadzam z …</span></p></article>
      <article><p class="talk-situation">В обсуждении не хватает аргумента</p><p>Добавь один новый довод и подчеркни его важность.</p><p class="talk-prompt">Начни: <span class="pl">Warto dodać, że …</span> или <span class="pl">Trzeba podkreślić, że …</span></p></article>
    </div>

    <h3>Конструктор фраз</h3>
    <p class="lead">Выбери варианты в строке - ниже сразу появится твоя фраза. Собери 3–4 варианта по одному шаблону: так конструкция начинает работать в живой речи.</p>
    <div class="talk-builders">
      <article class="talk-builder" data-talk-builder><b>1. Что происходит сегодня</b><div class="talk-fields"><label><span>когда</span><select><option>Dzisiaj</option><option>W weekend</option><option>Ostatnio</option></select></label><label><span>что делаю</span><select><option>uczę się polskiego</option><option>pracuję w domu</option><option>spotykam się ze znajomymi</option></select></label></div><output class="talk-example" aria-live="polite">Dzisiaj uczę się polskiego.</output></article>
      <article class="talk-builder" data-talk-builder><b>2. Что планируешь</b><div class="talk-fields"><label><span>когда</span><select><option>Jutro</option><option>W tym tygodniu</option><option>W weekend</option></select></label><label><span>план</span><select><option>chcę odpocząć</option><option>planuję pójść na spacer</option><option>chcę spotkać się z przyjaciółmi</option></select></label></div><output class="talk-example" aria-live="polite">Jutro chcę odpocząć.</output></article>
      <article class="talk-builder" data-talk-builder><b>3. Что думаешь</b><div class="talk-fields"><label><span>начало</span><select><option>Moim zdaniem</option><option>Myślę, że</option><option>Wydaje mi się, że</option></select></label><label><span>мнение</span><select><option>to dobry pomysł</option><option>ten film jest ciekawy</option><option>to miejsce jest bardzo miłe</option></select></label></div><output class="talk-example" aria-live="polite">Moim zdaniem to dobry pomysł.</output></article>
      <article class="talk-builder" data-talk-builder><b>4. Как себя чувствуешь</b><div class="talk-fields"><label><span>состояние</span><select><option>Nie mam dziś dużo energii</option><option>Czuję się bardzo dobrze</option><option>Mam dziś dobry humor</option></select></label><label><span>что дальше</span><select><option>i wolę zostać w domu</option><option>i mam dziś sporo planów</option><option value=", ale chcę jeszcze trochę się uczyć">ale chcę jeszcze trochę się uczyć</option></select></label></div><output class="talk-example" aria-live="polite">Nie mam dziś dużo energii i wolę zostać w domu.</output></article>
    </div>
    <div class="tip"><b>Мини-задание.</b> Возьми любой шаблон и произнеси три варианта о себе. Не ищи идеальную грамматику во время речи: сначала закончи мысль, потом проверь один непонятный момент в справочнике.</div>

    <h3>Мини-диалоги</h3>
    <div class="talk-dialogues">
      <article><p class="talk-situation">Знакомый спрашивает о выходных</p><p><b>- Co robiłeś w weekend?</b><br>- W weekend odpoczywałem w domu. W niedzielę spotkałem się ze znajomymi.</p><p class="talk-prompt">Твоя очередь: ответь, что делал именно ты. Достаточно двух фраз.</p></article>
      <article><p class="talk-situation">Разговор о польском</p><p><b>- Jak długo uczysz się polskiego?</b><br>- Uczę się od … . Jeszcze nie mówię dobrze, ale staram się rozmawiać z ludźmi.</p><p class="talk-prompt">Замени срок и добавь, что тебе даётся легко или трудно.</p></article>
      <article><p class="talk-situation">Приглашение</p><p><b>- Może pójdziemy jutro na kawę?</b><br>- Chętnie. O której? / Niestety, jutro nie mogę. Może w piątek?</p><p class="talk-prompt">Сначала согласись, затем в другом варианте вежливо откажись и предложи время.</p></article>
      <article><p class="talk-situation">Не понял собеседника</p><p><b>- …</b><br>- Przepraszam, czy możesz powtórzyć trochę wolniej? Rozumiem mniej więcej, ale nie wszystko.</p><p class="talk-prompt">Это не ошибка, а нормальный ход разговора.</p></article>
    </div>

    <h3>Одна просьба с другом и с незнакомым взрослым</h3>
    <div class="talk-dialogues">
      <article><p class="talk-situation">Друг быстро называет время встречи</p><p><b>- Możesz powtórzyć?</b><br>- Jasne. Spotkamy się o szóstej.</p></article>
      <article><p class="talk-situation">Незнакомая женщина быстро называет время встречи</p><p><b>- Przepraszam, czy może pani powtórzyć?</b><br>- Oczywiście. Spotkamy się o szóstej.</p></article>
    </div>
    <p class="lead">Скажи «Можешь говорить немного медленнее?» сначала другу, затем незнакомой женщине.</p>
    <details><summary>Образцы просьбы</summary><p class="pl">Możesz mówić trochę wolniej? · Przepraszam, czy może pani mówić trochę wolniej?</p></details>

    <h3>Фразы спасения</h3>
    ${talkRows(rescue)}
  </div>`;
}

const LABEL = Object.fromEntries(TABS);
const VLABEL = Object.fromEntries(VTABS);
const navItemHTML = (id, note) =>
  `<a id="tab-${id}" data-s="${id}" href="#${id}"><b>${LABEL[id]}</b><span>${note}</span></a>`;

$("#nav").innerHTML =
  `<a id="tab-${TABS[0][0]}" class="nav-home" data-s="${TABS[0][0]}" href="#${TABS[0][0]}"><b>${LABEL[TABS[0][0]]}</b></a>` +
  GROUPS.map((g, i) => `<div class="navgroup" data-g="${i}">
    <button type="button" class="navgroup-btn" id="ng-${i}" aria-expanded="false" aria-controls="ngp-${i}">${g[0]}</button>
    <div class="navpop" id="ngp-${i}" aria-labelledby="ng-${i}">${g[1].map(([id, note]) => navItemHTML(id, note)).join("")}</div>
  </div>`).join("");

$("#navmenu").innerHTML = `<section><h4>Начало</h4>
    <a data-s="${TABS[0][0]}" href="#${TABS[0][0]}">${LABEL[TABS[0][0]]}</a></section>` +
  GROUPS.map(g => `<section><h4>${g[0]}</h4>
    ${g[1].map(([id]) => `<a data-s="${id}" href="#${id}">${LABEL[id]}</a>`).join("")}
  </section>`).join("");

const slug = s => norm(s).replace(/[^a-zа-яё0-9]+/g, "-").replace(/^-+|-+$/g, "");
function linkHeadings(root){
  const used = new Set();
  root.querySelectorAll("h3").forEach(h => {
    if(h.querySelector(".alink")) return;
    const base = slug(h.textContent) || "razdel";
    let id = base, i = 2;
    while(used.has(id)) id = base + "-" + (i++);
    used.add(id);
    h.dataset.h = id;
    if(!h.closest(".content-variant")) h.id = "~" + id;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "alink";
    b.title = `Скопировать ссылку на «${h.textContent.trim()}»`;
    b.setAttribute("aria-label", b.title);
    h.appendChild(b);
  });
}
const IDX_SUB = {
  "s-cases":CASES.map(c => [`#s-cases/${c.id}/sg`, c.name]),
  "s-verbs":VTABS.map(([id, label]) => [`#s-verbs/${id}`, label])
};
const idxSubHTML = id => IDX_SUB[id]
  ? `<div class="idx-sub">${IDX_SUB[id].map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}</div>`
  : "";

function zloty(amount){
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} zl`.replace("zl", "zł");
}

function ladderHTML(){
  return `<ol class="game-ladder" data-game-ladder>${LADDER.map((amount, index) => {
    const step = index + 1;
    const safe = LADDER_SAFE.includes(step);
    return `<li class="game-step${safe ? " is-safe" : ""}" data-step="${step}" data-prize="${amount}">
      <span class="game-step-no">${step}</span><span class="game-step-sum">${zloty(amount)}</span></li>`;
  }).reverse().join("")}</ol>`;
}

function renderGames(){
  $("#s-games").innerHTML = `<div class="panel">
    <h2>Игры</h2>
    <p class="lead">Те же правила, что в справочнике, но с азартом. Игра не заменяет разбор темы: она показывает, где правило ещё не стало привычкой, и возвращает к нужному разделу.</p>

    <div class="tip"><b>Как это связано со справочником.</b> Каждый вопрос знает своё правило и свою тренировку. Подсказка открывает формулировку правила, а после партии игра предлагает отработать тему, на которой вы споткнулись, в обычном тренажёре. Ошибки из игры попадают в ту же очередь повторения, что и ошибки тренажёра.</p></div>

    <div class="game-list">
      <a class="game-card" href="#s-mil" data-s="s-mil">
        <b>Milionerzy</b>
        <span>Пятнадцать вопросов с четырьмя вариантами ответа, три подсказки и две несгораемые суммы. От узнавания форм до управления глаголов, которое расходится с русским.</span>
        <span class="game-card-go">Играть <span aria-hidden="true">→</span></span>
      </a>
      <a class="game-card" href="#s-det" data-s="s-det">
        <b>Языковой детектив</b>
        <span>Десять предложений, в каждом может прятаться типовая ошибка русскоязычного. Найдите неверное слово и исправьте его или докажите, что ошибки нет.</span>
        <span class="game-card-go">Играть <span aria-hidden="true">→</span></span>
      </a>
      <a class="game-card" href="#s-sek" data-s="s-sek">
        <b>До последней секунды</b>
        <span>Шестьдесят секунд и вопросы в одно нажатие: род существительного, вид глагола, ó или u. Верный ответ добавляет время, ошибка его отнимает.</span>
        <span class="game-card-go">Играть <span aria-hidden="true">→</span></span>
      </a>
      <a class="game-card" href="#s-zd" data-s="s-zd">
        <b>Собери фразу</b>
        <span>Десять фраз из слов вперемешку, среди которых есть лишние: типовые ошибки русскоязычного. Порядок слов, краткие местоимения, управление и согласование.</span>
        <span class="game-card-go">Играть <span aria-hidden="true">→</span></span>
      </a>
    </div>
  </div>`;
}

function renderMilionerzy(){
  $("#s-mil").innerHTML = `<div class="panel game-page">
    <h2>Milionerzy</h2>
    <p class="lead game-description">15 вопросов по польской грамматике. Три подсказки. Путь к миллиону злотых.</p>

    <div class="game" data-game="milionerzy">
      <div class="game-body">
      <div class="game-stage" data-game-stage hidden>
        <div class="game-intro" data-game-intro>
          <p class="game-record" data-game-record></p>
          <button type="button" class="exercise-button" data-game-start>Начать партию</button>
        </div>
        <div class="game-round" data-game-round tabindex="-1" hidden>
          <div class="game-stakes" data-game-stakes hidden><div><span>Вопрос на</span><strong data-game-value></strong></div><div><span>Накоплено</span><output data-game-prize aria-live="polite"></output></div><div><span data-game-risk-label>При ошибке</span><strong data-game-risk></strong></div></div>
          <p class="game-meta"><span data-game-step></span><span data-game-topic></span></p>
          <p class="game-context" data-game-context hidden></p>
          <p class="game-prompt" lang="pl" data-game-prompt></p>
          <div class="game-options" role="group" aria-label="Варианты ответа" data-game-options></div>
          <p class="game-rule" data-game-rule hidden></p>
          <p class="game-feedback" aria-live="polite" data-game-feedback tabindex="-1"></p>
          <details class="game-explanation" data-game-explanation hidden><summary>Почему так?</summary><p data-game-explanation-text></p></details>
          <div class="game-buttons">
            <button type="button" class="exercise-button" data-game-lock disabled>Это окончательный ответ</button>
            <button type="button" class="exercise-button" data-game-next hidden>Следующий вопрос</button>
            <button type="button" class="exercise-link" data-game-quit hidden>Забрать деньги</button>
          </div>
          <div class="game-help">
          <p class="game-help-label">Подсказки <span>Каждая один раз за партию</span></p>
          <div class="game-hints" role="group" aria-label="Подсказки" data-game-hints>
            <button type="button" class="chip" data-game-hint="fifty"><span>50 на 50</span><small data-hint-status></small></button>
            <button type="button" class="chip" data-game-hint="rule"><span>Правило</span><small data-hint-status></small></button>
            <button type="button" class="chip" data-game-hint="swap"><span>Замена</span><small data-hint-status></small></button>
          </div>
          </div>
        </div>
        <button type="button" class="game-reset" data-game-reset hidden>Начать заново</button>
        <div class="game-over" data-game-over tabindex="-1" hidden></div>
      </div>
      <details class="game-ladder-wrap" data-game-ladder-wrap open><summary>Лестница выигрыша</summary>${ladderHTML()}</details>
      </div>
      <noscript><p class="note">Игра работает только со скриптами. Все правила, которые она спрашивает, разобраны в справочнике, а тренироваться можно в тренажёрах на страницах разделов.</p></noscript>
    </div>

    <h3>Правила</h3>
    <ol class="pit gap">
      <li><b>Пятнадцать вопросов подряд.</b> Ошибка заканчивает партию.</li>
      <li><b>Две несгораемые суммы</b> - после пятого и десятого вопроса. Сумма закрепляется только после верного ответа на них; ошибка дальше оставляет закреплённое.</li>
      <li><b>Ответ в два шага.</b> Сначала выбираете вариант, потом подтверждаете. Это защищает от случайного нажатия на пятнадцатом вопросе.</li>
      <li><b>Забрать деньги</b> можно, пока ответ не подтверждён: вы уносите сумму предыдущего вопроса.</li>
    </ol>

    <h3>Подсказки</h3>
    <div class="scroll"><table class="vt">
      <tr><th>подсказка</th><th>что делает</th><th>когда полезна</th></tr>
      <tr><td class="w flow">50 на 50</td><td class="flow">Убирает два неверных варианта</td><td class="flow">Когда сомневаетесь между двумя формами</td></tr>
      <tr><td class="w flow">Правило</td><td class="flow">Открывает формулировку правила и ссылку на раздел</td><td class="flow">Когда правило знакомо, но не вспоминается</td></tr>
      <tr><td class="w flow">Замена вопроса</td><td class="flow">Даёт другой вопрос той же трудности</td><td class="flow">Когда тема вообще не разбиралась</td></tr>
    </table></div>
    <p class="note">Каждая подсказка тратится один раз за партию, а не на каждом вопросе. На одном вопросе можно потратить несколько. Подсказка «Правило» никогда не называет ответ: она даёт правило, из которого ответ выводится.</p>

    <div class="tip"><b>После партии.</b> Игра показывает, что стоит повторить: тему вопроса, на котором партия закончилась, и отдельно темы, где понадобилась подсказка. Оттуда можно перейти в тренажёр нужного раздела, а сам вопрос попадёт в очередь повторения.</div>
  </div>`;
}

function renderSekunda(){
  const deck = speedDeck();
  const count = kind => deck.items.filter(item => item.k === kind).length;
  const {start, bonus, penalty} = SPEED_CLOCK;
  $("#s-sek").innerHTML = `<div class="panel game-page">
    <h2>До последней секунды</h2>
    <p class="lead game-description">${start} секунд на старте. Верный ответ добавляет ${bonus}, ошибка отнимает ${penalty}. Род, вид глагола, правописание и ложные друзья в одно нажатие.</p>

    <div class="game speed" data-game="sekunda" data-speed-start="${start}" data-speed-bonus="${bonus}" data-speed-penalty="${penalty}">
      <div class="speed-stage" data-speed-stage hidden>
        <div class="speed-intro" data-speed-intro>
          <p class="game-help-label">Что тренируем</p>
          <div class="speed-topics" role="group" aria-label="Тема партии" data-speed-topics>
            <button type="button" class="chip" data-topic="all" aria-pressed="true">Всё вперемешку</button>
            ${Object.entries(SPEED_TOPICS).map(([key, topic]) =>
              `<button type="button" class="chip" data-topic="${key}" aria-pressed="false">${topic.label}</button>`).join("")}
          </div>
          <p class="game-record" data-speed-record hidden></p>
          <button type="button" class="exercise-button" data-speed-go>Начать</button>
        </div>
        <div class="speed-round" data-speed-round tabindex="-1" hidden>
          <div class="game-stakes speed-stakes">
            <div class="speed-clock"><span>Время</span><strong role="timer" aria-live="off" data-speed-clock></strong><small class="speed-delta" aria-hidden="true" data-speed-delta></small></div>
            <div><span>Верно</span><output data-speed-score></output></div>
            <div><span>Серия</span><strong data-speed-streak></strong></div>
            <div class="speed-bar" aria-hidden="true"><span data-speed-fill></span></div>
          </div>
          <p class="game-meta"><span data-speed-ask></span><span data-speed-topic></span></p>
          <p class="speed-prompt" lang="pl" data-speed-prompt></p>
          <p class="game-context speed-note" data-speed-note></p>
          <div class="speed-options" role="group" aria-label="Варианты ответа" data-speed-options></div>
          <div class="speed-fix" data-speed-fix hidden>
            <p class="game-feedback is-wrong" data-speed-feedback></p>
            <p class="game-rule" data-speed-why></p>
            <div class="game-buttons"><button type="button" class="exercise-button" data-speed-next>Дальше</button></div>
          </div>
          <div class="speed-pause" data-speed-pause hidden>
            <p>Пауза. Время стоит, вопрос скрыт.</p>
            <button type="button" class="exercise-button" data-speed-resume>Продолжить</button>
          </div>
          <p class="speed-live" aria-live="polite" data-speed-live></p>
          <div class="speed-controls">
            <button type="button" class="game-reset" data-speed-hold>Пауза</button>
            <button type="button" class="game-reset" data-speed-stop>Закончить партию</button>
          </div>
        </div>
        <div class="game-over" data-speed-over tabindex="-1" hidden></div>
      </div>
      <noscript><p class="note">Игра работает только со скриптами. Всё, что она спрашивает, разобрано в разделах о роде, о виде глагола и о правописании.</p></noscript>
    </div>

    <h3>Правила</h3>
    <ol class="pit gap">
      <li><b>${start} секунд на старте.</b> Партия идёт, пока не кончится время.</li>
      <li><b>Верный ответ добавляет ${bonus} секунды</b>, но больше ${start} на часах не бывает.</li>
      <li><b>Ошибка отнимает ${penalty} секунд.</b> Часы останавливаются, пока вы читаете правильный ответ и объяснение, поэтому наугад жать невыгодно.</li>
      <li><b>Ответ в одно нажатие:</b> клик или клавиша с номером варианта. После ошибки дальше ведёт <b>Enter</b>.</li>
      <li><b>Если уйти со вкладки</b>, игра встаёт на паузу и прячет вопрос.</li>
    </ol>

    <h3>Что спрашивает игра</h3>
    <div class="scroll"><table class="vt">
      <tr><th>тема</th><th>что на экране</th><th>варианты</th><th>карточек</th></tr>
      <tr><td class="w flow">Род</td><td class="flow">существительное и перевод</td><td class="g">ten · ta · to</td><td>${count("gender")}</td></tr>
      <tr><td class="w flow">Вид глагола</td><td class="flow">инфинитив</td><td class="flow">несовершенный · совершенный</td><td>${count("aspect")}</td></tr>
      <tr><td class="w flow">Орфография</td><td class="flow">слово с пропуском</td><td class="g">ó · u, rz · ż, ch · h</td><td>${count("ortho")}</td></tr>
      <tr><td class="w flow">Ложные друзья</td><td class="flow">польское слово</td><td class="flow">настоящее значение · «русское»</td><td>${count("falsefriends")}</td></tr>
      <tr><td class="w flow">Слитно или раздельно</td><td class="flow">nie или by рядом со словом</td><td class="flow">раздельно · слитно</td><td>${count("spacing")}</td></tr>
      <tr><td class="w flow">Прописная буква</td><td class="flow">слово без первой буквы</td><td class="g">p · P</td><td>${count("capitals")}</td></tr>
    </table></div>
    <p class="note">В режиме «всё вперемешку» темы чередуются с равным весом, поэтому большая колода не вытесняет маленькую. Род берётся из словаря и таблицы слов, чей род расходится с русским. Вид - из списка глаголов и видовых пар. Ложные друзья, слитное и раздельное написание и прописная буква - из таблиц соответствующих разделов. Слова для орфографии подобраны так, чтобы вторая буква не давала другого настоящего слова: <span class="pl">morze</span> и <span class="pl">może</span> в игру не попадают.</p>

    <div class="tip"><b>После партии.</b> Игра показывает все ошибки с правильным ответом и ссылкой на правило. Слова, на которых вы ошиблись, в следующей партии придут одними из первых.</div>
  </div>`;
}

function renderDetektyw(){
  $("#s-det").innerHTML = `<div class="panel game-page">
    <h2>Языковой детектив</h2>
    <p class="lead game-description">Десять дел. В предложении может прятаться типовая ошибка русскоязычного, а может и не прятаться. Найдите неверное слово и исправьте его или докажите, что ошибки нет.</p>

    <div class="game detective" data-game="detektyw">
      <div class="det-stage" data-det-stage hidden>
        <div class="det-intro" data-det-intro>
          <p class="game-record" data-det-record hidden></p>
          <button type="button" class="exercise-button" data-det-start>Начать расследование</button>
        </div>
        <div class="det-round" data-det-round tabindex="-1" hidden>
          <div class="game-stakes det-stakes">
            <div><span>Дело</span><strong data-det-step></strong></div>
            <div><span>Очки</span><output data-det-score></output></div>
            <div><span>Тема</span><strong class="det-topic" data-det-topic></strong></div>
          </div>
          <p class="game-context" data-det-context hidden></p>
          <p class="det-ask" data-det-ask></p>
          <p class="det-sentence" lang="pl" role="group" aria-label="Слова предложения" data-det-sentence></p>
          <div class="game-buttons" data-det-verdict>
            <button type="button" class="exercise-button" data-det-commit>Ошибки нет</button>
            <button type="button" class="exercise-link" data-det-clear hidden>Снять выбор</button>
          </div>
          <div class="det-fix" data-det-fix hidden>
            <p class="det-fix-label">Верно, ошибка здесь. Как правильно?</p>
            <div class="game-options det-options" role="group" aria-label="Варианты исправления" data-det-options></div>
          </div>
          <div class="det-reveal" data-det-reveal hidden>
            <p class="game-feedback" aria-live="polite" data-det-feedback tabindex="-1"></p>
            <p class="det-versions" data-det-versions></p>
            <p class="game-rule" data-det-why></p>
            <div class="game-buttons"><button type="button" class="exercise-button" data-det-next>Следующее дело</button></div>
          </div>
          <button type="button" class="game-reset" data-det-reset>Начать заново</button>
        </div>
        <div class="game-over" data-det-over tabindex="-1" hidden></div>
      </div>
      <noscript><p class="note">Игра работает только со скриптами. Все правила, на которых построены дела, разобраны в разделах справочника.</p></noscript>
    </div>

    <h3>Как идёт дело</h3>
    <ol class="pit gap">
      <li><b>Выберите слово</b>, которое считаете ошибкой. Повторное нажатие снимает выбор.</li>
      <li><b>Подтвердите.</b> Без выбора кнопка называется «Ошибки нет», с выбором - «Здесь ошибка». Случайное касание слова ничего не решает.</li>
      <li><b>Если ошибка найдена</b>, выберите исправление из трёх вариантов.</li>
      <li><b>Разбор</b> показывает верную версию, объяснение и ссылку на правило.</li>
    </ol>
    <p class="note">Ошибка бывает и в сочетании из двух-трёх слов, например в предлоге вместе с существительным. Тогда засчитывается нажатие на любое из них.</p>

    <h3>Очки</h3>
    <div class="scroll"><table class="vt">
      <tr><th>что произошло</th><th>очки</th></tr>
      <tr><td class="flow">Ошибка найдена и исправлена</td><td>2</td></tr>
      <tr><td class="flow">Ошибка найдена, но исправление неверное</td><td>1</td></tr>
      <tr><td class="flow">Предложение верное, и вы так и ответили</td><td>2</td></tr>
      <tr><td class="flow">Ошибка пропущена или указано не то слово</td><td>0</td></tr>
      <tr><td class="flow">Предложение верное, а вы нашли в нём ошибку</td><td>0</td></tr>
    </table></div>
    <p class="note">Верное предложение стоит столько же, сколько найденная и исправленная ошибка: обвинять наугад невыгодно. Примерно каждое третье дело чистое, но точное число в партии случайно.</p>

    <div class="tip"><b>После партии.</b> Игра показывает темы, где ошибка осталась незамеченной, и отдельно слова, которые вы зря сочли ошибкой. Пропущенные ошибки попадают в очередь повторения тренажёра.</div>
  </div>`;
}

function renderZdanie(){
  $("#s-zd").innerHTML = `<div class="panel game-page">
    <h2>Собери фразу</h2>
    <p class="lead game-description">Десять фраз. Польские слова даны вперемешку, и среди них есть лишние: типовые ошибки русскоязычного. Соберите фразу, которая значит то же, что русская.</p>

    <div class="game builder" data-game="zdanie">
      <div class="zd-stage" data-zd-stage hidden>
        <div class="zd-intro" data-zd-intro>
          <p class="game-record" data-zd-record hidden></p>
          <button type="button" class="exercise-button" data-zd-start>Начать партию</button>
        </div>
        <div class="zd-round" data-zd-round tabindex="-1" hidden>
          <div class="game-stakes zd-stakes">
            <div><span>Фраза</span><strong data-zd-step></strong></div>
            <div><span>Очки</span><output data-zd-score></output></div>
            <div><span>Тема</span><strong class="zd-topic" data-zd-topic></strong></div>
          </div>
          <p class="zd-prompt" data-zd-prompt></p>
          <p class="game-context" data-zd-context hidden></p>
          <div class="zd-row" lang="pl" role="group" aria-label="Ваша фраза" data-zd-row></div>
          <div class="zd-pool" lang="pl" role="group" aria-label="Слова" data-zd-pool></div>
          <p class="zd-live" aria-live="polite" data-zd-live></p>
          <p class="zd-note" aria-live="polite" tabindex="-1" data-zd-note hidden></p>
          <div class="game-buttons" data-zd-controls>
            <button type="button" class="exercise-button" data-zd-check disabled>Проверить</button>
            <button type="button" class="exercise-link" data-zd-hint aria-pressed="false">Первое слово за очко</button>
            <button type="button" class="exercise-link" data-zd-clear>Вернуть слова</button>
          </div>
          <div class="zd-reveal" data-zd-reveal hidden>
            <p class="game-feedback" aria-live="polite" data-zd-feedback tabindex="-1"></p>
            <div class="zd-versions" data-zd-versions></div>
            <p class="game-rule" data-zd-why></p>
            <div class="game-buttons"><button type="button" class="exercise-button" data-zd-next>Следующая фраза</button></div>
          </div>
          <button type="button" class="game-reset" data-zd-reset>Начать заново</button>
        </div>
        <div class="game-over" data-zd-over tabindex="-1" hidden></div>
      </div>
      <noscript><p class="note">Игра работает только со скриптами. Все правила, на которых построены фразы, разобраны в разделах справочника.</p></noscript>
    </div>

    <h3>Как собирать</h3>
    <ol class="pit gap">
      <li><b>Нажмите на слово</b>, чтобы поставить его в первую свободную ячейку. Нажатие на слово в строке возвращает его обратно, а ячейка остаётся пустой: следующее слово встанет в неё. Так можно заменить любое слово, не разбирая фразу.</li>
      <li><b>Ячеек столько, сколько слов во фразе.</b> Остальные слова лишние, но сколько их, игра не говорит.</li>
      <li><b>Проверьте</b>, когда все ячейки заполнены. Если ответ не совпал, игра предложит переставить или заменить слова.</li>
      <li><b>Разбор</b> показывает ответы, которые засчитывает игра, объяснение и ссылку на правило.</li>
    </ol>
    <p class="note">С клавиатуры: стрелки ходят по словам, Enter или пробел переносит слово, Backspace возвращает последнее, Enter вне слов проверяет фразу.</p>

    <h3>Очки</h3>
    <div class="scroll"><table class="vt">
      <tr><th>что произошло</th><th>очки</th></tr>
      <tr><td class="flow">Фраза собрана с первой попытки</td><td>2</td></tr>
      <tr><td class="flow">Фраза собрана со второй попытки</td><td>1</td></tr>
      <tr><td class="flow">Ответ не засчитан</td><td>0</td></tr>
      <tr><td class="flow">Подсказка «Первое слово»</td><td>минус 1</td></tr>
    </table></div>
    <p class="note">Игра сверяет фразу со списком ответов задания. При выборе порядка слов учитывайте условие под фразой, например «нейтрально, без выделения».</p>

    <div class="tip"><b>После партии.</b> Игра показывает темы, где фраза не сложилась с первого раза. Несобранные фразы попадают в очередь повторения тренажёра.</div>
  </div>`;
}

function renderIndex(){
  $("#s-index").innerHTML = `<div class="panel">
    <h2>Справочник</h2>
    <p class="index-intro">Без лишней теории: выберите тему или найдите нужную форму поиском.</p>
    <div class="idx">${GROUPS.map(g => `<section>
      <h3>${g[0]}</h3>
      ${g[1].map(([id, note]) => `<a class="idx-a" href="#${id}" data-s="${id}">
        <b>${LABEL[id]}</b><span>${note}</span></a>${idxSubHTML(id)}`).join("")}
    </section>`).join("")}</div>
    <section class="index-plan" aria-labelledby="index-plan-title">
      <h3 id="index-plan-title">Личный маршрут</h3>
      <a class="index-plan-card" href="plan-40/">
        <span class="index-plan-number">40</span>
        <span class="index-plan-copy"><b>План на 40 дней</b><span>Ежедневный путь от опоры в грамматике к разговорному B1.</span></span>
        <span class="index-plan-action">Открыть <span aria-hidden="true">→</span></span>
      </a>
    </section>
  </div>`;
}
const THEMES = [["light","светлая"],["dark","тёмная"]];
const SYSDARK = matchMedia("(prefers-color-scheme: dark)");
function readTheme(){
  try{
    const t = localStorage.getItem("theme");
    if(t === "light" || t === "dark") return t;
  }catch(e){}
  return null;
}
function applyTheme(v){
  if(v) document.documentElement.dataset.theme = v;
  else delete document.documentElement.dataset.theme;
  const cur = v || (SYSDARK.matches ? "dark" : "light");
  $("#theme").innerHTML = THEMES.map(([id, label]) =>
    `<button type="button" data-t="${id}" aria-pressed="${id===cur}">${label}</button>`).join("");
}
applyTheme(readTheme());

renderAlpha(); renderRod(); renderAlt(); renderChips(); renderCase(); renderAdj(); renderAdv(); renderPron(); renderQ(); renderVerbs();
renderNum(); renderVocabulary(); renderTalk(); renderNeg(); renderOrder(); renderImpers(); renderConj(); renderPart(); renderLudzie(); renderDim(); renderPreps(); renderBridge();
renderGames(); renderMilionerzy(); renderSekunda(); renderDetektyw(); renderZdanie();
renderSources();
renderNumTog();
renderIndex();

document.querySelectorAll(".sec").forEach(linkHeadings);

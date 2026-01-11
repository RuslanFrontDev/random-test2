const questions = [
  {
    question:
      "Azərbaycan Respublikasının Konstitusiyasına əsasən Silahlı Qüvvələrə aid edilə bilməz:",
    answers: {
      A: "Həm Milli Məclisin, həm də Prezidentin səlahiyyətləri təsbit edilib",
      B: "Silahlı Qüvvələr Azərbaycan Ordusundan ibarətdir",
      C: "Azərbaycan müharibəni rədd edir",
      D: "Hərbi qulluqçular tətil edə bilməz",
    },
    correct: "C",
  },
  {
    question:
      "Azərbaycan Respublikasının Konstitusiyasına əsasən doğru olanları müəyyən edin",
    answers: {
      A: "2,4,6",
      B: "1,5,6",
      C: "1,2,3",
      D: "3,4,5",
    },
    correct: "D",
  },
  {
    question: "Azərbaycan dövləti .....",
    answers: {
      A: "federativ respublikadır",
      B: "muxtar respublikadır",
      C: "unitar respublikadır",
      D: "konfederativ respublikadır",
    },
    correct: "C",
  },
  {
    question:
      "Hansı borclar Azərbaycan Respublikası tərəfindən ödənilə bilməz?",
    answers: {
      A: "Qiyamın yatırılması",
      B: "Dövlət çevrilişinə kömək",
      C: "Ekoloji qəzaların aradan qaldırılması",
      D: "Ərazi bütövlüyünün qorunması",
    },
    correct: "B",
  },
  {
    question: "Konstitusiyada I bölmənin adı nədir?",
    answers: {
      A: "Xalq hakimiyyəti",
      B: "Hakimiyyətin mənbəyi",
      C: "Ümumi müddəalar",
      D: "İnsan hüquqları",
    },
    correct: "C",
  },
  {
    question: "6. “Azərbaycan dövləti” maddəsinə aid deyil:",
    answers: {
      A: "Azərbaycan dövləti demokratik, hüquqi, dünyəvi, unitar respublikadır",
      B: "Azərbaycan Respublikasında dövlət hakimiyyəti daxili məsələlərdə yalnız hüquqla, xarici məsələlərdə isə yalnız Azərbaycan Respublikasının tərəfdar çıxdığı beynəlxalq müqavilələrdən irəli gələn müddəalarla məhdudlaşır",
      C: "Bu Konstitusiyanın müddəalarına əsasən qanunvericilik, icra və məhkəmə hakimiyyətləri qarşılıqlı fәaliyyәt göstərir və öz səlahiyyətləri çərçivəsində müstəqildirlər",
      D: "Azərbaycan dövlətinin başçısı Azərbaycan Respublikasının Prezidentidir. O, ölkənin daxilində və xarici münasibətlərdə Azərbaycan dövlətini təmsil edir.",
    },
    correct: "D",
  },
  {
    question: "7. AR-da dövlət hakimiyətinin yeganə mənbəyi kimdir?",
    answers: {
      A: "Xalq",
      B: "Azərbaycan milləti",
      C: "Azərbaycan xalqının birliyi",
      D: "Azərbaycan xalqı",
    },
    correct: "D",
  },
  {
    question: "8. Azərbaycan xalqı kimlərdən ibarətdir?",
    answers: {
      A: "AR ərazisində və ondan kənarda yaşayan, Azərbaycan dövlətinə və onun hüquqlarına tabe sayılan AR vətəndaşlarından ibarətdir",
      B: "AR ərazisində və ondan kənarda yaşayan, Azərbaycan dövlətinə və onun qanunlarına tabe sayılan vətəndaşlardan ibarətdir",
      C: "Yalnız AR ərazisində yaşayan, Azərbaycan dövlətinə və onun qanunlarına tabe sayılan AR vətəndaşlarından ibarətdir",
      D: "AR ərazisində və ondan kənarda yaşayan, Azərbaycan dövlətinə və onun qanunlarına tabe sayılan AR vətəndaşlarından ibarətdir",
    },
    correct: "D",
  },
  {
    question: "9. Azərbaycan xalqının suveren hüququ nədən ibarətdir?",
    answers: {
      A: "Sərbəst və könüllü öz müqəddəratını həll etmək və öz idarəetmə formasını müəyyən etmək Azərbaycan xalqının suveren hüququdur",
      B: "Sərbəst və müstəqil öz idarəetmə formasını həll etmək və müqəddəratını müəyyən etmək",
      C: "Sərbəst və müstəqil öz müqəddəratını həll etmək və öz idarəetmə formasını müəyyən etmək",
      D: "Sərbəst və müstəqil öz müqəddəratını müəyyən etmək və öz idarəetmə formasını həll etmək",
    },
    correct: "C",
  },
  {
    question: "10. Azərbaycan xalqı öz suveren hüququnu necə həyata keçirir?",
    answers: {
      A: "Bilavasitə ümumxalq səsverməsi-referendum və sərbəst, bərabər və birbaşa seçki hüququ əsasında ümumi, gizli və şəxsi səsvermə yolu ilə seçilmiş nümayəndələri vasitəsilə",
      B: "Bilavasitə ümumxalq səsverməsi-referendum və ümumi, bərabər və birbaşa seçki hüququ əsasında sərbəst, gizli və şəxsi səsvermə yolu ilə seçilmiş nümayəndələri vasitəsilə",
      C: "Bilavasitə ümumxalq səsverməsi-referendum və sərbəst, gizli və şəxsi seçki hüququ əsasında ümumi, bərabər və birbaşa səsvermə yolu ilə seçilmiş nümayəndələri vasitəsilə",
      D: "Referendum və ümumi, bərabər və birbaşa seçki hüququ əsasında sərbəst, açıq və birgə səsvermə yolu ilə seçilmiş bələdiyyə nümayəndələri vasitəsilə",
    },
    correct: "B",
  },
  {
    question:
      "11. Azərbaycan xalqı nə ilə bağlı hər bir məsələni referendum yolu ilə həll edə bilər?",
    answers: {
      A: "Hüquqları və vəzifələri",
      B: "Hüquqları və azadlıqları",
      C: "Hüquqları və mənafeləri",
      D: "Azadlıqları",
    },
    correct: "C",
  },
  {
    question: "12. Hansı məsələlər yalnız referendumla həll oluna bilər?",
    answers: {
      A: "1,5",
      B: "1,3,4",
      C: "1,3,5",
      D: "1,3",
    },
    correct: "A",
  },
  {
    question: "13. Hansı məsələlər üzrə referendum keçirilə bilməz?",
    answers: { A: "1,2,3", B: "2,3,4", C: "1,3,4", D: "2,4" },
    correct: "D",
  },
  {
    question: "14. Xalqı kim təmsil edə bilər?",
    answers: {
      A: "Xalqın seçdiyi səlahiyyətli təmsilçilər",
      B: "Xalqın seçdiyi nümayəndələr",
      C: "Məhkəmə Hakimləri",
      D: "Xalqın seçdiyi səlahiyyətli nümayəndələr",
    },
    correct: "D",
  },
  {
    question: "15. Azərbaycan dövlətinin təməlini nə (və ya kim) təşkil edir?",
    answers: {
      A: "AR ərazisi",
      B: "Azərbaycan xalqının birliyi",
      C: "AR-nın quru ərazisi",
      D: "Azərbaycan xalqının vahidliyi",
    },
    correct: "D",
  },
  {
    question:
      "16. Xalqın seçdiyi səlahiyyətli nümayəndələrin hansı hüququ yoxdur?",
    answers: {
      A: "Xalqın adından çıxış etmək",
      B: "Xalqı təmsil etmək",
      C: "Xalqından adından müraciət etmək",
      D: "Xalqın adından danışmaq",
    },
    correct: "A",
  },
  {
    question: "17. Azərbaycan dövləti necə respublikadır?",
    answers: {
      A: "Demokratik, hüquqi, dünyəvi, federativ",
      B: "Demokratik, hüquqi, dünyəvi, unikal",
      C: "Kapitalist, hüquqi, dünyəvi, unitar",
      D: "Demokratik, hüquqi, dünyəvi, unitar",
    },
    correct: "D",
  },
  {
    question:
      "18. AR-da dövlət hakimiyyəti xarici məsələlərdə nə ilə məhdudlaşır?",
    answers: {
      A: "Yalnız beynəlxalq hüquq normalarında nəzərdə tutan prinsiplərlə",
      B: "Tərəfdar çıxdığımız beynəlxalq müqavilələrdən irəli gələn müddəalarla",
      C: "Beynəlxalq hüquq normalarında nəzərdə tutan prinsiplərlə",
      D: "Yalnız tərəfdar çıxdığı beynəlxalq müqavilələrdən irəli gələn müddəalarla",
    },
    correct: "D",
  },
  {
    question: "19. AR-da dövlət hakimiyyəti necə təşkil olunub?",
    answers: {
      A: "Hakimiyyətlərin paylanması",
      B: "Hakimiyyətlərin bölüşdürülməsi",
      C: "Hakimiyyətlərin bölünməsi",
      D: "Hakimiyyətin ümümilləşdirilməsi",
    },
    correct: "C",
  },
  {
    question:
      "20. Qanunvericilik, icra və məhkəmə hakimiyyətləri necə fəaliyyət göstərir?",
    answers: {
      A: "Konstitusiyanın maddələrinə əsasən qanunvericilik, icra və məhkəmə hakimiyyətləri birgə fәaliyyәt göstərir və öz səlahiyyətləri çərçivəsində müstəqildirlər",
      B: "Konstitusiyanın müddəalarına əsasən qanunvericilik, icra və məhkəmə hakimiyyətləri qarşılıqlı fәaliyyәt göstərir və öz səlahiyyətləri çərçivəsində müstəqildirlər",
      C: "Konstitusiyanın müddəalarına əsasən qanunvericilik, icra və məhkəmə hakimiyyətləri qarşılıqlı fәaliyyәt göstərir və müstəqildirlər",
      D: "Konstitusiyanın müddəalarına əsasən qanunvericilik, icra və məhkəmə hakimiyyətləri fәaliyyәt göstərir və öz səlahiyyətləri çərçivəsində müstəqildirlər",
    },
    correct: "B",
  },
  {
    question: "21. AR-nın Prezidenti nələrin təminatçısıdır?",
    answers: { A: "1,2,3", B: "2,3,5", C: "2,3,4", D: "1,3,5" },
    correct: "B",
  },
  {
    question:
      "22. AR-nın Prezidenti hansı hakimiyyətinin müstəqilliyinin təminatçısıdır?",
    answers: {
      A: "İcra",
      B: "Qanunverici",
      C: "Məhkəmə",
      D: "İcra və məhkəmə",
    },
    correct: "C",
  },
  {
    question:
      "23. AR öz təhlükəsizliyini və müdafiəsini təmin etmək məqsədi ilə nə yarada bilər?",
    answers: {
      A: "Azərbaycan Ordusu və başqa silahlı birləşmələr",
      B: "Azərbaycan Ordusu və başqa silahlı qüvvələr",
      C: "Silahlı Qüvvələr və başqa silahlı birləşmələr",
      D: "Silahlı Qüvvələr",
    },
    correct: "D",
  },
  {
    question: "24. AR hansı hallarda müharibəni rədd edir?",
    answers: { A: "1, 2", B: "1, 3", C: "2, 5", D: "3, 5" },
    correct: "D",
  },
  {
    question: "25. “Azərbaycan dövlətinin başçısı” bəndinə aid deyil:",
    answers: {
      A: "Azərbaycan dövlətinin başçısı AR-nın Prezidentidir",
      B: "AR-nın Prezidenti ölkənin daxilində və xarici münasibətlərdə Azərbaycan dövlətini təmsil edir",
      C: "AR-nın Prezidenti Azərbaycan xalqının vahidliyini təcəssüm etdirir",
      D: "AR-nın Prezidenti Azərbaycan Respublikası Silahlı Qüvvələrinin Ali Baş Komandanıdır",
    },
    correct: "D",
  },
  {
    question: "26. AR-nın dövlət sərhədləri necə dəyişdirilə bilər?",
    answers: {
      A: "Yalnız AR Milli Məclisinin qanunu ilə Azərbaycanın bütün əhalisi arasında referendum keçirmək yolu ilə Azərbaycan xalqının iradəsi əsasında",
      B: "Yalnız AR Milli Məclisinin qərarı ilə Azərbaycanın bütün əhalisi arasında referendum keçirmək yolu ilə Azərbaycan xalqının iradəsi əsasında",
      C: "AR Milli Məclisinin qərarı ilə Azərbaycanın bütün əhalisi arasında referendum keçirmək yolu ilə Azərbaycan xalqının iradəsi əsasında",
      D: "AR Prezidentinin Fərmanı ilə Azərbaycanın bütün əhalisi arasında referendum keçirmək yolu ilə Azərbaycan xalqının iradəsi əsasında",
    },
    correct: "B",
  },
  {
    question: "27. Dövlətin ali məqsədi nədən ibarətdir?",
    answers: {
      A: "İnsan və vətəndaşların layiqli həyat səviyyəsi, AR-nın vətəndaşlarına hüquqlarının və azadlıqlarının təmin edilməsi",
      B: "İnsan və vətəndaş hüquqlarının və azadlıqlarının, AR-nın vətəndaşlarına layiqli həyat səviyyəsinin təmin edilməsi",
      C: "İnsan və vətəndaşların həyat səviyyəsi, AR-nın vətəndaşlarına hüquqlarının və azadlıqlarının təmin edilməsi",
      D: "İnsan və vətəndaş hüquqlarının və azadlıqlarının, AR-nın vətəndaşlarına layiqli həyat səviyyəsinə şərait yaratmaq",
    },
    correct: "B",
  },
  {
    question:
      "28. AR Konstitusiyasında sadalanan insan və vətəndaş hüquqları və azadlıqları nəyə uyğun tətbiq edilir?",
    answers: {
      A: "AR-nın tərəfdar çıxdığı beynəlxalq hüquq normalarına",
      B: "Beynəlxalq hüquq normalarına",
      C: "AR-nın tərəfdar çıxdığı beynəlxalq müqavilələrə",
      D: "AR-nın tərəfdar çıxdığı aktlara",
    },
    correct: "C",
  },
  {
    question: "29. Aşağıdakı fikirlərdən hansı düzgündür?",
    answers: {
      A: "Mülkiyyətdən insan və vətəndaşların hüquq və mənafeləri, cəmiyyətin və dövlətin mənafeləri, şəxsiyyətin hüquq və azadlıqları əleyhinə istifadə edilə bilməz",
      B: "Mülkiyyətdən insan və vətəndaş hüquqları və azadlıqları, cəmiyyətin və dövlətin mənafeləri, şəxsiyyətin ləyaqəti əleyhinə istifadə edilə bilməz",
      C: "Mülkiyyətdən insan və vətəndaş hüquqları və azadlıqları, cəmiyyətin və dövlətin mənafeləri, millətin ləyaqəti əleyhinə istifadə edilə bilməz",
      D: "Mülkiyyətdən insan və vətəndaş hüquqları və azadlıqları, toplunun və dövlətin mənafeləri, şəxsiyyətin ləyaqəti əleyhinə istifadə edilə bilməz",
    },
    correct: "B",
  },
  {
    question: "30. Aşağıdakılardan hansı düzgündür?",
    answers: {
      A: "Təbii ehtiyatlar hər hansı fiziki və ya hüquqi şəxslərin hüquqlarına və azadlıqlarına xələl gətirmədən AR-na mənsubdur.",
      B: "Təbii ehtiyatlar hər hansı fiziki və ya hüquqi şəxslərin hüquqlarına və mənafelərinə xələl gətirmədən Azərbaycan xalqına mənsubdur.",
      C: "Təbii ehtiyatlar hər hansı fiziki və ya hüquqi şəxslərin hüquqlarına xələl gətirmədən AR-na mənsubdur.",
      D: "Təbii sərvətlər hər hansı fiziki və ya hüquqi şəxslərin hüquqlarına və mənafelərinə xələl gətirmədən AR-na mənsubdur.",
    },
    correct: "C",
  },
  {
    question: "31. Aşağıdakılardan hansı düzgündür?",
    answers: {
      A: "Azərbaycan dövləti bazar münasibətləri əsasında sosial yönümlü iqtisadiyyatın inkişafına şərait yaradır, sahibkarlıq fəaliyyətinə müdaxilə etmir, iqtisadi münasibətlərdə inhisarçılığa və haqsız rəqabətə yol vermir",
      B: "Azərbaycan dövləti bazar münasibətləri əsasında sosial yönümlü iqtisadiyyatın inkişafına şərait yaradır, azad sahibkarlıq fəaliyyətini tənzimləyir, iqtisadi münasibətlərdə inhisarçılığa və rəqabətə yol vermir",
      C: "Azərbaycan dövləti bazar münasibətləri əsasında iqtisadiyyatın inkişafına şərait yaradır, azad sahibkarlığa təminat verir, iqtisadi münasibətlərdə inhisarçılığa və haqsız rəqabətə yol vermir",
      D: "Azərbaycan dövləti bazar münasibətləri əsasında sosial yönümlü iqtisadiyyatın inkişafına şərait yaradır, azad sahibkarlığa təminat verir, iqtisadi münasibətlərdə inhisarçılığa və haqsız rəqabətə yol vermir",
    },
    correct: "D",
  },
  {
    question: "32. Aşağıdakılardan hansı düzgündür?",
    answers: {
      A: "Azərbaycan dövləti mədəniyyətin, təhsilin, səhiyyənin, elmin, incəsənətin, iqtisadiyyatın inkişafına yardım göstərir, dövlətin təbiətini, xalqın tarixi, mədəni və mənəvi irsini qoruyur",
      B: "Azərbaycan dövləti mədəniyyətin, təhsilin, səhiyyənin, elmin, incəsənətin inkişafına yardım göstərir, ölkənin təbiətini, xalqın tarixi, mədəni və mənəvi irsini qoruyur",
      C: "Azərbaycan dövləti mədəniyyətin, təhsilin, səhiyyənin, elmin, incəsənətin inkişafına yardım göstərir, dövlətin təbiətini, xalqın tarixi, mədəni və mənəvi irsini qoruyur",
      D: "Azərbaycan dövləti mədəniyyətin, təhsilin, səhiyyənin, elmin, incəsənətin inkişafına yardım göstərir, ölkənin təbiətini, xalqın tarixi, maddi və mənəvi irsini qoruyur",
    },
    correct: "D",
  },
  {
    question: "33. Uşaqları hansı fəaliyyətə cəlb etmək qadağandır?",
    answers: { A: "1,2,6", B: "1,3,5", C: "2,4,6", D: "1,3,5" },
    correct: "B",
  },
  {
    question: "34. Aşağıdakılardan hansı düzgündür?",
    answers: {
      A: "İnsan ləyaqətini alçaldan və ya insanpərvərlik prinsiplərinə zidd olan dinlərin (dini cərəyanların) yaradılması və təbliği qadağandır",
      B: "İnsan ləyaqətini alçaldan və ya insanpərvərlik prinsiplərinə zidd olan dinlərin (dini cərəyanların) yayılması və tətbiqi qadağandır",
      C: "İnsanı alçaldan və ya insanpərvərlik prinsiplərinə zidd olan dinlərin (dini cərəyanların) yayılması və təbliği qadağandır",
      D: "İnsan ləyaqətini alçaldan dini cərəyanların yayılması və təbliği qadağandır",
    },
    correct: "D",
  },
  {
    question:
      "35. Hansı borclar AR tərəfindən öhdəlik kimi qəbul edilə və ödənilə bilməz?",
    answers: {
      A: "Azərbaycan xalqına qarşı qiyama və dövlət çevrilişinə kömək məqsədi ilə alınmış borclar",
      B: "Azərbaycan dövlətinə qarşı qiyama və dövlət çevrilişinə kömək məqsədi ilə alınmış borclar",
      C: "Yalnız Azərbaycan dövlətinə qarşı qiyama və dövlət çevrilişinə kömək məqsədi ilə alınmış borclar",
      D: "Azərbaycan vətəndaşlarına qarşı qiyama və ya hakimiyyət çevrilişinə kömək məqsədi ilə alınmış borclar",
    },
    correct: "B",
  },
  {
    question: "36. Pul vahidi ilə bağlı düzgün cavab hansıdır?",
    answers: {
      A: "AR-nın ərazisində manatdan başqa pul vahidlərinin işlədilməsi qadağandır",
      B: "AR-nın ərazisində Mərkəzi Bankın buraxdığı manatdan başqa pul vahidlərinin işlədilməsi qadağandır",
      C: "AR-nın ərazisində Mərkəzi Bankın buraxdığı manatdan başqa pul vahidlərinin ödəniş vasitəsi kimi işlədilməsi qadağandır",
      D: "AR-nın ərazisində manatdan başqa pul vahidlərinin ödəniş vasitəsi kimi işlədilməsi qadağandır",
    },
    correct: "D",
  },
  {
    question: "37. Aşağıdakılardan hansı düzdür?",
    answers: {
      A: "AR əhalinin danışdığı başqa dilləri qadağan edir",
      B: "AR əhalinin danışdığı başqa dillərin sərbəst işlədilməsi və inkişafına müdaxilə etmir",
      C: "AR əhalinin danışdığı başqa dillərin işlədilməsini və inkişafını təmin edir",
      D: "AR əhalinin danışdığı başqa dillərin sərbəst işlədilməsi və inkişafını təmin edir",
    },
    correct: "D",
  },
  {
    question:
      "38. AR-nın dövlət rəmzləri haqqında deyilən fikirlərdən hansı yanlışdır?",
    answers: {
      A: "AR-nın Dövlət bayrağı bərabər enli 3 şaquli zolaqdan ibarətdir",
      B: "Bayrağın eninin uzunluğuna nisbəti 1:2-dir",
      C: "Bayrağın yuxarı zolaq mavi, orta zolaq qırmızı, aşağı zolaq yaşıl rəngdədir",
      D: "Bayrağın qırmızı zolağının ortasında bayrağın hər iki üzündə ağ rəngli aypara ilə səkkizguşəli ulduz təsvir edilmişdir",
    },
    correct: "A",
  }
];

let currentQuestion = 0;
let timer;
let timeLeft = 20;

questions.sort(() => Math.random() - 0.5);

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");

function startTimer() {
  timeLeft = 20;
  timerEl.textContent = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      showCorrectAnswer();
      nextBtn.disabled = false;
    }
  }, 1000);
}

function loadQuestion() {
  clearInterval(timer);
  nextBtn.disabled = true;
  answersEl.innerHTML = "";

  const q = questions[currentQuestion];
  questionEl.textContent = q.question;

  for (let key in q.answers) {
    const div = document.createElement("div");
    div.classList.add("answer");
    div.textContent = `${key}) ${q.answers[key]}`;
    div.onclick = () => checkAnswer(div, key);
    answersEl.appendChild(div);
  }

  startTimer();
}

function checkAnswer(selected, key) {
  clearInterval(timer);

  const correct = questions[currentQuestion].correct;

  document.querySelectorAll(".answer").forEach((ans) => {
    ans.onclick = null;
    if (ans.textContent.startsWith(correct)) {
      ans.classList.add("correct");
    }
  });

  if (key !== correct) {
    selected.classList.add("wrong");
  }

  nextBtn.disabled = false;
}

function showCorrectAnswer() {
  const correct = questions[currentQuestion].correct;
  document.querySelectorAll(".answer").forEach((ans) => {
    if (ans.textContent.startsWith(correct)) {
      ans.classList.add("correct");
    }
  });
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent = "Test bitdi 🎉";
    answersEl.innerHTML = "";
    timerEl.textContent = "";
    nextBtn.style.display = "none";
  }
};

loadQuestion();

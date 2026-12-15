import { lengthGroup } from './wand-image.js?v=9';

const woods = {
  Acacia: {
    en: "Acacia has a private language. In another hand it might barely stir, yet it catches the smallest change in your intent. You have a gift for delicate charms whose workings only you can see.",
    ru: "У акации свой тайный язык. В чужих руках она едва шевельнётся, зато у тебя улавливает малейшую перемену замысла. Твой дар особенно заметен в тонких чарах, секрет которых знаешь только ты.",
  },
  Alder: {
    en: "Alder recognises the instinct to help before anyone asks. You may find that your best spells come in silence, in the instant between seeing a friend stumble and catching them.",
    ru: "Ольха ценит твою готовность прийти на помощь ещё до того, как о ней попросят. Тебе могут особенно хорошо даваться невербальные чары. Друг едва успеет оступиться, а твоё заклинание уже подхватит его в воздухе.",
  },
  Apple: {
    en: "Applewood is drawn to high ideals and a gift for making others feel welcome. In your company even a wary magical creature might venture close enough to tell you its story.",
    ru: "Яблоня тянется к тем, кто верит в добро и умеет расположить к себе других. Рядом с тобой даже самое осторожное волшебное существо, пожалуй, решится подойти поближе и заговорить на своём языке.",
  },
  Ash: {
    en: "Ash knows the value of a promise. It senses how firmly you hold to a decision once you have thought it through, and gives you that same loyalty in return. This is a wand to keep for life.",
    ru: "Ясень знает цену данному слову. Он чувствует, как твёрдо ты держишься однажды принятого решения, и отвечает тебе такой же верностью. С такой палочкой редко расстаются даже спустя десятки лет.",
  },
  Aspen: {
    en: "Aspen has a long history in the duelling club. It likes your readiness to make the first move, especially when it means breaking with tradition and trying something nobody else has dared.",
    ru: "У осины давняя слава дуэльной палочки. Ей по душе твоя решимость сделать первый шаг, особенно когда приходится отступить от традиции и попробовать то, на что пока никто не отважился.",
  },
  Beech: {
    en: "Beech prizes the wisdom to hear both sides of a story. Your patience with different points of view carries over into spellwork, where you notice fine distinctions that others miss.",
    ru: "Бук ценит твою способность выслушать обе стороны спора и понять каждую из них. В волшебстве эта чуткость помогает тебе уловить тончайшую разницу между двумя почти одинаковыми заклинаниями.",
  },
  'Black Walnut': {
    en: "Black walnut is a keen judge of self-deception. A spell that keeps slipping away may come easily the moment you admit what you really want. Your intuition is strongest when you trust it enough to be honest.",
    ru: "Чёрный орех тонко чувствует самообман. Бывает, что упрямое заклинание вдруг удаётся, стоит тебе признаться себе в том, чего на самом деле хочется. В такие минуты особенно ярко проявляется твоя интуиция.",
  },
  Blackthorn: {
    en: "Blackthorn senses the fighter in you. Your bond may be sealed on the first truly difficult night you weather together. From then on, the feel of its handle in your palm will remind you what you can endure.",
    ru: "Тёрн чувствует в тебе бойцовский дух. По-настоящему вы можете сродниться в первую же трудную ночь, которую переживёте вместе. С тех пор одно прикосновение к рукояти будет напоминать тебе, сколько сил у тебя в запасе.",
  },
  Cedar: {
    en: "Cedar values loyalty and a sharp eye for pretence. You can usually tell when a friend’s brave smile hides trouble. Anyone who means them harm will soon discover just how formidable your magic can be.",
    ru: "Кедр выбирает за верность и проницательность. Ты замечаешь, когда за бодрой улыбкой друга прячется беда. Если близким грозит опасность, твоя магия способна удивить даже тех, кто давно тебя знает.",
  },
  Cherry: {
    en: "Cherry holds a surprising reserve of power beneath its blossom. It trusts your self-control, especially the rare ability to judge exactly how much magic a situation calls for.",
    ru: "За нежными цветами вишни скрывается удивительная мощь. Такая древесина говорит о твоей выдержке. Даже в решающий миг ты чувствуешь, сколько силы вложить в чары и когда остановиться.",
  },
  Chestnut: {
    en: "Chestnut takes its character from the work you love. A season spent tending magical plants or earning a creature’s trust can leave as deep a mark on this wand as years in a classroom.",
    ru: "Каштан меняется вместе с твоими увлечениями. За одно лето, проведённое с тобой в теплицах или за уходом за волшебными зверями, эта палочка может научиться большему, чем за годы уроков.",
  },
  Cypress: {
    en: "Cypress is drawn to quiet courage. It recognises the part of you that would turn back for a friend despite knowing exactly what waits in the dark. Your own fears are among the things you are willing to face.",
    ru: "Кипарис тянется к тихой отваге. Он знает, что ты вернёшься за другом, даже если точно представляешь, что ждёт вас в темноте. Твоего мужества хватает и на встречу с собственными страхами.",
  },
  Dogwood: {
    en: "Dogwood shares your taste for mischief. A playful experiment may end in a very loud surprise, but the same quick wit can turn a simple classroom charm into an ingenious escape when you need one.",
    ru: "Кизил разделяет твою любовь к озорству. Даже простенькая шутка с такой палочкой может закончиться оглушительным хлопком. А в трудную минуту та же изобретательность подскажет, как выбраться из ловушки с помощью школьных чар.",
  },
  Ebony: {
    en: "Ebony respects a mind of its own. You can stand by an unpopular idea long enough to make it work. That independence is a fine gift for Transfiguration, where you must see what a thing could become.",
    ru: "Эбеновое дерево ценит независимость суждений. Ты можешь отстаивать необычную идею, даже когда в неё больше никто не верит. В трансфигурации этот дар помогает разглядеть в самом обычном предмете его будущую форму.",
  },
  Elder: {
    en: "Elder is exceptionally selective. It senses an unusual ambition in you and asks you to earn its trust over and over. The hardest part of mastering this wand may be deciding when to leave a powerful spell uncast.",
    ru: "Бузина крайне разборчива. Она чувствует в тебе редкую тягу к великим свершениям, и её доверие приходится заслуживать снова и снова. Самым трудным уроком может стать умение вовремя удержаться от сильного заклинания.",
  },
  Elm: {
    en: "Elm has an affinity for grace under pressure. You can hold a complicated spell in your mind from beginning to end, making an intricate piece of magic look effortless.",
    ru: "Вяз ценит самообладание и изящество. Ты умеешь удержать в уме весь рисунок сложного заклинания до последнего взмаха. Со стороны кажется, будто чары получились сами собой.",
  },
  'English Oak': {
    en: "English oak recognises both courage and a feel for the living world. You might sense a change in the forest from a sudden hush in the branches. This wand is a faithful companion on unfamiliar paths.",
    ru: "Черешчатый дуб узнаёт в тебе смелость и чуткость к живому миру. По внезапной тишине в ветвях ты можешь почувствовать, что в лесу что-то изменилось. На незнакомой тропе такая палочка станет верным спутником.",
  },
  Fir: {
    en: "Fir is known for finding survivors. It trusts your ability to keep a clear purpose through a sudden change of plans. The same concentration can hold a difficult transformation steady.",
    ru: "Пихта славится умением находить тех, кто выберется из любой передряги. Когда все планы рушатся, ты всё ещё помнишь о главном. Эта сосредоточенность особенно ценна в сложных превращениях.",
  },
  Hawthorn: {
    en: "Hawthorn has a gift for both healing and curses. It is at home with the contradictions in you, especially when anger and tenderness spring from the same wish to protect someone. A clear intention guides this demanding wood.",
    ru: "Боярышнику подвластны и целительные чары, и проклятия. Ему близки твои противоречия, особенно когда и гнев, и нежность рождаются из одного желания защитить дорогого человека. Перед взмахом важно понять, чего ты хочешь добиться.",
  },
  Hazel: {
    en: "Hazel is finely attuned to your feelings. You might notice a tremor in the tip before you realise how deeply something has moved you. Naming that feeling can give your magic extraordinary clarity.",
    ru: "Лещина чутко отзывается на твои чувства. Иногда кончик палочки дрогнет прежде, чем ты поймёшь, как сильно тебя что-то задело. Стоит разобраться в своих переживаниях, и чары обретают удивительную точность.",
  },
  Holly: {
    en: "Holly sees a protector in you, someone likely to set out on a dangerous errand for a good cause. Each time you channel a flash of temper into a shield for someone else, you grow closer to this wand.",
    ru: "Остролист видит в тебе защитника. Ради доброго дела ты можешь отправиться в самый опасный путь. Каждый раз, когда тебе удаётся превратить вспышку гнева в защитные чары для другого, ваша с палочкой связь крепнет.",
  },
  Hornbeam: {
    en: "Hornbeam is drawn to a consuming passion. It learns the small habits you develop while practising your favourite magic until even an ordinary spell bears a signature that is unmistakably yours.",
    ru: "Граб выбирает тех, кто способен увлечься одним делом на всю жизнь. Пока ты оттачиваешь любимые чары, палочка перенимает мельчайшие особенности твоих движений. Вскоре даже в простом заклинании можно узнать твой почерк.",
  },
  Larch: {
    en: "Larch has an eye for gifts you have yet to discover. You may pick it up hoping for a little courage and find yourself casting the very spell you thought was years beyond your reach.",
    ru: "Лиственница умеет разглядеть способности, о которых ты пока и не догадываешься. Берёшь её в руки, чтобы набраться смелости, и вдруг тебе удаются чары, до которых, казалось, ещё несколько лет учёбы.",
  },
  Laurel: {
    en: "Laurel delights in hard-won honours. It senses your wish to do something worth remembering and thrives on the hours of unseen practice behind a single dazzling performance.",
    ru: "Лавр любит заслуженные победы. Он чувствует твоё желание совершить что-то памятное. Особенно хорошо вы ладите в долгие часы тайных репетиций, которые предшествуют одной блистательной минуте на виду у всех.",
  },
  Maple: {
    en: "Maple has a traveller’s heart. You are happiest with a new horizon in sight, whether it lies beyond the mountains or on the first page of a difficult book. An ambitious project brings out the best in this wood.",
    ru: "У клёна душа путешественника. Тебе нравится открывать неизведанное, будь то долина за горным перевалом или первая страница трудной книги. Чем смелее твой замысел, тем охотнее откликается палочка.",
  },
  Pear: {
    en: "Pear recognises generosity in small, everyday acts. Your magic shines when it makes someone feel at home. Even after years of lighting fires for late arrivals, a pear wand can look as fresh as the day it chose you.",
    ru: "Груша замечает щедрость в мелочах. Твоя магия особенно хороша, когда с её помощью кто-то чувствует себя дома. Даже спустя годы, согрев сотни припозднившихся гостей, такая палочка может выглядеть совсем как новая.",
  },
  Pine: {
    en: "Pine enjoys the company of an independent thinker. Left alone with a puzzle, you are likely to invent a spell of your own. Try it in silence sometime, as pine is especially receptive to unspoken magic.",
    ru: "Сосне по душе твоя самостоятельность. Оставшись наедине с трудной задачей, ты вполне можешь изобрести собственное заклинание. Однажды попробуй произнести его мысленно. Сосна особенно чутка к безмолвным чарам.",
  },
  Poplar: {
    en: "Poplar values integrity. You keep your word even when nobody would know if you broke it. That steadiness shows in your spellwork, especially when others are counting on a charm to hold.",
    ru: "Тополь ценит порядочность. Ты держишь слово, даже если о нарушенном обещании никто бы не узнал. В магии эта надёжность особенно заметна, когда от стойкости твоих чар зависят другие.",
  },
  'Red Oak': {
    en: "Red oak responds to your quick reactions. In the pause between two spells you can spot an opening and improvise a surprising reply. It is easy to see why duellists prize this wood.",
    ru: "Красный дуб откликается на быстроту твоей реакции. За короткую паузу между двумя заклинаниями ты успеваешь заметить оплошность соперника и придумать неожиданный ответ. За это красный дуб так любят дуэлянты.",
  },
  Redwood: {
    en: "Redwood has a reputation for luck. You have a knack for noticing the one door left ajar and the nerve to slip through it in time. Together you make a remarkable pair of escape artists.",
    ru: "Секвойя славится тем, что приносит удачу. Часть секрета кроется в тебе. У тебя хватает наблюдательности заметить единственную приоткрытую дверь и смелости проскользнуть в неё в нужный миг.",
  },
  Rowan: {
    en: "Rowan is at its best in protective magic. When trouble breaks out, you have the presence of mind to count who is still outside the shield. That instinct makes your protection especially hard to break.",
    ru: "Рябина особенно сильна в защитных чарах. Даже в разгар суматохи ты успеваешь оглянуться и проверить, все ли укрылись за щитом. Именно эта забота о каждом придаёт твоей защите особую стойкость.",
  },
  'Silver Lime': {
    en: "Silver lime has a long association with Seers. It recognises your feel for things left unsaid. A passing image or a half-remembered dream may help you notice a connection long before you can explain it.",
    ru: "Серебристая липа издавна считается деревом провидцев. В тебе она узнаёт способность чувствовать невысказанное. Мимолётный образ или обрывок сна порой помогает тебе уловить связь между событиями задолго до того, как ты сможешь её объяснить.",
  },
  Spruce: {
    en: "Spruce likes a bold hand and a sense of humour. If a practice charm fills the room with feathers, you can laugh and try again. That confidence earns the loyalty of a famously headstrong wand.",
    ru: "Ели по душе твоя смелость и чувство юмора. Если на первом занятии от твоих чар всю комнату засыплет перьями, ты сумеешь рассмеяться и попробовать снова. Так и завоёвывают верность этой своенравной палочки.",
  },
  Sycamore: {
    en: "Sycamore shares your appetite for discovery and soon tires of routine. Give an old charm a purpose you have never tried before and you may feel the same thrill in the handle as on your first day together.",
    ru: "Явор разделяет твою жажду открытий и быстро скучает от однообразия. Придумай новое применение знакомым чарам, и в ладони снова пробежит тот самый трепет, который ты помнишь с первой встречи с палочкой.",
  },
  Vine: {
    en: "Vine is drawn to hidden depths. It senses the dream you rarely speak about, the one that might surprise even your closest friends. Your most distinctive magic may grow out of that private ambition.",
    ru: "Виноградная лоза умеет заглянуть в самые глубины души. Она чувствует заветную мечту, о которой ты редко говоришь и которая удивила бы даже близких друзей. Именно из этой мечты может родиться твоё самое необычное волшебство.",
  },
  Walnut: {
    en: "Walnut delights in an inventive mind. You want to take a spell apart to see how it works, then put it together a little differently. This wood makes a willing partner for your experiments.",
    ru: "Грецкий орех любит изобретателей. Тебе интересно разобрать заклинание на части, понять, как оно устроено, и собрать заново по-своему. Такая палочка охотно принимает участие в твоих опытах.",
  },
  Willow: {
    en: "Willow sees room for growth where you see reasons to doubt yourself. Its gift for healing suits the care you take with fragile things. With every small hurt you mend, your confidence has a chance to grow too.",
    ru: "Ива видит простор для роста там, где ты находишь повод усомниться в себе. Её дар к исцелению созвучен твоей бережности. С каждой залеченной царапиной понемногу крепнет и твоя вера в собственные силы.",
  },
  Yew: {
    en: "Yew has long been linked with the boundary between life and death. It recognises your courage in facing loss and the fierce tenderness with which you guard the people you love.",
    ru: "Тис издавна связывают с границей между жизнью и смертью. Он узнаёт в тебе мужество смотреть в лицо утрате и ту особую нежность, с которой ты защищаешь самых дорогих тебе людей.",
  },
};

const cores = {
  'Unicorn hair': {
    en: "Unicorn hair gives your magic a steady rhythm. Even on a difficult day, a familiar charm feels reassuringly the same. This core forms a lasting attachment to its first owner and resists the Dark Arts.",
    ru: "Волос единорога придаёт магии постоянство. Даже в день, когда всё валится из рук, знакомое заклинание звучит так же уверенно, как накануне. Эта сердцевина хранит особую верность первому владельцу и сопротивляется тёмным искусствам.",
  },
  'Dragon heartstring': {
    en: "Dragon heartstring gives your spells a fiery intensity. It picks up new magic quickly and can turn a first attempt into quite a spectacle. Your challenge is to coax a single spark from a core eager to give you a bonfire.",
    ru: "Сердечная жила дракона наполняет чары огненной силой. Она быстро осваивает новую магию, и даже первая попытка может оказаться весьма зрелищной. Твоё мастерство проявится, когда удастся высечь одну искру там, где палочка охотно разожгла бы целый костёр.",
  },
  'Phoenix feather': {
    en: "Phoenix feather gives this wand a mind of its own. It may take time to earn its trust, and now and then it may act a heartbeat before you do. As your bond deepens, an unusually wide range of magic opens up to you.",
    ru: "Перо феникса наделяет палочку собственной волей. Её доверие приходит постепенно, а иногда она решается на действие на мгновение раньше тебя. Чем лучше вы понимаете друг друга, тем больше самых разных видов магии открывается перед тобой.",
  },
};

const lengths = {
  very_short: {
    en: "This compact length suggests a gift for fine detail. Picture tracing a spell along the hairline crack in a teacup. A tiny turn of your wrist is enough to guide the magic exactly where you want it.",
    ru: "Короткая палочка указывает на склонность к тонкой работе. Представь, как ты ведёшь кончиком вдоль едва заметной трещинки на фарфоре. Лёгкого поворота кисти хватает, чтобы чары легли точно по её краям.",
  },
  quite_short: {
    en: "A wand a little on the short side suits an economical style. You can tuck a complete spell into a small, graceful gesture, as discreet as turning the page of a book.",
    ru: "Палочка чуть короче средней подходит тем, кто обходится минимумом движений. В твоих руках целое заклинание может уместиться в одном изящном жесте, едва заметном со стороны, словно ты перелистываешь страницу.",
  },
  average: {
    en: "A medium length gives you room to vary your gestures. You can move from a precise turn of the wrist to a sweeping arc in one spell, like lighting a candle and then carrying its glow across the hall.",
    ru: "Средняя длина даёт свободу менять размах движения прямо во время заклинания. Представь, как лёгким поворотом кисти ты зажигаешь одну свечу, а затем плавной дугой разносишь её свет по всему залу.",
  },
  quite_long: {
    en: "A longer wand suits an expressive style. The tip traces a generous arc that lends shape to your intention. Imagine drawing a sheltering dome over your friends in a single flowing sweep.",
    ru: "Длина чуть больше средней говорит о выразительной манере колдовать. Кончик палочки описывает широкую дугу, словно очерчивая твой замысел в воздухе. Представь, как одним плавным взмахом ты укрываешь друзей защитным куполом.",
  },
  very_long: {
    en: "This unusually long wand suggests a taste for the dramatic. You like to give a spell room to unfold, as if you were raising a whole sky of stars over the Great Hall. Length hints at your style of magic, while its power is yours to develop.",
    ru: "Такая длинная палочка говорит о любви к эффектным чарам. Тебе нравится давать волшебству простор, словно одним взмахом ты зажигаешь целое звёздное небо над Большим залом. Длина подсказывает манеру колдовать, а силу ты развиваешь с опытом.",
  },
};

const flexibilities = {
  'Reasonably supple': {
    en: "Moderate flexibility suggests you adapt best with something familiar to build on. You might try a new charm by borrowing the rhythm of one you already love.",
    ru: "Умеренная гибкость говорит о том, что вам с палочкой легче осваивать новое с опорой на знакомое. Ритм любимого заклинания может стать отправной точкой для совсем других чар.",
  },
  Unbending: {
    en: "An unbending wand suggests a shared sense of purpose. When the rules around you change, you take a moment to decide which parts of your practice are worth keeping at any cost.",
    ru: "Несгибаемость палочки говорит о верности принципам. Даже когда вокруг меняются все правила, ты хорошо знаешь, в чём можно уступить, а что для тебя останется неизменным.",
  },
  'Slightly springy': {
    en: "A little spring suggests you recover quickly from surprises. A missed spell can give you just the clue you need to adjust your next attempt.",
    ru: "Лёгкая упругость говорит о том, как быстро вы с палочкой приходите в себя после неожиданности. Даже неудачный взмах часто подсказывает тебе, что изменить в следующей попытке.",
  },
  'Surprisingly swishy': {
    en: "A lively flick at the tip suggests a flair for improvisation. You and your wand can change course in the middle of a spell when a better idea suddenly strikes.",
    ru: "Неожиданно хлёсткое движение кончика выдаёт вашу с палочкой любовь к импровизации. Если посреди заклинания тебя осенит идея получше, вы успеете сменить замысел прямо на ходу.",
  },
  Supple: {
    en: "A supple wand suggests an easy give and take. You sense when a familiar approach has run its course, and your wand follows readily as you explore a different way.",
    ru: "Гибкость говорит о том, как легко вы с палочкой подстраиваетесь друг под друга. Ты чувствуешь, когда привычный приём исчерпал себя, и палочка охотно следует за тобой в поисках другого пути.",
  },
  Rigid: {
    en: "A rigid wand suggests a liking for structure. When you face unfamiliar magic, it helps to break the spell into steps and learn the purpose of each movement.",
    ru: "Жёсткость палочки говорит о любви к порядку. Вам проще освоить незнакомые чары, если разложить заклинание на части и разобраться, для чего нужно каждое движение.",
  },
  Hard: {
    en: "A hard wand suggests that confidence comes through practice. Once a new technique has proved itself in your hands, it becomes a habit you can count on under pressure.",
    ru: "Твёрдость палочки подсказывает, что уверенность приходит к вам через практику. Стоит новому приёму несколько раз оправдать себя, и в решающий миг руки сами вспомнят нужное движение.",
  },
  Unyielding: {
    en: "An unyielding wand suggests you both need a good reason to change. You question a new method closely, and when you finally adopt it, you know exactly why it works for you.",
    ru: "Неподатливость говорит о том, что вам с палочкой нужна веская причина для перемен. Ты придирчиво изучаешь новый способ колдовать и к моменту выбора уже точно знаешь, чем он тебе подходит.",
  },
  Brittle: {
    en: "A brittle wand calls for care during sudden changes. You are sensitive to the first hint of strain. A brief pause to find your rhythm again can save a delicate spell.",
    ru: "Хрупкость палочки говорит о чувствительности к резким переменам. Ты рано замечаешь, когда напряжение нарастает. Порой короткой паузы хватает, чтобы снова поймать общий ритм и сберечь тонкие чары.",
  },
  'Quite bendy': {
    en: "A wand that bends readily suggests you learn by trying alternatives. Give yourself the same magical task three times and you may come up with three different solutions.",
    ru: "Палочка легко гнётся, словно приглашая тебя поэкспериментировать. Вы лучше всего учитесь, когда пробуете разные подходы. Дай вам одну задачу трижды, и каждый раз вы найдёте новое решение.",
  },
  Pliant: {
    en: "A pliant wand is quick to pick up a new rhythm. You may find it easy to learn by watching someone cast a spell, then gradually give the borrowed gesture a style of your own.",
    ru: "Податливая палочка быстро перенимает новый ритм. Тебе может быть легко учиться, наблюдая за чужими чарами. Сначала ты повторяешь увиденный жест, а со временем придаёшь ему свой почерк.",
  },
  Solid: {
    en: "A solid wand suggests you stay grounded in unfamiliar surroundings. Even on your first night in a strange place, the familiar weight in your hand helps you settle into your usual rhythm.",
    ru: "Прочность палочки говорит о вашей способности сохранять спокойствие в непривычной обстановке. Даже в первую ночь на новом месте знакомая тяжесть в ладони помогает тебе вернуться к привычному ритму.",
  },
  'Quite flexible': {
    en: "This degree of flexibility suggests an ear for other people’s magic. When casting together, you can adjust your timing to a partner and bring two different styles into harmony.",
    ru: "Такая гибкость говорит о чуткости к чужой магии. Когда вы колдуете вместе с другом, тебе легко подхватить его ритм и сделать так, чтобы два разных заклинания зазвучали в лад.",
  },
  'Slightly yielding': {
    en: "A little give suggests a preference for gradual change. You refine a familiar spell one detail at a time until, almost without noticing, you have made it entirely your own.",
    ru: "Лёгкая податливость говорит о склонности к постепенным переменам. Вы с палочкой меняете в знакомых чарах по одной детали, пока однажды не обнаружите, что создали собственное заклинание.",
  },
};

export function wandProfile({ wood, core, inches, flexibility }, language) {
  return {
    wood: woods[wood][language],
    core: cores[core][language],
    length: lengths[lengthGroup(inches)][language],
    flexibility: flexibilities[flexibility][language],
  };
}

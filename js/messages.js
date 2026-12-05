/* Bibliothèque de messages : MSG[langue][destinataire][ton] = [textes] */
const MSG = {
fr: {
  famille: {
    touchant: ["Que cette nouvelle année nous garde tous ensemble, en bonne santé, et remplie de rires et de tendresse.\nJe vous aime.",
               "Merci d'être ma famille, mon refuge et ma force. Je vous souhaite une année douce, pleine de petits moments qui comptent vraiment."],
    drole:    ["Nouvelle année, bonne résolution : manger moins de gâteaux… dès que la boîte sera vide. Je t'aime quand même !",
               "Je te souhaite une année sans dispute pour la télécommande et avec plein de repas de famille (toi, pas aux fourneaux, promis)."],
    formel:   ["En ce début d'année, je vous adresse mes vœux les plus sincères de bonheur, de santé et de prospérité pour vous et toute la famille.",
               "Que la nouvelle année apporte à chacun de vous sérénité, réussite et de nombreux moments de joie partagés."]
  },
  amis: {
    touchant: ["Merci d'être de ceux qui comptent. Je te souhaite une année pleine de belles surprises, de fous rires et de projets qui te ressemblent.",
               "À toi qui es là dans les bons comme dans les mauvais jours : que cette année te rende au centuple tout ce que tu donnes."],
    drole:    ["Cette année, je te souhaite : zéro réveil trop tôt, 100 % de bonne humeur et un compte en banque qui fait de la gym !",
               "Bonne année ! Que tes projets avancent plus vite que ma connexion et que tes soucis fondent comme neige au soleil."],
    formel:   ["Je te présente mes meilleurs vœux de bonheur, de santé et de réussite pour cette nouvelle année.",
               "Que cette année t'apporte sérénité, succès et belles rencontres. Très belle année à toi !"]
  },
  collegues: {
    touchant: ["Merci pour votre énergie et votre bienveillance au quotidien. Je vous souhaite une année riche en réussites et en moments de bonheur.",
               "Travailler à vos côtés est une chance. Belle et heureuse année à vous, ainsi qu'à ceux qui vous sont chers."],
    drole:    ["Que cette année vous apporte moins de réunions, plus de café et des e-mails qui se terminent par « problème résolu » !",
               "Je vous souhaite une année sans « répondre à tous » malheureux et avec beaucoup de pauses gourmandes."],
    formel:   ["Je vous présente mes meilleurs vœux pour la nouvelle année, sur le plan personnel comme professionnel.",
               "Que cette année vous apporte réussite dans vos projets, santé et satisfaction. Bien cordialement."]
  },
  couple: {
    touchant: ["Une année de plus à tes côtés, et c'est toujours toi que je choisis. Merci pour ton amour, ta patience et ta lumière.",
               "Que cette nouvelle année nous trouve encore plus complices, plus amoureux et toujours main dans la main."],
    drole:    ["Bonne année mon amour ! Promis, j'essaie de ne plus laisser traîner mes chaussettes… dès demain. Peut-être.",
               "Je te souhaite une année avec moi dedans : c'est le plus beau des cadeaux (je suis modeste)."],
    formel:   ["En ce début d'année, je te redis tout mon amour et te souhaite bonheur, santé et réussite dans tout ce que tu entreprends.",
               "À nos projets, à nos rêves et à tout ce que cette année nous réserve. Je t'aime."]
  },
  clients: {
    touchant: ["Votre confiance est notre plus beau cadeau. Merci, et très belle année à vous et à vos proches.",
               "Merci de nous accompagner. Nous vous souhaitons une année de projets réussis et de belles satisfactions."],
    drole:    ["Cette année, nous vous promettons encore plus de qualité et moins de jargon. Bonne année !",
               "Que votre année soit aussi réussie que nos meilleurs projets… et sans aucune mauvaise surprise !"],
    formel:   ["Toute l'équipe vous présente ses meilleurs vœux de réussite et de prospérité pour la nouvelle année.",
               "Nous vous remercions de votre fidélité et vous adressons nos vœux les plus sincères pour cette nouvelle année."]
  }
},
en: {
  famille: {
    touchant: ["May this new year keep us all together, healthy, and full of laughter and tenderness.\nI love you all.",
               "Thank you for being my family, my refuge and my strength. I wish you a gentle year, full of the small moments that truly matter."],
    drole:    ["New year, new resolution: eat fewer cakes… as soon as the box is empty. Love you anyway!",
               "I wish you a year with no fights over the remote and plenty of family dinners (you, not at the stove, I promise)."],
    formel:   ["At the start of the year, I send you my warmest wishes for happiness, health and prosperity, to you and the whole family.",
               "May the new year bring each of you peace, success and many shared moments of joy."]
  },
  amis: {
    touchant: ["Thank you for being one of the people who matter. I wish you a year full of lovely surprises, belly laughs and projects that feel like you.",
               "To you, who are there on good days and bad: may this year give you back a hundredfold all that you give."],
    drole:    ["This year I wish you: zero early alarms, 100% good mood and a bank account that hits the gym!",
               "Happy New Year! May your projects move faster than my Wi-Fi and your worries melt like snow in the sun."],
    formel:   ["I send you my very best wishes for happiness, health and success in the new year.",
               "May this year bring you serenity, success and lovely encounters. Happy New Year!"]
  },
  collegues: {
    touchant: ["Thank you for your energy and kindness every day. I wish you a year rich in success and happy moments.",
               "Working with you is a privilege. Wishing you and your loved ones a wonderful, happy year."],
    drole:    ["May this year bring you fewer meetings, more coffee, and emails that end with “issue resolved”!",
               "I wish you a year with no accidental “reply all” and plenty of snack breaks."],
    formel:   ["I extend my best wishes for the new year, both personally and professionally.",
               "May this year bring you success in your projects, good health and satisfaction. Kind regards."]
  },
  couple: {
    touchant: ["One more year by your side, and it's still you I choose. Thank you for your love, patience and light.",
               "May this new year find us even closer, more in love and always hand in hand."],
    drole:    ["Happy New Year, my love! I promise to stop leaving my socks around… starting tomorrow. Maybe.",
               "I wish you a year with me in it: it's the best gift there is (I'm so humble)."],
    formel:   ["At the start of this year, I tell you again all my love and wish you happiness, health and success in everything you do.",
               "To our plans, our dreams and everything this year holds for us. I love you."]
  },
  clients: {
    touchant: ["Your trust is our greatest gift. Thank you, and a very happy new year to you and your loved ones.",
               "Thank you for being with us. We wish you a year of successful projects and great satisfaction."],
    drole:    ["This year we promise even more quality and less jargon. Happy New Year!",
               "May your year be as successful as our best projects… and free of any bad surprise!"],
    formel:   ["The whole team extends its best wishes for success and prosperity in the new year.",
               "Thank you for your loyalty. We send you our warmest wishes for the new year."]
  }
}};

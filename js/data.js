/* Návod je v README.md. eu:true = logo EU u aktivity, dávej jen tam, kde ji EU opravdu financuje. slug = název složky stránky (např. opportunities/white-rainbow/). */
const DATA={
  opportunities:[
    {slug:"when-i-was-your-age", open:false, eu:true,
     hero:{cs:"images/opportunities/when-i-was-your-age/poster-cs.jpg", en:"images/opportunities/when-i-was-your-age/poster-en.jpg"},
     location:"Sărata Monteoru & Buzău",
     applyUrl:"https://forms.gle/sF9AjznCzPSEE2BZ6",
     cs:{title:"When I Was Your Age, Intelligence Was Called Brain", country:"Rumunsko", dates:"3.–13. listopadu 2026",
         short:"Chceš na 11 dní vyrazit do Rumunska, poznat lidi z celé Evropy a zažít Erasmus+ Youth Exchange?",
         details:"Hledáme 4 účastníky ve věku 18–25 let + 1 group leadera 18+ na projekt „When I Was Your Age, Intelligence Was Called Brain“.\n\nČeká tě mezinárodní prostředí, workshopy a aktivity zaměřené na AI, sociální sítě, mediální gramotnost a zodpovědné používání technologií, intercultural evening a společná práce s mladými lidmi z dalších evropských zemí. Každý účastník navíc získá Youthpass certifikát.",
         requirements:["4 účastníci ve věku 18–25 let","1 group leader (18+)"],
         covered:["Ubytování, jídlo a program jsou hrazené z Erasmus+","Cestovní náklady jsou proplacené do stanoveného Erasmus+ limitu","Youthpass certifikát pro každého účastníka"],
         cta:"Pojeď s námi do Rumunska!", applyLabel:"Přihláška a infopack"},
     en:{title:"When I Was Your Age, Intelligence Was Called Brain", country:"Romania", dates:"3–13 November 2026",
         short:"Want to spend 11 days in Romania, meet people from all over Europe and experience an Erasmus+ Youth Exchange?",
         details:"We are looking for 4 participants aged 18–25 + 1 group leader (18+) for the project “When I Was Your Age, Intelligence Was Called Brain”.\n\nExpect an international environment, workshops and activities on AI, social media, media literacy and the responsible use of technology, an intercultural evening and joint work with young people from other European countries. Every participant also receives a Youthpass certificate.",
         requirements:["4 participants aged 18–25","1 group leader (18+)"],
         covered:["Accommodation, meals and the programme are covered by Erasmus+","Travel costs are reimbursed up to the Erasmus+ limit","Youthpass certificate for every participant"],
         cta:"Join us in Romania!", applyLabel:"Application and infopack"}},
    /* {slug:"white-rainbow", open:true, eu:true, hero:"images/opportunities/white-rainbow/hero.jpg",
       country:"Česko", location:"Brandýs nad Labem", dates:"1.-8. 6. 2027", deadline:"15. 3. 2027",
       applyUrl:"https://odkaz-na-prihlasku", infopack:"reports/white-rainbow-infopack.pdf",
       cs:{title:"Název", short:"Krátký popis", details:"Podrobný popis.\n\nDalší odstavec.", requirements:["Věk 18-30","Z Evropy"], covered:["Ubytování","Strava","Cestovné do limitu"]},
       en:{title:"Title", short:"Short description", details:"Detailed description.", requirements:["Age 18-30"], covered:["Accommodation","Food","Travel up to limit"]}} */
  ],
  projects:[
    /* status: "ongoing" = stránka Projekty, "completed" = stránka Dokončené projekty
       {slug:"digital-grit", status:"completed", eu:true, hero:"images/projects/digital-grit/hero.jpg", location:"Brandýs nad Labem", dates:"1.-8. 6. 2026",
       photos:["images/projects/digital-grit/1.jpg","images/projects/digital-grit/2.jpg"], report:"reports/digital-grit.pdf",
       cs:{title:"Název", short:"Krátký popis", details:"Popis projektu."}, en:{title:"Title", short:"Short description", details:"Project description."}} */
  ],
  /* Portréty týmu na stránce O nás: doplň cestu, např. "images/team/samuel-jasensky.jpg". Prázdné = iniciály. */
  portraits:{samuel:"images/team/samuel-jasensky.webp", tereza:"images/team/tereza-langrova.webp", vasyl:"images/team/vasyl-fedurco.webp", edgar:"images/team/edgar-asatrjan.webp"},
  activities:[
    /* Jen skutečné místní akce. První se ukáže na stránce O nás i jako aktualita na úvodu.
       {photo:"images/activities/nazev.jpg", link:"reports/vystup.pdf",
        cs:{date:"měsíc a rok", location:"místo", title:"Název", role:"Role spolku.", description:"Co účastníci dělali.", result:"Co vytvořili nebo se naučili.", linkLabel:"Výstup"},
        en:{date:"month and year", location:"place", title:"Title", role:"Our role.", description:"What participants did.", result:"What they made or learnt.", linkLabel:"Output"}}, */
  ]
};

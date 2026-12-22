# Klimkaart vanuit Haren

Vind een klim voor je interval. Kies uit 76 klimsegmenten in 30 gebieden, van de VAM-berg tot de Harz.

[Download index.html](https://github.com/jeroenhut/Klimkaart/raw/refs/heads/main/index.html) en open het bestand in je browser. De kaart en de JavaScript-berekeningen zitten in één bestand. Alleen de bronlinks en autoroutes hebben internet nodig. Als een voorvertoning op je iPhone geen JavaScript uitvoert, blijven de vaste vermogens en filters beschikbaar.

![Klimkaart vanuit Haren](Klimkaart-76.png)

## Een interval kiezen

1. Kies een training en blokduur. Met de schuifregelaar kun je het vermogen aanpassen in stappen van 5 W. De bovengrens per blok is een schatting op basis van recente prestaties. Met **Zonevermogen** keer je terug naar het vaste vermogen.
2. Tik op de kaart of kies een gebied. De kaart opent met de 38 nieuwe klimmen. Kies **Alle gebieden** voor alle 76. Het zoekveld zoekt binnen je selectie.
3. **Alleen lang genoeg** verbergt klimmen die voor je blok te kort zijn. **Krap** betekent minder dan 10% tijd over. Gebieden met een geschikte klim blijven in volle kleur.
4. Sorteer op reistijd, hoogtemeters of aansluiting bij de blokduur. Als de geschatte klimtijd langer is dan de gekozen inspanning realistisch vol te houden is, zie je wanneer je het blok beëindigt.

Het rekenmodel gebruikt 76 kg lichaamsgewicht, 10 kg materiaal en 285 W FTP. Tijden zijn schattingen bij windstil weer. De autoroutes gaan naar de startomgeving. Bekijk het gekoppelde klimprofiel voor de precieze start.

## GitHub Pages activeren

Een beheerder kan in [Settings → Pages](https://github.com/jeroenhut/Klimkaart/settings/pages) kiezen voor **Deploy from a branch → main → / (root) → Save**.

Met Node.js en de GitHub CLI kan het ook vanuit de gedownloade repository. Meld je zo nodig eerst aan met `gh auth login --hostname github.com` en voer daarna uit

```sh
node enable-pages.mjs
```

Het script vraagt publicatie aan voor de hoofdmap van `main` in `jeroenhut/Klimkaart`. Een bestaande Pages-configuratie blijft behouden. Zodra de publicatie klaar is, kun je de [klimkaart in Safari openen](https://jeroenhut.github.io/Klimkaart/).

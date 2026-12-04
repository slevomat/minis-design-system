#!/usr/bin/env bash
# Převzato z template v6 — 2026-10-26 (slevomat/claude-plugin-template),
# upraveno pro monorepo: plugin leží v podsložce (PLUGIN_DIR), ne v kořeni repa.
#
# Šťouchne marketplace repo po release — Cowork re-syncuje katalog jen při
# NOVÉM commitu v marketplace repu. Push do release/vN sám o sobě novou verzi
# do Cowork katalogu nedoručí — proto po každém release pushneme stamp commit
# do slevomat/claude-marketplace, odkud Cowork stahuje.
#
# Claude Code stamp nepotřebuje — verzi pluginu čte z jeho vlastního repa.
# Skript přesto patří do každého plugin repa: stojí jeden commit na vydání
# a plugin, který dnes v Coworku není, se tam může dostat později.
#
# Bez secretu MARKETPLACE_SSH_KEY se krok tiše přeskočí, aby nezablokoval
# release v repu, kde secret ještě není nastavený.
#
# Jméno a verze pluginu se čtou z $PLUGIN_DIR/.claude-plugin/plugin.json
# (výchozí PLUGIN_DIR je kořen repa, jako v plugin repech ze šablony).
#
# Spouští se z .github/workflows/marketplace-nudge.yml po pushi tagu minis--v*.

set -euo pipefail

if [ -z "${MARKETPLACE_SSH_KEY:-}" ]; then
    echo "MARKETPLACE_SSH_KEY není nastavená — šťouchnutí přeskakuji."
    exit 0
fi

MARKETPLACE_REPO="${MARKETPLACE_REPO:-git@github.com:slevomat/claude-marketplace.git}"

PLUGIN_DIR="${PLUGIN_DIR:-.}"
MANIFEST="$PLUGIN_DIR/.claude-plugin/plugin.json"
PLUGIN=$(jq -r '.name // empty' "$MANIFEST")
VER=$(jq -r '.version // empty' "$MANIFEST")
SHA=$(git rev-parse --short HEAD)

# Z PLUGIN vzniká cesta v CIZÍM repu, takže nesmí být prázdný. Prázdno odchytí
# `// empty` výš (chybějící klíč i JSON `null`); tahle větev je pro doslovný
# řetězec "null" v manifestu, který by jinak vyrobil `null.stamp` a nikdo by ho
# neuklidil. Tvar jména řeší whitelist níž.
case "${PLUGIN:-}" in
    ""|null) echo "❌ $MANIFEST nemá použitelné \`name\`." >&2; exit 1 ;;
esac
# Whitelist, ne blacklist. Lomítko by stamp položilo mimo `.cowork-sync/`, ale
# nebezpečná je i mezera, nový řádek a hlavně glob metaznaky: `name: "*"` udělá
# z `git add ".cowork-sync/*.stamp"` pathspec s globem, takže by se zastageovaly
# i cizí stampy. Jméno pluginu je slug, takže tím nic legitimního neodřízneme.
case "$PLUGIN" in
    *[!A-Za-z0-9._-]*)
        echo "❌ Jméno pluginu '$PLUGIN' smí být jen [A-Za-z0-9._-]." >&2; exit 1 ;;
esac
[ -n "$VER" ] || { echo "❌ $MANIFEST nemá \`version\`." >&2; exit 1; }

# Klíč i klon do vlastních dočasných cest: při sdíleném HOME na self-hosted
# runneru by si dva souběžné joby přepsaly klíč na pevné cestě a ten, co skončí
# dřív, by ho druhému smazal uprostřed klonu. `mktemp` navíc soubor rovnou
# zakládá s právy 600, takže odpadá okno mezi vytvořením a chmodem.
# Šablona s explicitním adresářem, ne holé `mktemp`: BSD mktemp (macOS) bez
# šablony `TMPDIR` ignoruje a sahá do /var/folders, kdežto GNU ho respektuje.
# Rozdíl dělal z testu úklidu prázdné cvičení — měřil adresář, do kterého
# skript nikdy nezapsal. Jméno navíc říká, čí ta cesta je, když po pádu zbyde.
TMP="${TMPDIR:-/tmp}"
KEY=$(mktemp "${TMP%/}/nudge-key.XXXXXX")
WORKDIR=$(mktemp -d "${TMP%/}/nudge-clone.XXXXXX")
# Bash spouští EXIT trap i při ukončení signálem, takže úklid proběhne i po
# zrušení jobu (SIGINT, SIGTERM). V `sh` (dash) by to neplatilo — skript proto
# zůstává bashový a sada to hlídá případem se SIGTERM.
trap 'rm -f "$KEY"; rm -rf "$WORKDIR"' EXIT

# printf doplní trailing newline — bez něj openssh klíč odmítne (invalid format).
printf '%s\n' "$MARKETPLACE_SSH_KEY" > "$KEY"

# SSH setup jen pro SSH remote. `MARKETPLACE_REPO` se přepisuje v testech na
# lokální bare repo, kde je klíč i known_hosts bezpředmětný.
case "$MARKETPLACE_REPO" in
    git@*|ssh://*)
        mkdir -p ~/.ssh
        # `|| true` je nutné: při nedostupném github.com vrátí keyscan 1
        # s prázdným výstupem a `set -e` by skript zabil bez jediné hlášky.
        # Výsledek se ale ověří, jinak klon spadne na „Host key verification
        # failed", což vypadá jako problém s deploy key a diagnostika jde
        # špatným směrem.
        # Neúspěch keyscanu NENÍ důvod skončit: known_hosts už záznam mít může
        # a při `HashKnownHosts yes` (default na Ubuntu) ho nejde vygrepovat,
        # takže kontrola nad souborem by hlásila poplach tam, kde by klon prošel.
        # Rozhodnutí patří ssh; my jen předem řekneme, co bude chyba znamenat.
        klice=$(ssh-keyscan github.com 2>/dev/null || true)
        if [ -n "$klice" ]; then
            printf '%s\n' "$klice" >> ~/.ssh/known_hosts
        else
            echo "⚠️  Host key github.com se nepodařilo stáhnout. Pokud klon spadne na" >&2
            echo "   „Host key verification failed\", je to tímhle, ne deploy keyem." >&2
        fi
        # Cesta v uvozovkách: git obsah proměnné parsuje jako shellový příkaz,
        # takže mezera v `$TMPDIR` ji rozlomí a ssh pak hlásí nedosažitelný
        # *hostname* — diagnostika jde úplně jinam než ke klíči.
        #
        # `BatchMode` zabije interaktivní dotaz, který by na runneru jinak visel
        # do timeoutu jobu; `ConnectTimeout` totéž pro blackholovaný remote.
        export GIT_SSH_COMMAND="ssh -i '$KEY' -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=15"
        ;;
esac

# Bez `--depth 1`. Katalog je pár manifestů a stampů, takže se ušetří nic,
# a shallow klon si nese dvě pasti: u PRÁZDNÉHO repa nezapíše
# `remote.origin.fetch` (`--depth` implikuje `--single-branch`), takže
# `origin/<větev>` nikdy nevznikne a ověření po pushi hlásí „stamp nedoletěl"
# nad katalogem, kam doletěl; a bez historie nejde spolehlivě zjistit, jestli
# náš commit na větvi leží, když nad něj někdo mezitím pushnul.
#
# Pád klonu vlastní hlášku nemá: do katalogu se v tu chvíli nic nezapsalo
# a příčinu (klíč, síť, adresa) říká hláška gitu sama.
git clone "$MARKETPLACE_REPO" "$WORKDIR/marketplace"
cd "$WORKDIR/marketplace"
git config user.name "${PLUGIN}-release-bot"
git config user.email "${PLUGIN}-release@slevomat.cz"

# Výchozí větev remotu, ne natvrdo `main`: happy path by přejmenování přežil,
# každý retry ne — tichá bomba v cestě, která se testuje nejmíň.
# `rev-parse --abbrev-ref` na nenarozené větvi končí 128 a `set -e` by skript
# zabil syrovou git hláškou; `symbolic-ref` jméno vrátí i tam, takže prázdný
# katalog tudy neprojde. Zbývající případ je HEAD mimo větev, což `git clone`
# sám nevyrobí — je to pojistka proti tomu, aby se na odpojeném HEADu pushovalo
# naslepo, ne obsluha prázdného katalogu.
VETEV=$(git symbolic-ref --short HEAD 2>/dev/null || true)
if [ -z "$VETEV" ]; then
    echo "❌ HEAD klonu marketplace repa není na větvi — nevím, kam pushnout." >&2
    exit 1
fi

# Stamp má vlastní soubor per plugin. Dokud psaly všechny do jednoho sdíleného
# souboru, byl rebase při souběhu nutně konfliktní — retry tedy nikdy nemohl
# projít a šťouchnutí se ztratilo. Cowork re-syncuje na jakýkoli nový commit,
# takže na jméně souboru nezáleží; záleží na tom, aby se dva releasy nepotkaly
# na stejném řádku.
STAMP=".cowork-sync/${PLUGIN}.stamp"

# V pre-1.0 alpha fázi se verze při release nemusí bumpovat — stamp proto
# obsahuje i SHA release commitu, aby každý release vytvořil odlišný commit.
for pokus in 1 2 3; do
    # `mkdir` uvnitř smyčky, ne před ní: `reset --hard` níž smaže sledovaný
    # stamp a s ním i adresář, který tím osiří. Dokud `.cowork-sync/` na
    # remotu není — a dnes není, psalo se do kořenového souboru —, druhá
    # iterace by zapisovala do neexistující cesty a `set -e` by skript zabil
    # syrovou hláškou. Padl by tedy první souběžný release po zavedení, tedy
    # přesně ten, kvůli kterému tahle smyčka vznikla.
    mkdir -p "$(dirname "$STAMP")"
    # PLUGIN a VER jdou do `printf` jako ARGUMENTY, ne do formátu `date`.
    # Dokud se vkládaly do formátu, verze `1.0-%H` se tiše přepsala na hodinu
    # a `1.0%n2.0` stamp rozlomila na dva řádky — bez jediné chybové hlášky.
    #
    # Nonce na konci není ozdoba: bez něj mají dva běhy ve stejné vteřině se
    # stejnou verzí i SHA bajtově shodný stamp, git nemá co commitnout — a celý
    # smysl kroku je NOVÝ commit, na který Cowork re-syncuje. Runner navíc
    # pouští release joby paralelně, takže stejná vteřina není hypotéza.
    NONCE=$(od -An -N4 -tx4 < /dev/urandom | tr -d ' \n')
    OBSAH=$(printf '%s %s %s (%s) %s' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" \
        "$PLUGIN" "$VER" "$SHA" "$NONCE")
    printf '%s\n' "$OBSAH" > "$STAMP"
    git add "$STAMP"

    # Dvě otázky, dvě podmínky — ani jedna sama nestačí:
    #
    #   - HEAD se musí POHNOUT. Samotná kontrola obsahu projde i tehdy, když
    #     HEAD nesl tentýž stamp UŽ PŘED naším commitem a `git commit` skončil
    #     na „nothing to commit" — katalog se pak nehne a re-sync nenastane.
    #     Že k tomu nedojde, drží jinak výhradně nonce ve stampu.
    #   - HEAD musí nést NÁŠ stamp. Pohnout jím umí i `pre-commit` hook, který
    #     odstageuje a commitne si svoje; stamp v takovém commitu není.
    #
    # Ptáme se tady, ne až po pushi: tam by se to mísilo s otázkou, co mezitím
    # udělal někdo jiný.
    #
    # `2>/dev/null || true` u `rev-parse` kvůli čerstvě zakládanému katalogu,
    # kde ještě žádný commit není — přiřazení selhaného příkazu by `set -e`
    # skript zabilo. Pozor, `rev-parse HEAD` tam vypíše literál `HEAD`, ne
    # prázdno — proto se porovnává `$PRED` s `$NAS`, ne `$NAS` s prázdnem.
    # U `git show` níž je důvod jiný: stamp v našem commitu být nemusí a prázdný
    # výstup je tam platná odpověď „stamp tam není".
    PRED=$(git rev-parse HEAD 2>/dev/null || true)
    # Každá podmínka má vlastní hlášku, protože příčiny i náprava se liší.
    # Nepohnutý HEAD má dvě: nebylo co commitnout (bajtově shodný stamp nic
    # nestageuje), nebo commit odmítl hook či podpis. Rozliší je stav indexu
    # PŘED commitem — po něm už hook, který odstageuje a odmítne, vypadá stejně
    # jako „nothing to commit".
    bylo_co=1
    git diff --cached --quiet 2>/dev/null && bylo_co=0
    git commit -q -m "chore: re-sync stamp — ${PLUGIN} ${VER} (${SHA})" || true
    NAS=$(git rev-parse HEAD 2>/dev/null || true)
    if [ "$NAS" = "$PRED" ]; then
        if [ "$bylo_co" = 0 ]; then
            echo "❌ Commit nevznikl — nebylo co commitnout, HEAD už nesl stejný stamp." >&2
            echo "   Katalog by se nehnul a re-sync by nenastal." >&2
        else
            echo "❌ Commit se stampem nevznikl — git commit ho odmítl (hook, podpis)." >&2
        fi
        exit 1
    fi
    if [ "$(git show "$NAS:$STAMP" 2>/dev/null || true)" != "$OBSAH" ]; then
        echo "❌ Commit vznikl, ale náš stamp v něm není — nejspíš si hook commitl svoje." >&2
        exit 1
    fi

    if [ "$pokus" -eq 3 ]; then
        # Poslední pokus mluví nahlas: odebraný deploy key nebo branch
        # protection se jinak třikrát nahlásí jako „souběžný push".
        git push && break
        echo "❌ Push do marketplace se nepodařil ani na třetí pokus." >&2
        exit 1
    fi
    if git push -q 2>/dev/null; then
        break
    fi
    echo "Souběžný push do marketplace — pokus $pokus selhal, zkouším znovu."
    # `reset --hard` místo rebase: náš commit se stejně vyrobí znovu o řádek
    # výš, takže není co přenášet, a odpadá riziko rozdělaného rebase.
    if ! git fetch -q origin "$VETEV"; then
        echo "❌ Push neprošel a stáhnout katalog pro další pokus nešlo — do katalogu nic nepřistálo." >&2
        exit 1
    fi
    # Reset vlastní hlášku nemá: po úspěšném fetchi `origin/<větev>` existuje
    # a selhat může jen rozbitý pracovní strom, o kterém mluví hláška gitu.
    git reset -q --hard "origin/$VETEV"
done

# Tohle je jediné místo, které o úspěchu rozhoduje. Ptá se na NÁŠ COMMIT, ne na
# obsah stampu: obsah umí přepsat druhý běh TÉHOŽ pluginu, který doletí mezi náš
# push a tuhle kontrolu, a skript by pak hlásil neúspěch nad katalogem, kde náš
# commit leží a Cowork se z něj přesyncuje. Stamp per plugin chrání jen před
# cizím pluginem, ne před druhým během toho našeho.
#
# Ancestor, ne rovnost s tipem — nad náš commit může někdo legitimně pushnout.
#
# Pád fetche tady potřebuje vlastní hlášku: push už prošel, takže commit
# v katalogu nejspíš leží a Cowork se přesyncuje. Bez ní by `set -e` skript
# zabil syrovou hláškou gitu, ze které se nedá vyčíst, jestli push prošel,
# a člověk by hledal, proč nudge nedoletěl, nad katalogem, který je
# v pořádku. Úspěch ale hlásit nejde — ověření neproběhlo.
if ! git fetch -q origin "$VETEV"; then
    echo "❌ Push prošel, ale ověřit, že náš commit v katalogu leží, nešlo — fetch selhal." >&2
    echo "   Commit $NAS na větvi $VETEV tam nejspíš je; zkontroluj katalog dřív, než budeš hledat, proč nudge nedoletěl." >&2
    exit 1
fi
if ! git merge-base --is-ancestor "$NAS" "origin/$VETEV"; then
    echo "❌ Push proběhl, ale náš commit v katalogu není — Cowork se nepřesyncuje." >&2
    echo "   Hledán $NAS na větvi $VETEV." >&2
    exit 1
fi

echo "✅ Marketplace šťouchnut — v Cowork adminu teď Sync ukáže aktuální verzi."

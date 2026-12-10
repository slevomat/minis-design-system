#!/usr/bin/env bash
# Po pushi tagu minis--v<verze> přepíše v katalogu slevomat/claude-marketplace
# u záznamu `minis` `source.ref` na tag a `source.sha` na jeho commit a pushne
# to do výchozí větve katalogu. Ten commit sám spustí re-sync v claude.ai,
# takže ruční PR do katalogu odpadá.
#
# Deploy key pushuje mimo PR, takže kontroly, které dřív dělal člověk v PR,
# dělá skript a při jakékoli pochybnosti končí chybou (červený job = udělej
# katalogový PR ručně podle plugins/minis/README.md → "Catalog step"):
#   1. tag má tvar minis--v<verze> a verze sedí s plugin.json v commitu tagu,
#   2. commit tagu leží na $SOURCE_BRANCH (master),
#   3. záznam `minis` v katalogu je právě jeden a je to git-subdir na tohle repo,
#   4. nová verze není starší než ta v katalogu (re-run starého tagu nic nevrátí),
#   5. diff je přesně dva řádky (ref, sha) — nic jiného se nezmění,
#   6. README katalogu ref neuvádí (jinak by se rozešlo; CLAUDE.md katalogu),
#   7. `claude plugin validate .` nad upraveným katalogem projde.
#
# Spouští se z .github/workflows/marketplace-bump.yml.
set -euo pipefail

ENTRY="${ENTRY:-minis}"
TAG="${TAG:?TAG není nastavený (např. minis--v0.3.2)}"
PLUGIN_DIR="${PLUGIN_DIR:-plugins/minis}"
SOURCE_BRANCH="${SOURCE_BRANCH:-master}"
SOURCE_URL="${SOURCE_URL:-https://github.com/slevomat/minis-design-system.git}"
MARKETPLACE_REPO="${MARKETPLACE_REPO:-git@github.com:slevomat/claude-marketplace.git}"
VALIDATE_CMD="${VALIDATE_CMD:-claude plugin validate .}"
CATALOG=".claude-plugin/marketplace.json"

fail() { echo "❌ $*" >&2; echo "   Katalog se neměnil — udělej PR ručně (plugins/minis/README.md → Catalog step)." >&2; exit 1; }

# 1. Tag a verze ------------------------------------------------------------
case "$TAG" in
    "$ENTRY--v"*) VER="${TAG#"$ENTRY--v"}" ;;
    *) fail "Tag '$TAG' nemá tvar $ENTRY--v<verze>." ;;
esac
[[ "$VER" =~ ^[0-9]+\.[0-9]+\.[0-9]+([.-][0-9A-Za-z.-]+)?$ ]] || fail "Verze '$VER' z tagu není semver."

SHA=$(git rev-parse --verify -q "refs/tags/$TAG^{commit}") || fail "Tag $TAG v checkoutu není."
MANIFEST_VER=$(git show "$SHA:$PLUGIN_DIR/.claude-plugin/plugin.json" | jq -r '.version // empty')
[ "$MANIFEST_VER" = "$VER" ] || fail "plugin.json v $SHA má verzi '$MANIFEST_VER', tag říká '$VER'."

# 2. Commit tagu je na master -----------------------------------------------
git fetch -q origin "$SOURCE_BRANCH" || fail "Nejde stáhnout origin/$SOURCE_BRANCH."
git merge-base --is-ancestor "$SHA" "origin/$SOURCE_BRANCH" \
    || fail "Commit $SHA tagu $TAG neleží na $SOURCE_BRANCH."

echo "Tag $TAG → $SHA (na $SOURCE_BRANCH, plugin.json $VER)."

# Klíč -------------------------------------------------------------------------
# Bez klíče skončit CHYBOU, ne tiše: tady na kroku závisí, jestli vydání vůbec
# dorazí k lidem, a zelený job by to zamlčel.
TMP="${TMPDIR:-/tmp}"
WORKDIR=$(mktemp -d "${TMP%/}/bump-clone.XXXXXX")
KEY=""
trap 'rm -rf "$WORKDIR"; [ -n "$KEY" ] && rm -f "$KEY"' EXIT
case "$MARKETPLACE_REPO" in
    git@*|ssh://*)
        [ -n "${MARKETPLACE_SSH_KEY:-}" ] || fail "MARKETPLACE_SSH_KEY není nastavená."
        KEY=$(mktemp "${TMP%/}/bump-key.XXXXXX")
        printf '%s\n' "$MARKETPLACE_SSH_KEY" > "$KEY"
        mkdir -p ~/.ssh
        klice=$(ssh-keyscan github.com 2>/dev/null || true)
        [ -n "$klice" ] && printf '%s\n' "$klice" >> ~/.ssh/known_hosts
        export GIT_SSH_COMMAND="ssh -i '$KEY' -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=15"
        ;;
esac

git clone -q "$MARKETPLACE_REPO" "$WORKDIR/marketplace" || fail "Klon katalogu selhal."
cd "$WORKDIR/marketplace"
git config user.name "${ENTRY}-release-bot"
git config user.email "${ENTRY}-release@slevomat.cz"
VETEV=$(git symbolic-ref --short HEAD 2>/dev/null || true)
[ -n "$VETEV" ] || fail "HEAD katalogu není na větvi."

for pokus in 1 2 3; do
    # 3. Záznam ---------------------------------------------------------------
    pocet=$(jq --arg n "$ENTRY" '[.plugins[] | select(.name == $n)] | length' "$CATALOG")
    [ "$pocet" = 1 ] || fail "V $CATALOG je $pocet záznamů '$ENTRY', čekám 1."
    read -r SRC_TYPE SRC_URL OLD_REF OLD_SHA < <(jq -r --arg n "$ENTRY" \
        '.plugins[] | select(.name == $n) | .source | [.source, .url, .ref, .sha] | map(. // "-") | @tsv' "$CATALOG")
    [ "$SRC_TYPE" = git-subdir ] || fail "Záznam '$ENTRY' není git-subdir (je '$SRC_TYPE')."
    [ "$SRC_URL" = "$SOURCE_URL" ] || fail "Záznam '$ENTRY' míří na '$SRC_URL', ne na $SOURCE_URL."

    if [ "$OLD_REF" = "$TAG" ] && [ "$OLD_SHA" = "$SHA" ]; then
        echo "✅ Katalog už na $TAG ($SHA) je — není co dělat."
        exit 0
    fi

    # 4. Žádný krok zpátky ------------------------------------------------------
    case "$OLD_REF" in
        "$ENTRY--v"*)
            OLD_VER="${OLD_REF#"$ENTRY--v"}"
            if [ "$OLD_VER" = "$VER" ]; then
                fail "Katalog má už $OLD_REF, ale se sha $OLD_SHA, ne $SHA. Přesunutý tag? Rozhodne člověk."
            fi
            nejvyssi=$(printf '%s\n%s\n' "$OLD_VER" "$VER" | sort -V | tail -1)
            [ "$nejvyssi" = "$VER" ] || fail "Katalog má novější $OLD_REF než $TAG."
            ;;
        *) fail "Současný ref '$OLD_REF' není tag $ENTRY--v*; tohle rozhodne člověk." ;;
    esac

    # 6. README ---------------------------------------------------------------
    if [ -f README.md ] && grep -qF "$OLD_REF" README.md; then
        fail "README.md katalogu uvádí $OLD_REF; musí se upravit spolu s katalogem."
    fi

    # Zápis: jq formát souboru zachovává (2 mezery, UTF-8), kontrola 5 to hlídá.
    jq --arg n "$ENTRY" --arg ref "$TAG" --arg sha "$SHA" \
        '(.plugins[] | select(.name == $n) | .source) |= (.ref = $ref | .sha = $sha)' \
        "$CATALOG" > "$CATALOG.tmp"
    mv "$CATALOG.tmp" "$CATALOG"

    # 5. Diff jsou přesně dva řádky v jednom souboru -----------------------------
    zmeny=$(git diff --numstat)
    [ "$zmeny" = "$(printf '2\t2\t%s' "$CATALOG")" ] || fail "Diff není jen ref + sha:
$(git diff)"
    jq -e 'has("plugins")' "$CATALOG" >/dev/null || fail "$CATALOG po úpravě není platný JSON."

    # 7. Validace ---------------------------------------------------------------
    $VALIDATE_CMD || fail "'$VALIDATE_CMD' neprošel."

    git add "$CATALOG"
    git commit -q -m "$ENTRY $VER" -m "Automaticky z $TAG ($SHA) v $SOURCE_URL."
    NAS=$(git rev-parse HEAD)

    if git push -q origin "HEAD:$VETEV" 2>/dev/null; then
        break
    fi
    [ "$pokus" -lt 3 ] || fail "Push do katalogu se nepodařil ani na třetí pokus."
    echo "Push neprošel (souběh?), pokus $pokus — stahuji katalog a zkouším znovu."
    git fetch -q origin "$VETEV" || fail "Push neprošel a fetch katalogu taky ne."
    git reset -q --hard "origin/$VETEV"
done

git fetch -q origin "$VETEV" || fail "Push prošel, ale ověřit ho nejde (fetch). Zkontroluj katalog."
git merge-base --is-ancestor "$NAS" "origin/$VETEV" || fail "Commit $NAS v katalogu po pushi není."
echo "✅ Katalog: $ENTRY → $TAG ($SHA), commit $NAS na $VETEV."

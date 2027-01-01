#!/bin/sh
# Installs Bnlang on Linux or macOS:
#
#   curl -fsSL https://bnlang.dev/install.sh | sh
#   curl -fsSL https://bnlang.dev/install.sh | sh -s -- 4.0.0     a version of your choice
#
# It downloads the release for this computer, checks it against the release's
# SHA256SUMS.txt, and puts its files in ~/.bnlang (bnl, the backend library and the
# linker stay together there), then adds that folder to PATH in your shell's start file.
#
#   BNL_VERSION       the version (default: the newest release)
#   BNL_INSTALL_DIR   the folder (default: ~/.bnlang)

set -eu

REPO="bnlang/bnl"
VERSION="${1:-${BNL_VERSION:-}}"
DIR="${BNL_INSTALL_DIR:-$HOME/.bnlang}"

fail() {
    echo "error: $*" >&2
    exit 1
}

case "$(uname -s)" in
    Linux) system="linux" ;;
    Darwin) system="macos" ;;
    *) fail "this is for Linux and macOS; on Windows: irm https://bnlang.dev/install.ps1 | iex" ;;
esac
case "$(uname -m)" in
    x86_64 | amd64) arch="x64" ;;
    aarch64 | arm64) arch="arm64" ;;
    i386 | i686) arch="x86" ;;
    *) fail "no Bnlang release for this processor ($(uname -m))" ;;
esac
# A Mac with Apple Silicon reports x86_64 to programs running under Rosetta.
if [ "$system" = "macos" ] && [ "$arch" = "x64" ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = "1" ]; then
    arch="arm64"
fi
if [ "$system" = "macos" ] && [ "$arch" = "x86" ]; then fail "no Bnlang release for 32-bit macOS"; fi

if command -v curl >/dev/null 2>&1; then
    get() { curl -fsSL "$1" -o "$2"; }
    newest() { curl -fsSLI -o /dev/null -w '%{url_effective}' "https://github.com/$REPO/releases/latest"; }
elif command -v wget >/dev/null 2>&1; then
    get() { wget -q "$1" -O "$2"; }
    newest() { wget -qS --spider "https://github.com/$REPO/releases/latest" 2>&1 | awk '/^ *[Ll]ocation: /{u=$2} END{print u}'; }
else
    fail "curl or wget is needed to download Bnlang"
fi

if [ -z "$VERSION" ]; then
    url="$(newest)" || fail "cannot reach GitHub to find the newest version"
    VERSION="${url##*/}"
fi
VERSION="${VERSION#v}"
case "$VERSION" in
    [0-9]*.[0-9]*.[0-9]*) ;;
    *) fail "cannot find the newest version (got '$VERSION'): give one, e.g. sh -s -- 4.0.0" ;;
esac

name="bnl-$VERSION-$system-$arch"
base="https://github.com/$REPO/releases/download/v$VERSION"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

echo "Installing Bnlang $VERSION ($system-$arch) in $DIR"
get "$base/$name.tar.gz" "$tmp/$name.tar.gz" || fail "cannot download $base/$name.tar.gz"
get "$base/SHA256SUMS.txt" "$tmp/SHA256SUMS.txt" || fail "cannot download $base/SHA256SUMS.txt"

expected="$(awk -v f="$name.tar.gz" '$2 == f || $2 == "*" f {print $1}' "$tmp/SHA256SUMS.txt")"
[ -n "$expected" ] || fail "SHA256SUMS.txt does not list $name.tar.gz"
if command -v sha256sum >/dev/null 2>&1; then
    actual="$(sha256sum "$tmp/$name.tar.gz" | awk '{print $1}')"
else
    actual="$(shasum -a 256 "$tmp/$name.tar.gz" | awk '{print $1}')"
fi
[ "$actual" = "$expected" ] || fail "the download is damaged: its SHA-256 is $actual, not $expected"

tar -xzf "$tmp/$name.tar.gz" -C "$tmp"
[ -f "$tmp/$name/bnl" ] || fail "the archive has no $name/bnl"
mkdir -p "$DIR"
# The files of an earlier version go; nothing else in the folder is touched.
for f in "$tmp/$name"/*; do
    rm -f "$DIR/$(basename "$f")"
    cp "$f" "$DIR/"
done
echo "Installed: $DIR/bnl"

case ":$PATH:" in
    *":$DIR:"*) ;;
    *)
        line="export PATH=\"$DIR:\$PATH\""
        case "$(basename "${SHELL:-sh}")" in
            zsh) rc="$HOME/.zshrc" ;;
            bash) if [ "$system" = "macos" ]; then rc="$HOME/.bash_profile"; else rc="$HOME/.bashrc"; fi ;;
            fish) rc="" ;;
            *) rc="$HOME/.profile" ;;
        esac
        if [ -z "$rc" ]; then
            echo "Add $DIR to PATH: fish_add_path $DIR"
        elif ! grep -qsF "$line" "$rc"; then
            printf '\n# Bnlang\n%s\n' "$line" >>"$rc"
            echo "Added $DIR to PATH in $rc: open a new terminal to use bnl."
        fi
        ;;
esac

echo
echo "Check it with:  bnl --version"

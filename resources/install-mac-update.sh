#!/bin/sh
set -eu
image=$1
bundle=$2
case "$bundle" in /*.app) ;; *) exit 2 ;; esac
parent=$(dirname "$bundle")
work=$(mktemp -d "$parent/.bilik-update.XXXXXXXX")
mount="$work/image"
backup="$work/previous.app"
mkdir "$mount"
cleanup() {
  if [ -d "$backup" ] && [ ! -d "$bundle" ]; then mv "$backup" "$bundle"; fi
  if mount | grep -Fq " on $mount "; then /usr/bin/hdiutil detach "$mount" -quiet || return; fi
  rm -rf "$work"
}
trap cleanup EXIT
/usr/bin/hdiutil attach "$image" -mountpoint "$mount" -readonly -nobrowse -quiet
new="$mount/BilikFM.app"
test "$(/usr/libexec/PlistBuddy -c 'Print CFBundleIdentifier' "$new/Contents/Info.plist")" = com.bilik.audiobook
/usr/bin/ditto "$new" "$work/next.app"
/usr/bin/codesign --verify --deep --strict "$work/next.app"
team=$(/usr/bin/codesign -dv --verbose=4 "$bundle" 2>&1 | sed -n 's/^TeamIdentifier=//p')
if [ -n "$team" ] && [ "$team" != 'not set' ]; then
  /usr/bin/codesign --verify -R "anchor apple generic and certificate leaf[subject.OU] = \"$team\"" "$work/next.app"
fi
mv "$bundle" "$backup"
mv "$work/next.app" "$bundle"

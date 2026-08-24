#!/usr/bin/env bash
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
echo "Ouverture de l'application Lycée La Clairefontaine..."
if command -v open >/dev/null 2>&1; then
  open "$DIR/CLIQUEZ_ICI_POUR_OUVRIR_HORS_LIGNE.html"
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$DIR/CLIQUEZ_ICI_POUR_OUVRIR_HORS_LIGNE.html"
fi

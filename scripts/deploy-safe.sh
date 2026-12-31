#!/usr/bin/env bash
set -euo pipefail
# Não reaplicar o manifesto antigo: o banco e a imagem do IoT são privados.
echo "Deploy legado desativado. Nenhuma alteração aplicada."
echo "Siga o procedimento do monitor manual em .github/instructions/CI_CD_RULES.md." >&2
exit 1

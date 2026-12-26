import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.25.0:0',
  releaseNotes: {
    en_US:
      'Updated solidtime to 0.25.0, which includes security fixes and shows a running timer in the browser tab. Full release notes: https://github.com/solidtime-io/solidtime/releases/tag/v0.25.0',
    es_ES:
      'solidtime se actualizó a 0.25.0, que incluye correcciones de seguridad y muestra el temporizador en marcha en la pestaña del navegador. Notas completas: https://github.com/solidtime-io/solidtime/releases/tag/v0.25.0',
    de_DE:
      'solidtime wurde auf 0.25.0 aktualisiert, mit Sicherheitskorrekturen und einem laufenden Timer im Browser-Tab. Vollständige Versionshinweise: https://github.com/solidtime-io/solidtime/releases/tag/v0.25.0',
    pl_PL:
      'Zaktualizowano solidtime do 0.25.0, które zawiera poprawki bezpieczeństwa i pokazuje działający licznik czasu na karcie przeglądarki. Pełne informacje o wydaniu: https://github.com/solidtime-io/solidtime/releases/tag/v0.25.0',
    fr_FR:
      "solidtime passe en 0.25.0, qui inclut des correctifs de sécurité et affiche le minuteur en cours dans l'onglet du navigateur. Notes de version complètes : https://github.com/solidtime-io/solidtime/releases/tag/v0.25.0",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.24.0:0',
  releaseNotes: {
    en_US:
      'Updated solidtime to 0.24.0, which includes security fixes. Imports and exports run in the background, imports from Toggl, Clockify, Harvest and other solidtime instances guide you through each step, app logins are listed and can be revoked, creating an API token or changing an email address sends a notification email, and other browsers are signed out when a password is reset or changed. Full release notes: https://github.com/solidtime-io/solidtime/releases/tag/v0.24.0',
    es_ES:
      'solidtime se actualizó a 0.24.0, que incluye correcciones de seguridad. Las importaciones y exportaciones se ejecutan en segundo plano, las importaciones desde Toggl, Clockify, Harvest y otras instancias de solidtime te guían paso a paso, los inicios de sesión de aplicaciones aparecen en una lista y se pueden revocar, crear un token de API o cambiar la dirección de correo envía un aviso por correo electrónico, y los demás navegadores se desconectan al restablecer o cambiar la contraseña. Notas completas: https://github.com/solidtime-io/solidtime/releases/tag/v0.24.0',
    de_DE:
      'solidtime wurde auf 0.24.0 aktualisiert, mit Sicherheitskorrekturen. Importe und Exporte laufen im Hintergrund, Importe aus Toggl, Clockify, Harvest und anderen solidtime-Instanzen führen Schritt für Schritt durch den Ablauf, App-Anmeldungen werden aufgelistet und lassen sich widerrufen, das Erstellen eines API-Tokens oder das Ändern der E-Mail-Adresse löst eine Benachrichtigung per E-Mail aus, und andere Browser werden beim Zurücksetzen oder Ändern des Passworts abgemeldet. Vollständige Versionshinweise: https://github.com/solidtime-io/solidtime/releases/tag/v0.24.0',
    pl_PL:
      'Zaktualizowano solidtime do 0.24.0, które zawiera poprawki bezpieczeństwa. Importy i eksporty działają w tle, importy z Toggl, Clockify, Harvest i innych instancji solidtime prowadzą krok po kroku, logowania aplikacji są widoczne na liście i można je odwołać, utworzenie tokenu API lub zmiana adresu e-mail wysyła powiadomienie e-mailem, a inne przeglądarki są wylogowywane przy resetowaniu lub zmianie hasła. Pełne informacje o wydaniu: https://github.com/solidtime-io/solidtime/releases/tag/v0.24.0',
    fr_FR:
      "solidtime passe en 0.24.0, qui inclut des correctifs de sécurité. Les imports et exports s'exécutent en arrière-plan, les imports depuis Toggl, Clockify, Harvest et d'autres instances solidtime guident chaque étape, les connexions d'applications sont listées et révocables, la création d'un jeton d'API ou le changement d'adresse e-mail envoie une notification par e-mail, et les autres navigateurs sont déconnectés lors de la réinitialisation ou du changement du mot de passe. Notes de version complètes : https://github.com/solidtime-io/solidtime/releases/tag/v0.24.0",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

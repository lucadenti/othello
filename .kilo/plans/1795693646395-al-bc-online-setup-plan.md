# Piano: ambiente di sviluppo AL per Business Central online

## Contesto verificato

- `/workspaces/othello` è il repo del gioco Othello (JavaScript: `index.html`, `othello.js`, `style.css`). Non esistono file AL (`app.json`, `launch.json`, `*.al`).
- Già presenti: Node, .NET SDK 10.0.403 (`~/.dotnet/sdk`), Docker, Git, VS Code remote server.
- Non presente: estensione **AL Language** (`ms-dynamics-smb.al`).
- Ambiente: Codespace Linux. Il flusso cloud non richiede Docker né container BC.

## Decisioni prese

- Account di sviluppo: **utente Entra dedicato**, non il super user. Il super user serve solo per l'amministrazione iniziale (creazione utente e permission set).
- Posizione progetto: **sottocartella `al/`** nel repo esistente. Il gioco Othello non viene modificato.
- Autenticazione: **interattiva Microsoft Entra nel browser**. Username e password non vanno in `launch.json` né nel repo, perché `UserPassword` vale solo per on-premises.

## Input necessari (da fornire dall'utente, non dedotti)

- Dominio tenant (es. `contoso.onmicrosoft.com`) e nome dell'ambiente sandbox.
- Versione di Business Central della sandbox (determina il `runtime` in `app.json`).
- Dati della sandbox: demo data o copia di produzione.
- Name, publisher, version e object ID range per `app.json`.

## Installazioni e configurazioni (in ordine)

1. **Verifica versione sandbox** in BC Admin Center. Scegliere il runtime compatibile. Il runtime non deve superare quello del server:
   - 16.0 = BC 2025 release wave 2 (27.0)
   - 17.0 = BC 2026 release wave 1 (28.0)
   - 18.0 = BC 2026 release wave 2 (29.0)
2. **Installare l'estensione AL Language** dal pannello Extensions di VS Code (cercare "AL Language", publisher Microsoft). La CLI `code` non è nel PATH della shell, quindi usare la UI.
3. **.NET 10 runtime**: non va installato a mano. L'estensione lo acquisisce con il `.NET Install Tool` all'avvio. Se il marketplace è ristretto, installare anche `.NET Install Tool`. In alternativa l'estensione usa un runtime ASP.NET Core compatibile disponibile con `dotnet`. L'SDK 10 è già presente.
4. **Docker, PowerShell, Azure CLI**: non necessari per il flusso cloud. Non installarli.
5. **Utente dedicato** (da eseguire come super user in BC Admin Center / Entra):
   - creare l'utente con licenza Business Central;
   - assegnare i permission set di sviluppo ed estensioni (verificare i nomi esatti nella tenant prima di assegnarli);
   - non disattivare MFA. Se MFA è attivo, il login avviene nel browser.
6. **Creare il progetto in `al/`**:
   - opzione A: comando `AL: Go!` su cartella vuota, scegliendo "Microsoft cloud sandbox";
   - opzione B: creare a mano `al/app.json` e `al/launch.json` con `environmentType: "Sandbox"`, `environmentName`, `tenant`, `runtime` coerente con la sandbox.
7. **`.gitignore`**: aggiungere le cartelle generate dal compilatore AL, come `al/.alpackages/`, `al/.snapshots/`, e i file `*.app` in `al/`.
8. **Primo collegamento**: `AL: Download Symbols`, poi `Ctrl+F5` per pubblicare. Al primo accesso compare il login Entra nel browser. In Codespace il redirect può richiedere port forwarding.
9. **Telemetria** (opzionale): impostare `telemetry.telemetryLevel` a `off` se richiesto.

## Validazione

- Estensione presente: il pannello Extensions mostra "AL Language" installata.
- Compilazione: `AL: Compile` senza errori con il runtime scelto.
- Simboli: `al/.alpackages/` contiene i simboli scaricati.
- Pubblicazione: app pubblicata sulla sandbox; la pagina di startup si apre nel browser.
- Debug: F5 con breakpoint in un trigger che si ferma correttamente.

## Rischi e casi limite

- **Runtime non compatibile**: errori di compilazione o pubblicazione rifiutata. Allineare `runtime` alla versione della sandbox.
- **Permessi insufficienti**: errori di accesso o di pubblicazione. Verificare i permission set dell'utente dedicato.
- **Login bloccato in Codespace** (redirect o MFA): usare `AL: Clear credentials cache` e riprovare. Se necessario, usare il device code login.
- **Ambiente sandbox aggiornato o ricreato**: le estensioni pubblicate da VS Code vengono rimosse. Ripubblicare.
- **AppId o nome uguali a un'app del Marketplace**: non pubblicabili da VS Code. Generare un GUID nuovo per `app.json`.

## Fuori scope

- CI/CD con AL-Go for GitHub.
- Container o on-premises.
- App registration Entra per automazione server-to-server.
- Commit o push: avvenire solo su richiesta esplicita.

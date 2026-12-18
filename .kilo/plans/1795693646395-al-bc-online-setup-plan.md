# Piano: endpoint AL per i campi QR di Purchase Invoice

## Obiettivo

Creare una **API page AL** che espone i campi QR-bill di una **Purchase Header** esistente (Document Type = Invoice), con operazioni:

- **GET** elenco o singola fattura per `id` / `number`
- **POST** per impostare/creare i valori QR su una fattura già esistente
- **PATCH** per modificare i valori QR di una fattura esistente
- **DELETE** non esposto

Vincoli:

- **Nessuna pubblicazione/installazione** dell’app nella sandbox durante questo piano.
- **Nessuna modifica automatica** ai dati o alla configurazione della sandbox.
- Il codice verrà creato solo nel progetto locale `al/`.

## Contesto verificato

- Sandbox: `Sandbox_ebidtopay`, tenant `ebbb3e32-739f-4ca8-8107-6e5ce972ca04`, BC 28.5.
- Company `0001 Stiftung Bad Zurzach`: ID `4bd50886-9b7f-ee11-817a-002248f38e96`.
- Estensione installata: **QR-Bill Management for Switzerland** (Microsoft), App ID `98860128-1333-4598-a3da-0590804648b7`, versione `28.5.54976.56550`.
- I campi QR sono sulla tabella **Purchase Header** tramite table extension `11513 "Swiss QR-Bill Purchase Header"`:
  - `Swiss QR-Bill` (Boolean)
  - `Swiss QR-Bill IBAN` (Code[50])
  - `Swiss QR-Bill Bill Info` (Text[140])
  - `Swiss QR-Bill Unstr. Message` (Text[140])
  - `Swiss QR-Bill Amount` (Decimal)
  - `Swiss QR-Bill Currency` (Code[10])
  - `Swiss QR-Bill Has Zero Amount` (Boolean)
- Campo collegato da esporre: `Payment Reference` (Code[50]) su Purchase Header.
- Nel progetto locale non ci sono ancora file `.al`; `app.json` ha ID range `50100-50149`.
- `al/.alpackages` contiene i simboli Base/System, ma non ancora il simbolo dell’estensione QR: va scaricato con `AL: Download Symbols` prima della compilazione locale (operazione read-only sulla sandbox).

## Scelte di design

- **Endpoint route:** `othello/qr/v1.0`
  - `APIPublisher = 'othello'`
  - `APIGroup = 'qr'`
  - `APIVersion = 'v1.0'`
  - `EntityName = 'purchaseInvoiceQR'`
  - `EntitySetName = 'purchaseInvoiceQRs'`
- **Chiave OData:** `SystemId` (`id`), secondo le linee guida Business Central. La fattura si può cercare anche con `$filter=number eq '...'`.
- **SourceTable:** `Purchase Header`, filtrata a `Document Type = Invoice`.
- **POST:** non crea nuove fatture. Identifica la fattura esistente tramite `number` (No. della fattura acquisto) e modifica i campi QR; se la fattura non esiste restituisce errore.
- **PATCH:** modifica i campi QR della fattura identificata da `id`; `number` non può essere cambiato tramite questo endpoint.
- **DELETE:** disabilitato (`DeleteAllowed = false`).

## Passi di implementazione

1. **Aggiungere la dipendenza in `al/app.json`**
   ```json
   "dependencies": [
     {
       "id": "98860128-1333-4598-a3da-0590804648b7",
       "name": "QR-Bill Management for Switzerland",
       "publisher": "Microsoft",
       "version": "28.5.54976.56550"
     }
   ]
   ```
   Non modificare ID, publisher, range oggetti e runtime esistenti.

2. **Creare un codeunit helper** (es. `al/PurchaseInvoiceQRMgt.Codeunit.al`, ID `50101`) con procedimenti:
   - lookup di una `Purchase Header` con `Document Type = Invoice` e `No. = number`;
   - copia dei soli campi QR e `Payment Reference` dal record sorgente al record target;
   - validazione dei campi tramite `Validate` prima di `Modify(true)`.

3. **Creare l’API page** (es. `al/PurchaseInvoiceQR.ApiPage.al`, ID `50100`) con:
   - `PageType = API`, `SourceTable = "Purchase Header"`, `Extensible = false`, `DelayedInsert = true`;
   - `ODataKeyFields = SystemId`;
   - filtro obbligatorio `Document Type = Invoice`;
   - campi esposti: `id` (read-only), `number`, `vendorNo`, `postingDate` (contesto, read-only), i 7 campi QR e `paymentReference`;
   - `InsertAllowed = true`, `ModifyAllowed = true`, `DeleteAllowed = false`.

4. **Implementare i trigger pagina**
   - `OnOpenPage`: impostare il filtro `"Document Type" = Invoice`.
   - `OnInsertRecord(BelowxRec)`:
     - richiedere `Rec."No."` valorizzato;
     - cercare la Purchase Header esistente (`Document Type = Invoice`, `No. = Rec."No."`);
     - se non trovata: `Error` con messaggio chiaro;
     - copiare e validare i campi QR/`Payment Reference` sul record esistente;
     - `Modify(true)` e `exit(false)` per evitare l’inserimento di una nuova fattura.
   - `OnModifyRecord`:
     - verificare che il record sia una fattura;
     - impedire modifica di `No.`;
     - applicare i campi QR con il codeunit helper.
   - Non implementare `OnDeleteRecord`.

5. **Non eseguire pubblicazione**
   - Non eseguire `AL: Publish`, `Ctrl+F5`, upload `.app` o chiamate POST/PATCH verso la sandbox.
   - Eseguire solo `AL: Compile` in locale dopo aver scaricato i simboli della dipendenza QR.
   - Il file `.app` generato resta locale e ignorato da `.gitignore`.

## Contratto API previsto

Base URL:

```text
https://api.businesscentral.dynamics.com/v2.0/ebbb3e32-739f-4ca8-8107-6e5ce972ca04/Sandbox_ebidtopay/api/othello/qr/v1.0/companies(4bd50886-9b7f-ee11-817a-002248f38e96)/purchaseInvoiceQRs
```

- **GET** `?$filter=number eq 'ER007482'` oppure `/purchaseInvoiceQRs({id})`
- **POST** `/purchaseInvoiceQRs` con body:
  ```json
  {
    "number": "ER007482",
    "swissQRBill": true,
    "swissQRBillIBAN": "CH...",
    "swissQRBillBillInfo": "...",
    "swissQRBillUnstrMessage": "...",
    "swissQRBillAmount": 123.45,
    "swissQRBillCurrency": "CHF",
    "swissQRBillHasZeroAmount": false,
    "paymentReference": "..."
  }
  ```
- **PATCH** `/purchaseInvoiceQRs({id})` con header `If-Match: *` e solo i campi QR da modificare.
- Errori previsti: `number` mancante o fattura non trovata → errore API con messaggio; modifica di `number` → errore.

## Validazione

### Senza pubblicare nella sandbox

- JSON di `app.json` valido.
- `AL: Download Symbols` per ottenere il simbolo QR (se non presente in `.alpackages`).
- `AL: Compile` senza errori.
- Verificare che non vengano generati file `.app` tracciati o modifiche alla sandbox.

### Test da eseguire solo dopo autorizzazione esplicita alla pubblicazione

1. `GET` di una fattura esistente per `id` e per `number`.
2. `POST` con `number` di una fattura esistente e campi QR valorizzati: verificare che la fattura venga aggiornata e che non venga creata una nuova Purchase Header.
3. `POST` con `number` inesistente: errore.
4. `PATCH` su `id` con alcuni campi QR: verificare modifica e persistenza.
5. `PATCH` con tentativo di cambiare `number`: errore.
6. `DELETE`: metodo non consentito.
7. Verificare che il filtro `Document Type = Invoice` escluda ordini/preventivi.

## Rischi e attenzioni

- La compilazione richiede i simboli dell’estensione QR-Bill Management; senza di essi i nomi dei campi non vengono risolti.
- L’API page deve essere usata con una company esplicita nell’URL.
- Il comportamento HTTP esatto di `OnInsertRecord` con `exit(false)` va verificato quando si deciderà di pubblicare in sandbox; non è necessario in questa fase.
- I permessi dell’utente API devono includere lettura/scrittura su Purchase Header; l’utente sviluppatore dovrà avere i permessi adeguati.

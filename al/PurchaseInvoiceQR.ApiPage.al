page 50100 "Purchase Invoice QR API"
{
    APIGroup = 'qr';
    APIPublisher = 'sgbzb';
    APIVersion = 'v1.0';
    DelayedInsert = true;
    DeleteAllowed = false;
    EntityCaption = 'Purchase Invoice QR';
    EntitySetCaption = 'Purchase Invoice QRs';
    EntityName = 'purchaseInvoiceQR';
    EntitySetName = 'purchaseInvoiceQRs';
    Extensible = false;
    InsertAllowed = true;
    ModifyAllowed = true;
    ODataKeyFields = SystemId;
    PageType = API;
    SourceTable = "Purchase Header";

    layout
    {
        area(content)
        {
            repeater(Group)
            {
                field(id; Rec.SystemId)
                {
                    ApplicationArea = All;
                    Caption = 'Id';
                    Editable = false;
                }
                field(number; Rec."No.")
                {
                    ApplicationArea = All;
                    Caption = 'No.';
                }
                field(vendorNo; Rec."Buy-from Vendor No.")
                {
                    ApplicationArea = All;
                    Caption = 'Vendor No.';
                    Editable = false;
                }
                field(postingDate; Rec."Posting Date")
                {
                    ApplicationArea = All;
                    Caption = 'Posting Date';
                    Editable = false;
                }
                field(swissQRBill; Rec."Swiss QR-Bill")
                {
                    ApplicationArea = All;
                    Caption = 'Swiss QR-Bill';
                }
                field(swissQRBillIBAN; Rec."Swiss QR-Bill IBAN")
                {
                    ApplicationArea = All;
                    Caption = 'Swiss QR-Bill IBAN';
                }
                field(swissQRBillBillInfo; Rec."Swiss QR-Bill Bill Info")
                {
                    ApplicationArea = All;
                    Caption = 'Swiss QR-Bill Bill Info';
                }
                field(swissQRBillUnstrMessage; Rec."Swiss QR-Bill Unstr. Message")
                {
                    ApplicationArea = All;
                    Caption = 'Swiss QR-Bill Unstructured Message';
                }
                field(swissQRBillAmount; Rec."Swiss QR-Bill Amount")
                {
                    ApplicationArea = All;
                    Caption = 'Swiss QR-Bill Amount';
                }
                field(swissQRBillCurrency; Rec."Swiss QR-Bill Currency")
                {
                    ApplicationArea = All;
                    Caption = 'Swiss QR-Bill Currency';
                }
                field(swissQRBillHasZeroAmount; Rec."Swiss QR-Bill Has Zero Amount")
                {
                    ApplicationArea = All;
                    Caption = 'Swiss QR-Bill Has Zero Amount';
                }
                field(paymentReference; Rec."Payment Reference")
                {
                    ApplicationArea = All;
                    Caption = 'Payment Reference';
                }
            }
        }
    }

    actions
    {
    }

    trigger OnOpenPage()
    begin
        Rec.SetRange("Document Type", Rec."Document Type"::Invoice);
    end;

    trigger OnInsertRecord(BelowxRec: Boolean): Boolean
    var
        PurchaseInvoice: Record "Purchase Header";
        PurchaseInvoiceQRMgt: Codeunit "Purchase Invoice QR Mgt";
    begin
        Rec.TestField("No.", PurchaseInvoiceNoRequiredErr);
        if not PurchaseInvoiceQRMgt.FindPurchaseInvoice(Rec."No.", PurchaseInvoice) then
            Error(PurchaseInvoiceNotFoundErr, Rec."No.");

        PurchaseInvoiceQRMgt.CopyQRFields(Rec, PurchaseInvoice);
        PurchaseInvoice.Modify(true);
        exit(false);
    end;

    trigger OnModifyRecord(): Boolean
    var
        PurchaseInvoice: Record "Purchase Header";
        PurchaseInvoiceQRMgt: Codeunit "Purchase Invoice QR Mgt";
    begin
        if not PurchaseInvoiceQRMgt.FindPurchaseInvoiceBySystemId(Rec.SystemId, PurchaseInvoice) then
            Error(PurchaseInvoiceNotInvoiceErr, Format(Rec.SystemId));

        if Rec."No." <> PurchaseInvoice."No." then
            Error(PurchaseInvoiceNoChangeErr);

        PurchaseInvoiceQRMgt.CopyQRFields(Rec, PurchaseInvoice);
        PurchaseInvoice.Modify(true);
        exit(false);
    end;

    var
        PurchaseInvoiceNoRequiredErr: Label 'The "number" field is required.';
        PurchaseInvoiceNotFoundErr: Label 'Purchase invoice %1 does not exist.', Comment = '%1 - Purchase invoice number';
        PurchaseInvoiceNotInvoiceErr: Label 'The record with id %1 does not exist or is not a purchase invoice.', Comment = '%1 - SystemId';
        PurchaseInvoiceNoChangeErr: Label 'The purchase invoice number cannot be changed.';
}
